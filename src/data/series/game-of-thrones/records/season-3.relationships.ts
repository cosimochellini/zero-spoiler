import type { Relationship, Timeline } from '~/data/types'

/**
 * The relationships of the characters season 3 files (#1632), one cast group
 * per child, Essos first (#1650). Chapters are the site's absolute ones:
 * A Storm of Swords' chapter N (prologue 0) is 144 + N. An entry without
 * `source` reads in both media; a fact one medium alone tells sits in an
 * entry of its own. A returning character's stage-3 snapshots stay in the
 * relationships file of the module that first filed it
 * (`season-1.relationships.ts`, `season-2.relationships.ts`). The pages read
 * are in docs/content-provenance/game-of-thrones-relationships.json.
 */
const essos = {
  // Missandei, the show
  misDaenerysDeal: {
    character: 'daenerys-targaryen',
    type: { en: 'New mistress', it: 'Nuova padrona' },
    summary: {
      en: 'The woman who strikes a deal with her master for the Unsullied and asks for her too, as a gift to seal it. She asks her name and warns her that serving her means war.',
      it: 'La donna che si accorda con il suo padrone per gli Immacolati e chiede in dono anche lei, a suggello del patto. Le chiede il nome e la avverte che servirla vorrà dire la guerra.',
    },
  },
  misDaenerysAide: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen she serves on the march from Astapor. At her order she gathers the Unsullied officers to choose a leader.',
      it: 'La regina che serve durante la marcia da Astapor. Per suo ordine raduna gli ufficiali degli Immacolati perché scelgano un capo.',
    },
  },
  misGreyWorm: {
    character: 'grey-worm',
    type: { en: 'Unsullied commander', it: 'Comandante degli Immacolati' },
    summary: {
      en: 'The leader the Unsullied choose. She explains to Daenerys that the masters gave every Unsullied a demeaning name, a colour and a vermin.',
      it: 'Il capo scelto dagli Immacolati. Spiega a Daenerys che i padroni davano a ogni Immacolato un nome umiliante, un colore e un parassita.',
    },
  },
  misDaenerysBath: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen she serves. In the tent outside Yunkai she tells her she speaks nineteen languages, and corrects her Dothraki.',
      it: 'La regina che serve. Nella tenda fuori Yunkai le dice che parla diciannove lingue, e le corregge il dothraki.',
    },
  },
  misMero: {
    character: 'mero',
    type: { en: 'Sellsword', it: 'Mercenario' },
    summary: {
      en: 'The captain of the Second Sons, who groped her at the parley with Daenerys. That night Daario brought his head.',
      it: 'Il capitano dei Secondi Figli, che alla trattativa con Daenerys ha allungato le mani su Missandei. Quella notte Daario ne ha portato la testa.',
    },
  },
  misDaario: {
    character: 'daario-naharis',
    type: { en: 'Intruder', it: 'Intruso' },
    summary: {
      en: 'A sellsword who slips into the tent dressed as an Unsullied and holds a knife to her throat, then lets her go and swears himself to Daenerys.',
      it: 'Un mercenario che entra nella tenda vestito da Immacolato e le punta un coltello alla gola, poi la lascia andare e giura fedeltà a Daenerys.',
    },
  },
  // Missandei, the books
  misDaenerysFreed: {
    character: 'daenerys-targaryen',
    type: { en: 'Liberator', it: 'Liberatrice' },
    summary: {
      en: 'The queen who buys the Unsullied from her master. She has understood every word of his Valyrian, and she frees her and takes her into her service.',
      it: 'La regina che compra gli Immacolati dal suo padrone. Ha capito ogni parola del suo valyriano, e la libera e la prende al suo servizio.',
    },
  },
  misKraznys: {
    character: 'kraznys-mo-nakloz',
    type: { en: 'Former master', it: 'Ex padrone' },
    summary: {
      en: 'The slaver she interpreted for, who insulted Daenerys through her. At the plaza Daenerys turned her dragon on him and he burned.',
      it: 'Lo schiavista per cui faceva da interprete, che tramite lei insultava Daenerys. Nella piazza Daenerys gli ha scatenato contro il suo drago, e lui è bruciato.',
    },
  },

  // Kraznys mo Nakloz (books only)
  kraDaenerys: {
    character: 'daenerys-targaryen',
    type: { en: 'Buyer', it: 'Acquirente' },
    summary: {
      en: 'The young queen he insults in Valyrian, sure she cannot follow. She buys every Unsullied for one of her dragons, then sets it on him at the plaza.',
      it: 'La giovane regina che insulta in valyriano, convinto che non capisca. Compra tutti gli Immacolati in cambio di uno dei suoi draghi, poi nella piazza glielo scatena contro.',
    },
  },
  kraMissandei: {
    character: 'missandei',
    type: { en: 'Slave interpreter', it: 'Schiava interprete' },
    summary: {
      en: 'The slave girl who puts his words into the Common Tongue for Daenerys. Daenerys frees her and takes her into her service.',
      it: 'La giovane schiava che traduce le sue parole nella lingua comune per Daenerys. Daenerys la libera e la prende al suo servizio.',
    },
  },
  kraDrogon: {
    character: 'drogon',
    type: { en: 'Dragon he is sold', it: 'Drago ricevuto' },
    summary: {
      en: 'The black dragon Daenerys gives him for the Unsullied. It will not obey him, and at her word it burns him.',
      it: 'Il drago nero che Daenerys gli cede per gli Immacolati. Non gli obbedisce e, a un ordine di lei, lo brucia.',
    },
  },

  // Grey Worm, the show
  greDaenerysName: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen who freed the Unsullied and asks them to choose a leader: him. She lets them take new names, and he keeps his own, the one he had the day she set him free.',
      it: 'La regina che ha liberato gli Immacolati e chiede loro di scegliersi un capo: lui. Lascia che prendano nomi nuovi, e lui tiene il suo, quello che aveva il giorno in cui lei lo ha liberato.',
    },
  },
  greMissandei: {
    character: 'missandei',
    type: { en: 'Interpreter', it: 'Interprete' },
    summary: {
      en: 'Daenerys’s interpreter, who gathers the officers for her and explains to her where the Unsullied’s names come from.',
      it: 'L’interprete di Daenerys, che raduna gli ufficiali per lei e le spiega da dove vengono i nomi degli Immacolati.',
    },
  },
  greDaenerysTrust: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen he serves. Before the attack on Yunkai she asks what he thinks of Daario, telling him he is a leader now.',
      it: 'La regina che serve. Prima dell’attacco a Yunkai gli chiede cosa pensa di Daario, ricordandogli che ora è un capo.',
    },
  },
  greDaario: {
    character: 'daario-naharis',
    type: { en: 'Comrade in arms', it: 'Compagno d’armi' },
    summary: {
      en: 'The sellsword who has come over to Daenerys. Asked, Grey Worm says he trusts him, and the two go into Yunkai with Jorah by night.',
      it: 'Il mercenario passato dalla parte di Daenerys. Interpellato, Verme Grigio dice di fidarsi di lui, e i due entrano di notte a Yunkai con Jorah.',
    },
  },
  greJorah: {
    character: 'jorah-mormont',
    type: { en: 'Comrade in arms', it: 'Compagno d’armi' },
    summary: {
      en: 'The queen’s knight, who goes into Yunkai with him and Daario and comes back with him to tell her the city has fallen.',
      it: 'Il cavaliere della regina, che entra a Yunkai con lui e Daario e torna con lui ad annunciarle che la città è caduta.',
    },
  },
  // Grey Worm, the books
  greDaenerysFreed: {
    character: 'daenerys-targaryen',
    type: { en: 'Liberator', it: 'Liberatrice' },
    summary: {
      en: 'The queen who freed the Unsullied. They choose him as one of their officers, and when she ends the masters’ custom of a new slave name every day, he keeps the one he had the day she freed him.',
      it: 'La regina che ha liberato gli Immacolati. Loro lo scelgono come uno dei loro ufficiali, e quando lei abolisce l’usanza dei padroni di un nuovo nome da schiavo ogni giorno, lui tiene quello che aveva il giorno in cui lei lo ha liberato.',
    },
  },
  greJorahTeacher: {
    character: 'jorah-mormont',
    type: { en: 'Teacher', it: 'Maestro' },
    summary: {
      en: 'The queen’s knight, who teaches him how to command.',
      it: 'Il cavaliere della regina, che gli insegna a comandare.',
    },
  },

  // Grazdan mo Eraz, the show (as Razdal mo Eraz)
  graDaenerysShow: {
    character: 'daenerys-targaryen',
    type: { en: 'Invader', it: 'Invasora' },
    summary: {
      en: 'The queen camped outside Yunkai. He offers her gold and ships to leave the city alone, and she demands every slave freed. When he threatens that Yunkai’s friends will enslave her, her dragons drive him off and she keeps the gold.',
      it: 'La regina accampata fuori Yunkai. Lui le offre oro e navi perché lasci in pace la città, e lei pretende che ogni schiavo sia liberato. Quando lui minaccia che gli amici di Yunkai la renderanno schiava, i draghi di lei lo cacciano e lei si tiene l’oro.',
    },
  },
  graMissandei: {
    character: 'missandei',
    type: { en: 'Interpreter', it: 'Interprete' },
    summary: {
      en: 'Daenerys’s interpreter, who announces him in the queen’s camp.',
      it: 'L’interprete di Daenerys, che lo annuncia nell’accampamento della regina.',
    },
  },
  graMissandei71: {
    character: 'missandei',
    type: { en: 'Late interpreter', it: 'Interprete defunta' },
    summary: {
      en: 'Missandei, then Daenerys’s interpreter, who announces him in the queen’s camp.',
      it: 'Missandei, allora interprete di Daenerys. Annuncia Grazdan nell’accampamento della regina.',
    },
  },
  // Grazdan mo Eraz, the books
  graDaenerysBooks: {
    character: 'daenerys-targaryen',
    type: { en: 'Invader', it: 'Invasora' },
    summary: {
      en: 'The queen camped outside Yunkai. He brings her gold to spare the city and threatens to sell her as a bedslave. She sends him back with his gold and a warning that she will attack in three days.',
      it: 'La regina accampata fuori Yunkai. Lui le porta oro perché risparmi la città e minaccia di venderla come schiava di letto. Lei lo rimanda indietro con il suo oro e con l’avvertimento che attaccherà fra tre giorni.',
    },
  },
  graDrogon: {
    character: 'drogon',
    type: { en: 'Dragon', it: 'Drago' },
    summary: {
      en: 'The black dragon that sets his tokar alight at the queen’s word.',
      it: 'Il drago nero che, a un ordine della regina, gli dà fuoco al tokar.',
    },
  },

  // Mero, the show
  merDaenerysShow: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen he is paid to fight', it: 'Regina da combattere' },
    summary: {
      en: 'The queen Yunkai hired his company to fight. At the parley he mocks her, refuses to change sides and leaves with her wine. Back in camp he plans to have her killed.',
      it: 'La regina che Yunkai ha pagato la sua compagnia per combattere. Alla trattativa la deride, rifiuta di cambiare parte e se ne va con il suo vino. Tornato al campo, progetta di farla uccidere.',
    },
  },
  merDaenerys73: {
    character: 'daenerys-targaryen',
    type: { en: 'Late queen', it: 'Regina defunta' },
    summary: {
      en: 'The queen Yunkai hired his company to fight. At the parley he mocks her, refuses to change sides and leaves with her wine. Back in camp he plans to have her killed.',
      it: 'La regina che Yunkai ha pagato la sua compagnia per combattere. Alla trattativa la deride, rifiuta di cambiare parte e se ne va con il suo vino. Tornato al campo, progetta di farla uccidere.',
    },
  },
  merDaario: {
    character: 'daario-naharis',
    type: { en: 'Lieutenant', it: 'Luogotenente' },
    summary: {
      en: 'His lieutenant, who draws the coin that sends him to kill Daenerys. Instead he kills Mero and takes his head to her.',
      it: 'Il suo luogotenente, che pesca la moneta che lo manda a uccidere Daenerys. Invece uccide Mero e porta a lei la sua testa.',
    },
  },
  merMissandei: {
    character: 'missandei',
    type: { en: 'Interpreter', it: 'Interprete' },
    summary: {
      en: 'Daenerys’s interpreter, whom he gropes at the parley.',
      it: 'L’interprete di Daenerys, su cui allunga le mani alla trattativa.',
    },
  },
  merMissandei71: {
    character: 'missandei',
    type: { en: 'Late interpreter', it: 'Interprete defunta' },
    summary: {
      en: 'Missandei, then Daenerys’s interpreter, whom he gropes at the parley.',
      it: 'Missandei, allora interprete di Daenerys. Alla trattativa Mero allunga le mani su Missandei.',
    },
  },
  merGreyWorm: {
    character: 'grey-worm',
    type: { en: 'Unsullied commander', it: 'Comandante degli Immacolati' },
    summary: {
      en: 'The commander of the Unsullied, who offers to cut out his tongue for his insults.',
      it: 'Il comandante degli Immacolati, che per i suoi insulti si offre di tagliargli la lingua.',
    },
  },
  // Mero, the books
  merDaenerysBooks: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen he is paid to fight', it: 'Regina da combattere' },
    summary: {
      en: 'The queen Yunkai hired his company to fight. He laughs at her offer to change sides but takes a wagonload of wine for his men, who are too drunk to fight when she attacks that night.',
      it: 'La regina che Yunkai ha pagato la sua compagnia per combattere. Lui ride della sua offerta di cambiare parte ma accetta un carro di vino per i suoi uomini, che sono troppo ubriachi per combattere quando lei attacca quella notte.',
    },
  },

  // Daario Naharis, the show
  daaDaenerysOath: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen his company was hired to fight. At the parley he sees through her bluff about her numbers. Sent to kill her, he brings her his captains’ heads and swears her his sword and his heart.',
      it: 'La regina che la sua compagnia è stata pagata per combattere. Alla trattativa smaschera il suo bluff sul numero dei soldati. Mandato a ucciderla, le porta le teste dei suoi capitani e le giura la sua spada e il suo cuore.',
    },
  },
  daaMero: {
    character: 'mero',
    type: { en: 'Late captain', it: 'Capitano defunto' },
    summary: {
      en: 'Mero, then captain of the Second Sons, who had him draw the coin to kill Daenerys. Daario killed him and took his head to her.',
      it: 'Mero, allora capitano dei Secondi Figli, che ha fatto pescare a Daario la moneta per uccidere Daenerys. Daario lo ha ucciso e ha portato a lei la testa di Mero.',
    },
  },
  daaMissandei: {
    character: 'missandei',
    type: { en: 'Hostage', it: 'Ostaggio' },
    summary: {
      en: 'Daenerys’s interpreter. When he slips into the queen’s tent he holds a knife to her throat, then lets her go.',
      it: 'L’interprete di Daenerys. Quando entra di nascosto nella tenda della regina le punta un coltello alla gola, poi la lascia andare.',
    },
  },
  daaDaenerysYunkai: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen he now serves. He shows her a back gate into Yunkai, goes in by night, and brings her the city’s flag.',
      it: 'La regina che ora serve. Le indica una porta secondaria per entrare a Yunkai, ci entra di notte e le porta la bandiera della città.',
    },
  },
  daaJorah: {
    character: 'jorah-mormont',
    type: { en: 'Wary ally', it: 'Alleato diffidente' },
    summary: {
      en: 'The queen’s knight, who doubts his plan and his loyalty, and goes into Yunkai with him.',
      it: 'Il cavaliere della regina, che dubita del suo piano e della sua lealtà, ed entra a Yunkai con lui.',
    },
  },
  daaGreyWorm: {
    character: 'grey-worm',
    type: { en: 'Comrade in arms', it: 'Compagno d’armi' },
    summary: {
      en: 'The Unsullied commander, who tells Daenerys he trusts him and fights his way into Yunkai at his side.',
      it: 'Il comandante degli Immacolati, che dice a Daenerys di fidarsi di lui e si apre la strada dentro Yunkai al suo fianco.',
    },
  },
  daaMeroDead: {
    character: 'mero',
    type: { en: 'Late captain', it: 'Capitano defunto' },
    summary: {
      en: 'Mero, then captain of the Second Sons, who sent him to kill Daenerys. Daario killed him and took his head to her.',
      it: 'Mero, allora capitano dei Secondi Figli, che aveva mandato Daario a uccidere Daenerys. Daario lo ha ucciso e ha portato a lei la testa di Mero.',
    },
  },
  // Daario Naharis, the books
  daaDaenerysStormcrows: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen his company was hired to fight. He smiles at her as the captains leave the parley, then brings her the other two captains’ heads and swears his company to her.',
      it: 'La regina che la sua compagnia è stata pagata per combattere. Le sorride mentre i capitani lasciano la trattativa, poi le porta le teste degli altri due capitani e le giura la fedeltà della sua compagnia.',
    },
  },
  daaPrendahl: {
    character: 'prendahl-na-ghezn',
    type: {
      en: 'Late fellow captain',
      it: 'Capitano defunto della sua compagnia',
    },
    summary: {
      en: 'Another captain of the Stormcrows, who turned down Daenerys’s offer. Daario killed him and took his head to her.',
      it: 'Un altro capitano dei Corvi della Tempesta, che ha respinto l’offerta di Daenerys. Daario lo ha ucciso e ha portato a lei la sua testa.',
    },
  },
  daaJorahWary: {
    character: 'jorah-mormont',
    type: { en: 'Wary knight', it: 'Cavaliere diffidente' },
    summary: {
      en: 'The queen’s knight, who warns her not to trust him.',
      it: 'Il cavaliere della regina, che la avverte di non fidarsi di lui.',
    },
  },

  // Prendahl na Ghezn (books only)
  preDaenerys: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen he is paid to fight', it: 'Regina da combattere' },
    summary: {
      en: 'The queen Yunkai hired the Stormcrows to fight. At the parley he turns down her offer to change sides.',
      it: 'La regina che Yunkai ha pagato i Corvi della Tempesta per combattere. Alla trattativa respinge la sua offerta di cambiare parte.',
    },
  },
  preDaario: {
    character: 'daario-naharis',
    type: { en: 'Fellow captain', it: 'Altro capitano' },
    summary: {
      en: 'Another captain of the Stormcrows, who kills him and takes his head to Daenerys.',
      it: 'Un altro capitano dei Corvi della Tempesta, che lo uccide e porta la sua testa a Daenerys.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Robb's war and the Riverlands (#1653): the cards of the group's new
 * characters. The show: "Walk of Punishment" (episode 23), "Kissed by Fire"
 * (25), "The Climb" (26) and "The Rains of Castamere" (29). The books:
 * Catelyn II to VII (chapters 158, 164, 179, 189, 193 and 195).
 */
const riverlands = {
  // Jeyne Westerling (books only)
  jeyRobb: {
    character: 'robb-stark',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'The king she nursed at the Crag after he was wounded storming it. The night he heard his brothers had been killed she comforted him, and he married her the next morning.',
      it: 'Il re che ha curato al Crag, dopo che era stato ferito nell’assalto al castello. La notte in cui lui ha saputo della morte dei fratelli lei lo ha consolato, e la mattina dopo Robb l’ha sposata.',
    },
  },
  jeyCatelyn: {
    character: 'catelyn-stark',
    type: { en: 'Mother-in-law', it: 'Suocera' },
    summary: {
      en: 'Robb’s mother. At Riverrun Robb presents Jeyne to her as his lady wife.',
      it: 'La madre di Robb. A Delta delle Acque Robb le presenta Jeyne come sua moglie.',
    },
  },
  jeyGreyWind: {
    character: 'grey-wind',
    type: { en: 'Wolf she fears', it: 'Lupo che teme' },
    summary: {
      en: 'Robb’s direwolf. She is afraid of him, so Robb keeps him away from her side.',
      it: 'Il metalupo di Robb. Lei ne ha paura, e per questo Robb lo tiene lontano da lei.',
    },
  },
  jeyRolph: {
    character: 'rolph-spicer',
    type: { en: 'Uncle', it: 'Zio' },
    summary: {
      en: 'Her mother’s brother, who came over to Robb with the family to escape the Lannisters’ revenge.',
      it: 'Il fratello di sua madre, passato con la famiglia dalla parte di Robb per sfuggire alla vendetta dei Lannister.',
    },
  },
  jeyRaynald: {
    character: 'raynald-westerling',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'Her brother, who came to Riverrun with the family when she married Robb.',
      it: 'Suo fratello, venuto a Delta delle Acque con la famiglia quando lei ha sposato Robb.',
    },
  },
  jeyCatelynAdvice: {
    character: 'catelyn-stark',
    type: { en: 'Mother-in-law', it: 'Suocera' },
    summary: {
      en: 'Robb’s mother. The night Robb beheads Lord Karstark, Jeyne goes to her to ask how to comfort him, and promises she will give him children soon.',
      it: 'La madre di Robb. La notte in cui Robb decapita lord Karstark, Jeyne va da lei a chiederle come consolarlo, e le promette che presto gli darà dei figli.',
    },
  },
  jeyRobbLeaves: {
    character: 'robb-stark',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'The king she married. He leaves her at Riverrun when he rides to the Twins for Edmure’s wedding.',
      it: 'Il re che ha sposato. La lascia a Delta delle Acque quando parte per le Torri Gemelle, alle nozze di Edmure.',
    },
  },
  jeyRaynaldBanner: {
    character: 'raynald-westerling',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'Her brother, the one of her family who rides with Robb to the Twins.',
      it: 'Suo fratello, l’unico della famiglia che segue Robb alle Torri Gemelle.',
    },
  },
  jeyRolphErrand: {
    character: 'rolph-spicer',
    type: { en: 'Uncle', it: 'Zio' },
    summary: {
      en: 'Her uncle, whom Robb sends to the Golden Tooth to hand over a Lannister prisoner in an exchange of captives.',
      it: 'Suo zio, che Robb manda al Dente d’Oro a consegnare un prigioniero Lannister in uno scambio di ostaggi.',
    },
  },
  jeyGreyWindPast: {
    character: 'grey-wind',
    type: { en: 'Wolf she fears', it: 'Lupo che teme' },
    summary: {
      en: 'Robb’s direwolf. She was afraid of him, so Robb kept him away from her side.',
      it: 'Il metalupo di Robb. Lei ne aveva paura, e per questo Robb lo teneva lontano da lei.',
    },
  },
  jeyRaynaldPast: {
    character: 'raynald-westerling',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'Her brother, the one of her family who rode with Robb to the Twins.',
      it: 'Suo fratello, l’unico della famiglia che ha seguito Robb alle Torri Gemelle.',
    },
  },
  jeyRolphPast: {
    character: 'rolph-spicer',
    type: { en: 'Uncle', it: 'Zio' },
    summary: {
      en: 'Her uncle, whom Robb sent to the Golden Tooth to hand over a Lannister prisoner in an exchange of captives.',
      it: 'Suo zio, che Robb ha mandato al Dente d’Oro a consegnare un prigioniero Lannister in uno scambio di ostaggi.',
    },
  },
  rolJeynePast: {
    character: 'jeyne-westerling',
    type: { en: 'Niece', it: 'Nipote' },
    summary: {
      en: 'His sister’s daughter, whom Robb married. The family left the Lannisters’ side with her.',
      it: 'La figlia di sua sorella, che Robb aveva sposato. La famiglia ha lasciato i Lannister insieme a lei.',
    },
  },
  rayGreyWindPast: {
    character: 'grey-wind',
    type: { en: 'Wolf left with him', it: 'Lupo lasciato con lui' },
    summary: {
      en: 'Robb’s direwolf, which would not go through the gatehouse of the Twins. Robb left Raynald outside with him.',
      it: 'Il metalupo di Robb, che non voleva passare dal corpo di guardia delle Torri Gemelle. Robb aveva lasciato Raynald fuori con lui.',
    },
  },
  lotGreyWindPast: {
    character: 'grey-wind',
    type: { en: 'Wolf at the gate', it: 'Lupo alla porta' },
    summary: {
      en: 'Robb’s direwolf, which would not go through the gatehouse. Lothar offered to hand him to the master of hounds; Robb left him outside with Ser Raynald.',
      it: 'Il metalupo di Robb, che non voleva passare dal corpo di guardia. Lothar si era offerto di affidarlo al maestro dei cani; Robb lo aveva lasciato fuori con ser Raynald.',
    },
  },
  jeyRobbDead: {
    character: 'robb-stark',
    type: { en: 'Late husband', it: 'Marito defunto' },
    summary: {
      en: 'The king she married, who left her at Riverrun to ride to the Twins for Edmure’s wedding. He was killed at the wedding feast.',
      it: 'Il re che aveva sposato, che l’aveva lasciata a Delta delle Acque per andare alle nozze di Edmure alle Torri Gemelle. Alla festa nuziale è stato ucciso.',
    },
  },
  jeyCatelynDead: {
    character: 'catelyn-stark',
    type: { en: 'Mother-in-law', it: 'Suocera' },
    summary: {
      en: 'Robb’s mother, to whom Jeyne went for advice and promised children. She was killed with Robb at the Twins.',
      it: 'La madre di Robb, a cui Jeyne aveva chiesto consiglio promettendole dei nipoti. È stata uccisa con Robb alle Torri Gemelle.',
    },
  },

  // Rolph Spicer (books only)
  rolJeyne: {
    character: 'jeyne-westerling',
    type: { en: 'Niece', it: 'Nipote' },
    summary: {
      en: 'His sister’s daughter, whom Robb has married. The family left the Lannisters’ side with her.',
      it: 'La figlia di sua sorella, che Robb ha sposato. La famiglia ha lasciato i Lannister insieme a lei.',
    },
  },
  rolRobb: {
    character: 'robb-stark',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king who married his niece. At his mother’s urging Robb finds him an errand that takes him away from court.',
      it: 'Il re che ha sposato sua nipote. Su richiesta della madre, Robb gli trova un incarico che lo allontani dalla corte.',
    },
  },
  rolGreyWind: {
    character: 'grey-wind',
    type: {
      en: 'Wolf that growled at him',
      it: 'Lupo che gli ringhiava contro',
    },
    summary: {
      en: 'Robb’s direwolf, which growled whenever Rolph came near.',
      it: 'Il metalupo di Robb, che ringhiava ogni volta che Rolph gli si avvicinava.',
    },
  },
  rolCatelyn: {
    character: 'catelyn-stark',
    type: { en: 'King’s mother', it: 'Madre del re' },
    summary: {
      en: 'Robb’s mother. She dislikes the way the wolf growls at Rolph, and persuades Robb to send him away.',
      it: 'La madre di Robb. Non le piace che il lupo ringhi a Rolph, e convince Robb a mandarlo via.',
    },
  },
  rolRobbErrand: {
    character: 'robb-stark',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king who married his niece. He sends Rolph to the Golden Tooth to hand over a Lannister prisoner in an exchange of captives.',
      it: 'Il re che ha sposato sua nipote. Manda Rolph al Dente d’Oro a consegnare un prigioniero Lannister in uno scambio di ostaggi.',
    },
  },
  rolRobbDead: {
    character: 'robb-stark',
    type: { en: 'Late king', it: 'Re defunto' },
    summary: {
      en: 'The king who married his niece and sent Rolph to the Golden Tooth with a Lannister prisoner. He was killed at the Twins.',
      it: 'Il re che aveva sposato sua nipote e mandato Rolph al Dente d’Oro con un prigioniero Lannister. È stato ucciso alle Torri Gemelle.',
    },
  },
  rolCatelynDead: {
    character: 'catelyn-stark',
    type: { en: 'Late king’s mother', it: 'Madre del re defunto' },
    summary: {
      en: 'Robb’s mother, who had Robb send Rolph away from court. She was killed with her son at the Twins.',
      it: 'La madre di Robb, che aveva fatto allontanare Rolph dalla corte. È stata uccisa con il figlio alle Torri Gemelle.',
    },
  },

  // Raynald Westerling (books only)
  rayJeyne: {
    character: 'jeyne-westerling',
    type: { en: 'Sister', it: 'Sorella' },
    summary: {
      en: 'His sister, whom Robb has married. Robb introduces the family to his mother at Riverrun.',
      it: 'Sua sorella, che Robb ha sposato. A Delta delle Acque Robb presenta la famiglia a sua madre.',
    },
  },
  rayRobb: {
    character: 'robb-stark',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king his sister has married.',
      it: 'Il re che ha sposato sua sorella.',
    },
  },
  rayCatelyn: {
    character: 'catelyn-stark',
    type: { en: 'King’s mother', it: 'Madre del re' },
    summary: {
      en: 'Robb’s mother, to whom the king introduces the family.',
      it: 'La madre di Robb, a cui il re presenta la famiglia.',
    },
  },
  rayRobbBanner: {
    character: 'robb-stark',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'His sister’s husband. Raynald bears his banner on the road to the Twins.',
      it: 'Il marito di sua sorella. Raynald ne porta lo stendardo sulla strada per le Torri Gemelle.',
    },
  },
  rayGreyWind: {
    character: 'grey-wind',
    type: { en: 'Wolf in his keeping', it: 'Lupo affidato a lui' },
    summary: {
      en: 'Robb’s direwolf, which will not go through the gatehouse of the Twins. Robb leaves Raynald outside with him.',
      it: 'Il metalupo di Robb, che non vuole passare dal corpo di guardia delle Torri Gemelle. Robb lascia Raynald fuori con lui.',
    },
  },
  rayJeyneHome: {
    character: 'jeyne-westerling',
    type: { en: 'Sister', it: 'Sorella' },
    summary: {
      en: 'His sister, left behind at Riverrun. The Freys are angry that she has not come.',
      it: 'Sua sorella, rimasta a Delta delle Acque. I Frey sono offesi perché non è venuta.',
    },
  },
  rayRobbDead: {
    character: 'robb-stark',
    type: { en: 'Late king', it: 'Re defunto' },
    summary: {
      en: 'His sister’s husband, whose banner Raynald bore to the Twins. He was killed at the wedding feast.',
      it: 'Il marito di sua sorella, di cui Raynald aveva portato lo stendardo alle Torri Gemelle. È stato ucciso alla festa nuziale.',
    },
  },
  rayCatelynDead: {
    character: 'catelyn-stark',
    type: { en: 'Late king’s mother', it: 'Madre del re defunto' },
    summary: {
      en: 'Robb’s mother, who rode beside him to the Twins. She was killed with him there.',
      it: 'La madre di Robb, che aveva cavalcato al suo fianco fino alle Torri Gemelle. È stata uccisa lì insieme a lui.',
    },
  },

  // Willem Lannister, the show
  wilTalisa: {
    character: 'talisa-maegyr',
    type: { en: 'Healer', it: 'Guaritrice' },
    summary: {
      en: 'Robb’s queen, who comes down to the cells to dress the prisoners’ wounds. Asked if Robb eats his enemies, she teases that he spares children except at the full moon.',
      it: 'La regina di Robb, che scende nelle celle a medicare i prigionieri. Quando le chiedono se Robb divori i nemici, scherza che risparmia i bambini, tranne con la luna piena.',
    },
  },
  wilEdmure: {
    character: 'edmure-tully',
    type: { en: 'Captor', it: 'Carceriere' },
    summary: {
      en: 'The lord whose men took him prisoner in battle. Edmure holds him at Riverrun as a hostage.',
      it: 'Il lord i cui uomini lo hanno fatto prigioniero in battaglia. Edmure lo tiene a Delta delle Acque come ostaggio.',
    },
  },
  wilMartyn: {
    character: 'martyn-lannister',
    type: { en: 'Fellow prisoner', it: 'Compagno di prigionia' },
    summary: {
      en: 'The other Lannister squire held in the cell with him. Martyn is the one who asks about Robb and the wolf.',
      it: 'L’altro scudiero Lannister rinchiuso nella cella con lui. È Martyn a chiedere di Robb e del lupo.',
    },
  },
  wilRobb: {
    character: 'robb-stark',
    type: { en: 'Enemy king', it: 'Re nemico' },
    summary: {
      en: 'The king in the North, of whom the Lannister men tell tales: that he turns into a wolf and eats his enemies.',
      it: 'Il re del Nord, di cui gli uomini dei Lannister raccontano che si trasforma in lupo e divora i nemici.',
    },
  },
  wilRickard: {
    character: 'rickard-karstark',
    type: { en: 'Killer', it: 'Assassino' },
    summary: {
      en: 'The northern lord who broke into the cell with his men. Willem asked whether it was a rescue, and the Karstark men killed him.',
      it: 'Il lord del Nord che ha fatto irruzione nella cella con i suoi uomini. Willem ha chiesto se fosse un salvataggio, e gli uomini di Karstark lo hanno ucciso.',
    },
  },
  wilMartynDead: {
    character: 'martyn-lannister',
    type: { en: 'Fellow prisoner', it: 'Compagno di prigionia' },
    summary: {
      en: 'The other Lannister squire in his cell. He begged for his life, and Lord Karstark stabbed him.',
      it: 'L’altro scudiero Lannister della sua cella. Ha implorato di avere salva la vita, e lord Karstark lo ha pugnalato.',
    },
  },
  wilTalisaPast: {
    character: 'talisa-maegyr',
    type: { en: 'Healer', it: 'Guaritrice' },
    summary: {
      en: 'Robb’s queen, who dressed the prisoners’ wounds in the cells and teased them about the tales of Robb the wolf.',
      it: 'La regina di Robb, che medicava i prigionieri nelle celle e li prendeva in giro per le storie su Robb il lupo.',
    },
  },
  wilEdmurePast: {
    character: 'edmure-tully',
    type: { en: 'Captor', it: 'Carceriere' },
    summary: {
      en: 'The lord who held him at Riverrun as a hostage.',
      it: 'Il lord che lo teneva in ostaggio a Delta delle Acque.',
    },
  },
  // Willem Lannister, the books: Catelyn III, where his body is laid
  // before Robb.
  wilRickardBook: {
    character: 'rickard-karstark',
    type: { en: 'Killer', it: 'Assassino' },
    summary: {
      en: 'The northern lord who wanted vengeance on Jaime for his sons. He and his men murdered Willem in his cell at Riverrun.',
      it: 'Il lord del Nord che voleva vendicarsi di Jaime per i suoi figli. Lui e i suoi uomini hanno ucciso Willem nella sua cella a Delta delle Acque.',
    },
  },
  wilRobbBook: {
    character: 'robb-stark',
    type: { en: 'Captor', it: 'Carceriere' },
    summary: {
      en: 'The king who held him prisoner at Riverrun. Willem’s body was laid before him in the great hall.',
      it: 'Il re che lo teneva prigioniero a Delta delle Acque. Il corpo di Willem è stato deposto davanti a lui nella sala grande.',
    },
  },

  // Martyn Lannister (show only)
  marTalisa: {
    character: 'talisa-maegyr',
    type: { en: 'Healer', it: 'Guaritrice' },
    summary: {
      en: 'Robb’s queen, who dresses his wounded hand in the cell. When he asks if Robb eats his enemies, she teases that he spares children except at the full moon.',
      it: 'La regina di Robb, che gli medica la mano ferita nella cella. Quando lui le chiede se Robb divori i nemici, scherza che risparmia i bambini, tranne con la luna piena.',
    },
  },
  marEdmure: {
    character: 'edmure-tully',
    type: { en: 'Captor', it: 'Carceriere' },
    summary: {
      en: 'The lord whose men took him prisoner in battle. Edmure holds him at Riverrun as a hostage.',
      it: 'Il lord i cui uomini lo hanno fatto prigioniero in battaglia. Edmure lo tiene a Delta delle Acque come ostaggio.',
    },
  },
  marWillem: {
    character: 'willem-lannister',
    type: { en: 'Fellow prisoner', it: 'Compagno di prigionia' },
    summary: {
      en: 'The other Lannister squire held in the cell with him, who watches in silence.',
      it: 'L’altro scudiero Lannister rinchiuso nella cella con lui, che osserva in silenzio.',
    },
  },
  marRobb: {
    character: 'robb-stark',
    type: { en: 'Enemy king', it: 'Re nemico' },
    summary: {
      en: 'The king in the North. Martyn asks the queen if it is true that he turns into a wolf and eats his enemies.',
      it: 'Il re del Nord. Martyn chiede alla regina se sia vero che si trasforma in lupo e divora i nemici.',
    },
  },
  marRickard: {
    character: 'rickard-karstark',
    type: { en: 'Killer', it: 'Assassino' },
    summary: {
      en: 'The northern lord who broke into the cell with his men. Martyn begged, saying he was only a squire, and Lord Karstark stabbed him.',
      it: 'Il lord del Nord che ha fatto irruzione nella cella con i suoi uomini. Martyn lo ha implorato, dicendo di essere solo uno scudiero, e lord Karstark lo ha pugnalato.',
    },
  },
  marWillemDead: {
    character: 'willem-lannister',
    type: { en: 'Fellow prisoner', it: 'Compagno di prigionia' },
    summary: {
      en: 'The other Lannister squire in his cell, who asked whether the men were a rescue. The Karstark men killed him first.',
      it: 'L’altro scudiero Lannister della sua cella, che ha chiesto se quegli uomini fossero venuti a salvarli. Gli uomini di Karstark lo hanno ucciso per primo.',
    },
  },
  marTalisaPast: {
    character: 'talisa-maegyr',
    type: { en: 'Healer', it: 'Guaritrice' },
    summary: {
      en: 'Robb’s queen, who dressed his wounded hand in the cell and teased him about the tales of Robb the wolf.',
      it: 'La regina di Robb, che gli aveva medicato la mano ferita nella cella e lo aveva preso in giro per le storie su Robb il lupo.',
    },
  },

  // Lothar Frey (the books; the show names him only past the stage)
  lotWalder: {
    character: 'walder-frey',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'His father, the lord of the Twins, whose terms he carries to Riverrun: Robb must come and apologise in person, and Edmure must marry Roslin.',
      it: 'Suo padre, il signore delle Torri Gemelle, di cui porta le condizioni a Delta delle Acque: Robb deve andare a scusarsi di persona, ed Edmure deve sposare Roslin.',
    },
  },
  lotRobb: {
    character: 'robb-stark',
    type: {
      en: 'King who broke his word',
      it: 'Re che ha mancato alla parola',
    },
    summary: {
      en: 'The king who broke his vow to marry a Frey. He asks Lothar to help launch Lord Hoster’s funeral boat as a gesture to his house.',
      it: 'Il re che ha mancato alla promessa di sposare una Frey. Chiede a Lothar di aiutarlo a varare la barca funebre di lord Hoster, come gesto verso la sua casata.',
    },
  },
  lotEdmure: {
    character: 'edmure-tully',
    type: { en: 'Bridegroom', it: 'Sposo' },
    summary: {
      en: 'The new lord of Riverrun, whom his father demands as a husband for Roslin. Edmure balks at not choosing his own wife.',
      it: 'Il nuovo signore di Delta delle Acque, che suo padre pretende come marito per Roslin. Edmure recalcitra all’idea di non scegliersi la moglie.',
    },
  },
  lotCatelyn: {
    character: 'catelyn-stark',
    type: { en: 'King’s mother', it: 'Madre del re' },
    summary: {
      en: 'Robb’s mother. At dinner Lothar tells her that Winterfell has burned, and that the Bastard of Bolton saved the survivors.',
      it: 'La madre di Robb. A cena Lothar le racconta che Grande Inverno è bruciata, e che il Bastardo di Bolton ha salvato i superstiti.',
    },
  },
  lotWalderRivers: {
    character: 'walder-rivers',
    type: { en: 'Fellow envoy', it: 'Compagno di ambasceria' },
    summary: {
      en: 'His father’s bastard son, who rides to Riverrun with him to bring the terms.',
      it: 'Il figlio bastardo di suo padre, che va con lui a Delta delle Acque a portare le condizioni.',
    },
  },
  lotGreyWind: {
    character: 'grey-wind',
    type: { en: 'Wolf at the gate', it: 'Lupo alla porta' },
    summary: {
      en: 'Robb’s direwolf, which will not go through the gatehouse. Lothar offers to hand him to the master of hounds; Robb leaves him outside with Ser Raynald.',
      it: 'Il metalupo di Robb, che non vuole passare dal corpo di guardia. Lothar si offre di affidarlo al maestro dei cani; Robb lo lascia fuori con ser Raynald.',
    },
  },
  lotRobbGuest: {
    character: 'robb-stark',
    type: { en: 'Guest', it: 'Ospite' },
    summary: {
      en: 'The king who comes to the Twins for Edmure’s wedding, to apologise to Lord Walder for his broken vow.',
      it: 'Il re che arriva alle Torri Gemelle per le nozze di Edmure, a scusarsi con lord Walder per la promessa mancata.',
    },
  },
  lotEdmureWed: {
    character: 'edmure-tully',
    type: { en: 'Bridegroom', it: 'Sposo' },
    summary: {
      en: 'The lord of Riverrun, who comes to the Twins to marry Roslin.',
      it: 'Il signore di Delta delle Acque, venuto alle Torri Gemelle a sposare Roslin.',
    },
  },
  lotRobbDead: {
    character: 'robb-stark',
    type: { en: 'Guest', it: 'Ospite' },
    summary: {
      en: 'The king who came to the Twins to apologise for his broken vow. He was killed at the wedding feast.',
      it: 'Il re venuto alle Torri Gemelle a scusarsi per la promessa mancata. È stato ucciso alla festa nuziale.',
    },
  },
  lotCatelynDead: {
    character: 'catelyn-stark',
    type: { en: 'Guest', it: 'Ospite' },
    summary: {
      en: 'Robb’s mother, to whom Lothar brought the news of Winterfell at Riverrun. She was killed at the wedding feast.',
      it: 'La madre di Robb, a cui Lothar aveva portato le notizie di Grande Inverno a Delta delle Acque. È stata uccisa alla festa nuziale.',
    },
  },
  lotEdmureFeast: {
    character: 'edmure-tully',
    type: { en: 'Sister’s husband', it: 'Marito della sorella' },
    summary: {
      en: 'Lord Hoster’s son, who married Roslin at the Twins and was carried off to the bedding.',
      it: 'Il figlio di lord Hoster, che ha sposato Roslin alle Torri Gemelle ed è stato portato via per la cerimonia della consumazione.',
    },
  },
  lotWalderFeast: {
    character: 'walder-frey',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'His father, who welcomed Robb with bread and salt and called for the bedding at the wedding feast.',
      it: 'Suo padre, che ha accolto Robb con pane e sale e alla festa nuziale ha chiamato la cerimonia della consumazione.',
    },
  },

  // Walder Rivers (the books; the show names him only past the stage)
  wriWalder: {
    character: 'walder-frey',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'His father, the lord of the Twins, whose terms he and Lothar bring to Riverrun.',
      it: 'Suo padre, il signore delle Torri Gemelle, di cui lui e Lothar portano le condizioni a Delta delle Acque.',
    },
  },
  wriLothar: {
    character: 'lothar-frey',
    type: { en: 'Fellow envoy', it: 'Compagno di ambasceria' },
    summary: {
      en: 'His father’s son, who speaks for Lord Walder at Riverrun.',
      it: 'Il figlio di suo padre, che parla per lord Walder a Delta delle Acque.',
    },
  },
  wriRobb: {
    character: 'robb-stark',
    type: {
      en: 'King who broke his word',
      it: 'Re che ha mancato alla parola',
    },
    summary: {
      en: 'The king who broke his vow to marry a Frey. He hears the terms and dismisses the two envoys.',
      it: 'Il re che ha mancato alla promessa di sposare una Frey. Ascolta le condizioni e congeda i due inviati.',
    },
  },
  wriRobbDead: {
    character: 'robb-stark',
    type: { en: 'Late king', it: 'Re defunto' },
    summary: {
      en: 'The king who broke his vow to marry a Frey and heard the envoys’ terms at Riverrun. He was killed at the Twins.',
      it: 'Il re che aveva mancato alla promessa di sposare una Frey e ascoltato le condizioni degli inviati a Delta delle Acque. È stato ucciso alle Torri Gemelle.',
    },
  },

  // Roslin Frey: both media at her gate, then each medium's wedding
  rosWalder: {
    character: 'walder-frey',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'Her father, who demands that Edmure Tully marry her as the price of renewing his alliance with Robb.',
      it: 'Suo padre, che pretende che Edmure Tully la sposi come prezzo per rinnovare l’alleanza con Robb.',
    },
  },
  rosEdmure: {
    character: 'edmure-tully',
    type: { en: 'Promised husband', it: 'Promesso sposo' },
    summary: {
      en: 'The lord of Riverrun her father means her to marry.',
      it: 'Il signore di Delta delle Acque che suo padre vuole farle sposare.',
    },
  },
  rosEdmureShow: {
    character: 'edmure-tully',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'The lord she married at the Twins. He was relieved to find her beautiful, and only had eyes for her until the bedding.',
      it: 'Il lord che ha sposato alle Torri Gemelle. È stato sollevato nel trovarla bella, e fino alla cerimonia della consumazione ha avuto occhi solo per lei.',
    },
  },
  rosWalderShow: {
    character: 'walder-frey',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'Her father, who gave her to Edmure and called for the bedding at the end of the feast.',
      it: 'Suo padre, che l’ha data in sposa a Edmure e a fine banchetto ha chiamato la cerimonia della consumazione.',
    },
  },
  rosRobbShow: {
    character: 'robb-stark',
    type: { en: 'Late king', it: 'Re defunto' },
    summary: {
      en: 'The king who broke his promise to marry one of her sisters, and apologised to them at the Twins. He was killed there after the wedding.',
      it: 'Il re che aveva mancato alla promessa di sposare una delle sorelle di Roslin, e a loro si era scusato alle Torri Gemelle. È stato ucciso lì dopo le nozze.',
    },
  },
  rosCatelynShow: {
    character: 'catelyn-stark',
    type: { en: 'Husband’s sister', it: 'Sorella del marito' },
    summary: {
      en: 'Edmure’s sister, who came to the Twins for the wedding. She was killed there that night.',
      it: 'La sorella di Edmure, venuta alle Torri Gemelle per le nozze. È stata uccisa lì quella notte.',
    },
  },
  rosTalisa: {
    character: 'talisa-maegyr',
    type: { en: 'Late king’s wife', it: 'Moglie del re defunto' },
    summary: {
      en: 'The woman Robb married instead of a Frey. She was killed at the wedding feast.',
      it: 'La donna che Robb aveva sposato al posto di una Frey. È stata uccisa alla festa nuziale.',
    },
  },
  rosEdmureBook: {
    character: 'edmure-tully',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'The lord she married at the Twins. At the feast he doted on her, and she wept as she was carried off to the bedding.',
      it: 'Il lord che ha sposato alle Torri Gemelle. Al banchetto era tutto attenzioni per lei, e lei piangeva mentre la portavano via per la cerimonia della consumazione.',
    },
  },
  rosWalderBook: {
    character: 'walder-frey',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'Her father, who had her brought out to meet Edmure and called for the bedding at the end of the feast.',
      it: 'Suo padre, che l’ha fatta presentare a Edmure e a fine banchetto ha chiamato la cerimonia della consumazione.',
    },
  },
  rosLothar: {
    character: 'lothar-frey',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'Her brother, who carried their father’s terms, her marriage to Edmure among them, to Riverrun.',
      it: 'Suo fratello, che aveva portato a Delta delle Acque le condizioni del padre, fra cui le sue nozze con Edmure.',
    },
  },
  rosRobbBook: {
    character: 'robb-stark',
    type: { en: 'Late king', it: 'Re defunto' },
    summary: {
      en: 'The king who broke his promise to marry a Frey, and came to the Twins to apologise. He was killed at Roslin’s wedding feast.',
      it: 'Il re che aveva mancato alla promessa di sposare una Frey ed era venuto alle Torri Gemelle a scusarsi. È stato ucciso al banchetto di nozze di Roslin.',
    },
  },
  rosCatelynBook: {
    character: 'catelyn-stark',
    type: { en: 'Husband’s sister', it: 'Sorella del marito' },
    summary: {
      en: 'Edmure’s sister, who came to the Twins with Robb. She was killed at the wedding feast.',
      it: 'La sorella di Edmure, venuta alle Torri Gemelle con Robb. È stata uccisa al banchetto di nozze.',
    },
  },

  // Ryman Frey (books only)
  rymRobb: {
    character: 'robb-stark',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king whose host he meets on the road to the Twins. Ryman is angry that Robb has not brought his queen.',
      it: 'Il re di cui va incontro all’esercito sulla strada per le Torri Gemelle. Ryman è irritato perché Robb non ha portato la regina.',
    },
  },
  rymCatelyn: {
    character: 'catelyn-stark',
    type: { en: 'King’s mother', it: 'Madre del re' },
    summary: {
      en: 'Robb’s mother, who offers her apologies for the absent queen.',
      it: 'La madre di Robb, che si scusa per l’assenza della regina.',
    },
  },
  rymWalder: {
    character: 'walder-frey',
    type: { en: 'Grandfather', it: 'Nonno' },
    summary: {
      en: 'His grandfather, the lord of the Twins, who will be displeased that the queen has not come.',
      it: 'Suo nonno, il signore delle Torri Gemelle, che sarà scontento che la regina non sia venuta.',
    },
  },
  rymDacey: {
    character: 'dacey-mormont',
    type: { en: 'Woman he killed', it: 'Donna che ha ucciso' },
    summary: {
      en: 'A northern woman who ran for the door when the slaughter began. Ryman came through it with his men and sank his axe into her.',
      it: 'Una donna del Nord che quando è cominciato il massacro è corsa verso la porta. Ryman l’ha varcata con i suoi uomini e le ha piantato l’ascia nel ventre.',
    },
  },
  rymCatelynFeast: {
    character: 'catelyn-stark',
    type: { en: 'Late king’s mother', it: 'Madre del re defunto' },
    summary: {
      en: 'Robb’s mother, seated beside Ryman at the wedding feast. She was killed in the hall.',
      it: 'La madre di Robb, seduta accanto a Ryman al banchetto di nozze. È stata uccisa nella sala.',
    },
  },
  rymRobbDead: {
    character: 'robb-stark',
    type: { en: 'Late king', it: 'Re defunto' },
    summary: {
      en: 'The king whose host Ryman met on the road. He was killed at the wedding feast.',
      it: 'Il re di cui Ryman era andato incontro all’esercito sulla strada. È stato ucciso alla festa nuziale.',
    },
  },
  rymWalderFeast: {
    character: 'walder-frey',
    type: { en: 'Grandfather', it: 'Nonno' },
    summary: {
      en: 'His grandfather, who watched the slaughter from his seat and mocked Robb.',
      it: 'Suo nonno, che dal suo seggio ha guardato il massacro e si è fatto beffe di Robb.',
    },
  },

  // Aegon Frey (books only), told at his gate, where he dies
  aegCatelyn: {
    character: 'catelyn-stark',
    type: { en: 'Woman who killed him', it: 'Donna che lo ha ucciso' },
    summary: {
      en: 'Robb’s mother. In the slaughter she seized him and held a dagger to his throat to bargain for her son, and when Robb died she cut it.',
      it: 'La madre di Robb. Durante il massacro lo ha afferrato e gli ha puntato un pugnale alla gola per trattare la vita del figlio, e quando Robb è morto lo ha sgozzato.',
    },
  },
  aegWalder: {
    character: 'walder-frey',
    type: { en: 'Grandfather', it: 'Nonno' },
    summary: {
      en: 'His grandfather, who would not trade Robb for him, and dismissed him as a grandson of no use.',
      it: 'Suo nonno, che non ha voluto scambiare Robb con lui, e lo ha liquidato come un nipote buono a nulla.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * King's Landing (#1651): the court under Tywin as Hand, the Tyrells and
 * the Dornishmen. Returning characters' stage-3 cards are in the
 * `kingsLanding3` blocks of `season-1.relationships.ts` and
 * `season-2.relationships.ts`.
 */
const kingsLanding = {
  // Olenna Tyrell, the show
  oleSansaShow: {
    character: 'sansa-stark',
    type: { en: 'Guest', it: 'Ospite' },
    summary: {
      en: 'The Stark girl Loras brings to the gardens. Olenna presses her for the truth about Joffrey until she blurts out that he is a monster.',
      it: 'La ragazza Stark che Loras accompagna nei giardini. Olenna insiste per sapere la verità su Joffrey, finché Sansa si lascia sfuggire che è un mostro.',
    },
  },
  oleMargaeryShow: {
    character: 'margaery-tyrell',
    type: { en: 'Granddaughter', it: 'Nipote' },
    summary: {
      en: 'Her granddaughter, who is to marry Joffrey. Olenna wants to know what kind of man she is getting.',
      it: 'Sua nipote, promessa sposa di Joffrey. Olenna vuole sapere che uomo si ritroverà accanto.',
    },
  },
  oleLorasShow: {
    character: 'loras-tyrell',
    type: { en: 'Grandson', it: 'Nipote' },
    summary: {
      en: 'Her grandson, who escorts Sansa to the gardens and leaves her with the women.',
      it: 'Suo nipote, che accompagna Sansa nei giardini e la lascia con le donne.',
    },
  },
  oleVarys: {
    character: 'varys',
    type: { en: 'Informant', it: 'Informatore' },
    summary: {
      en: 'The master of whisperers, who walks with her in the gardens and warns her that Littlefinger means to take Sansa. She sees through his courtesies and tells him the answer is obvious.',
      it: 'Il maestro dei sussurri, che passeggia con lei nei giardini e la avverte che Ditocorto vuole prendersi Sansa. Lei vede oltre le sue cortesie e gli dice che la soluzione è ovvia.',
    },
  },
  oleSansaMatch: {
    character: 'sansa-stark',
    type: { en: 'Bride she wants', it: 'Sposa che vuole' },
    summary: {
      en: 'The Stark girl who would carry the North to whoever marries her. After Varys’s warning, the Tyrells mean to wed her to Loras.',
      it: 'La ragazza Stark che porterebbe il Nord a chi la sposa. Dopo l’avvertimento di Varys, i Tyrell vogliono darla in moglie a Loras.',
    },
  },
  // "The Climb" (26): Olenna consents to Loras and Cersei (#2725).
  oleSansaMatch26: {
    character: 'sansa-stark',
    type: { en: 'Bride she wanted', it: 'Sposa che voleva' },
    summary: {
      en: 'The Stark girl who would carry the North to whoever marries her. After Varys’s warning, the Tyrells meant to wed her to Loras.',
      it: 'La ragazza Stark che porterebbe il Nord a chi la sposa. Dopo l’avvertimento di Varys, i Tyrell volevano darla in moglie a Loras.',
    },
  },
  oleCersei: {
    character: 'cersei-lannister',
    type: { en: 'Queen regent', it: 'Regina reggente' },
    summary: {
      en: 'The queen who walks the sept with her behind Joffrey and Margaery. Olenna mocks her own son’s soldiering to her face.',
      it: 'La regina che percorre con lei il tempio dietro Joffrey e Margaery. Davanti a lei, Olenna si fa beffe delle doti militari di suo figlio.',
    },
  },
  oleTywin: {
    character: 'tywin-lannister',
    type: { en: 'Hand of the King', it: 'Primo Cavaliere del re' },
    summary: {
      en: 'The Hand, who wants Loras to marry his daughter Cersei. Olenna refuses until he threatens to name Loras to the Kingsguard, then gives way.',
      it: 'Il Primo Cavaliere, che vuole Loras come marito per la figlia Cersei. Olenna rifiuta finché lui non minaccia di mettere Loras nella Guardia reale, poi cede.',
    },
  },
  oleTyrion: {
    character: 'tyrion-lannister',
    type: { en: 'Master of coin', it: 'Maestro del conio' },
    summary: {
      en: 'The master of coin, who comes to her worried about the cost of the royal wedding. She agrees to pay for half of it.',
      it: 'Il maestro del conio, che viene da lei preoccupato per il costo delle nozze reali. Lei accetta di pagarne metà.',
    },
  },
  oleCerseiBride: {
    character: 'cersei-lannister',
    type: { en: 'Bride forced on her', it: 'Sposa imposta' },
    summary: {
      en: 'Tywin’s daughter, whom Loras is now to marry. Olenna doubts she can still give the Tyrells heirs.',
      it: 'La figlia di Tywin, che ora Loras dovrà sposare. Olenna dubita che possa ancora dare eredi ai Tyrell.',
    },
  },
  oleLorasBetrothed: {
    character: 'loras-tyrell',
    type: { en: 'Grandson', it: 'Nipote' },
    summary: {
      en: 'Her grandson, whom she agrees to give to Cersei rather than lose him to the Kingsguard and Highgarden with him.',
      it: 'Suo nipote, che accetta di dare in sposo a Cersei pur di non perderlo per la Guardia reale, e con lui Alto Giardino.',
    },
  },
  // Olenna Tyrell, the books
  oleSansaBooks: {
    character: 'sansa-stark',
    type: { en: 'Guest', it: 'Ospite' },
    summary: {
      en: 'The Stark girl Margaery invites to supper. Olenna has the fool sing loudly so no one overhears, gets her to whisper that Joffrey is a monster, and offers her a visit to Highgarden and her grandson Willas.',
      it: 'La ragazza Stark che Margaery invita a cena. Olenna fa cantare il buffone a squarciagola perché nessuno senta, la convince a sussurrare che Joffrey è un mostro e le propone di venire ad Alto Giardino e di sposare suo nipote Willas.',
    },
  },
  oleMargaeryBooks: {
    character: 'margaery-tyrell',
    type: { en: 'Granddaughter', it: 'Nipote' },
    summary: {
      en: 'Her granddaughter, the king’s bride to be, who joins her in urging Sansa to tell the truth.',
      it: 'Sua nipote, la futura sposa del re, che con lei spinge Sansa a dire la verità.',
    },
  },
  oleMace: {
    character: 'mace-tyrell',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'Her son, the lord of Highgarden. She calls him an oaf for the Lannister alliance, and says he will see his daughter married to the king whatever Joffrey is.',
      it: 'Suo figlio, il signore di Alto Giardino. Lo chiama sciocco per l’alleanza con i Lannister, e dice che farà sposare la figlia al re, qualunque cosa sia Joffrey.',
    },
  },
  oleJoffrey: {
    character: 'joffrey-baratheon',
    type: { en: 'Granddaughter’s groom', it: 'Sposo della nipote' },
    summary: {
      en: 'The king Margaery is to marry. Olenna wants to know the truth about him before the wedding.',
      it: 'Il re che Margaery deve sposare. Olenna vuole sapere la verità su di lui prima delle nozze.',
    },
  },
  oleLorasBooks: {
    character: 'loras-tyrell',
    type: { en: 'Grandson', it: 'Nipote' },
    summary: {
      en: 'Her grandson, the knight of the Kingsguard who brings Sansa to the supper.',
      it: 'Suo nipote, il cavaliere della Guardia reale che accompagna Sansa alla cena.',
    },
  },

  // Megga, Alla and Elinor Tyrell (books only)
  cousinMargaery: {
    character: 'margaery-tyrell',
    type: { en: 'Cousin', it: 'Cugina' },
    summary: {
      en: 'The cousin she attends in King’s Landing, the king’s bride to be.',
      it: 'La cugina di cui è dama di compagnia ad Approdo del Re, la futura sposa del re.',
    },
  },
  // Older stale cards (#2720): the books’ card from cousinMargaery, once
  // Joffrey is dead.
  cousinMargaery204: {
    character: 'margaery-tyrell',
    type: { en: 'Cousin', it: 'Cugina' },
    summary: {
      en: 'The cousin she attends in King’s Landing, then Joffrey’s bride to be.',
      it: 'La cugina di cui è dama di compagnia ad Approdo del Re, allora futura sposa di Joffrey.',
    },
  },
  cousinSansaMet: {
    character: 'sansa-stark',
    type: { en: 'New friend', it: 'Nuova amica' },
    summary: {
      en: 'The Stark girl Margaery invites to supper with Lady Olenna. She is introduced to all the cousins.',
      it: 'La ragazza Stark che Margaery invita a cena con lady Olenna. Le vengono presentate tutte le cugine.',
    },
  },
  cousinSansaSnubbed: {
    character: 'sansa-stark',
    type: { en: 'Bride they ignore', it: 'Sposa ignorata' },
    summary: {
      en: 'The Stark girl the Tyrells had hoped to wed to Willas. At her wedding feast with Tyrion the cousins ignore her.',
      it: 'La ragazza Stark che i Tyrell speravano di dare in moglie a Willas. Al banchetto delle sue nozze con Tyrion le cugine la ignorano.',
    },
  },
  megElinor: {
    character: 'elinor-tyrell',
    type: { en: 'Elder cousin', it: 'Cugina più grande' },
    summary: {
      en: 'The eldest of the cousins, already a woman, who rules Megga and Alla by right of it.',
      it: 'La più grande delle cugine, già donna, che per questo comanda su Megga e Alla.',
    },
  },
  megTommen: {
    character: 'tommen-baratheon',
    type: { en: 'Dance partner', it: 'Compagno di ballo' },
    summary: {
      en: 'The young prince Megga dances with at Sansa’s wedding feast.',
      it: 'Il giovane principe con cui Megga balla al banchetto di nozze di Sansa.',
    },
  },
  eliMegga: {
    character: 'megga-tyrell',
    type: { en: 'Younger cousin', it: 'Cugina più giovane' },
    summary: {
      en: 'A loud, round younger cousin, not yet flowered, who follows Elinor’s lead.',
      it: 'Una cugina più giovane, rotonda e chiassosa, non ancora fiorita, che segue Elinor.',
    },
  },
  eliAlla: {
    character: 'alla-tyrell',
    type: { en: 'Younger cousin', it: 'Cugina più giovane' },
    summary: {
      en: 'A shy younger cousin who sings well, not yet flowered, who follows Elinor’s lead.',
      it: 'Una cugina più giovane, timida e brava a cantare, non ancora fiorita, che segue Elinor.',
    },
  },

  // Oberyn Martell, the books
  obeTyrion: {
    character: 'tyrion-lannister',
    type: { en: 'Envoy who greets him', it: 'Inviato che lo accoglie' },
    summary: {
      en: 'The dwarf sent to meet the Dornishmen on the road. Oberyn recalls seeing him as a baby with Elia, then asks when justice will be done.',
      it: 'Il nano mandato incontro ai dorniani lungo la strada. Oberyn ricorda di averlo visto in fasce insieme a Elia, poi gli chiede quando sarà fatta giustizia.',
    },
  },
  obeTywin: {
    character: 'tywin-lannister',
    type: { en: 'Lord he blames', it: 'Lord che accusa' },
    summary: {
      en: 'Tyrion’s father, who once received him and Elia coldly in his mourning. Oberyn wants him told that the Mountain will name who gave his orders.',
      it: 'Il padre di Tyrion, che un tempo ricevette lui ed Elia con freddezza, in pieno lutto. Oberyn vuole che gli si riferisca che la Montagna dirà da chi ha avuto gli ordini.',
    },
  },
  obeGregor: {
    character: 'gregor-clegane',
    type: { en: 'Man he wants dead', it: 'Uomo che vuole morto' },
    summary: {
      en: 'The knight Oberyn holds guilty for Elia’s death. He means to kill him, and not to stop there.',
      it: 'Il cavaliere che Oberyn ritiene colpevole della morte di Elia. Intende ucciderlo, e non fermarsi a lui.',
    },
  },
  obeEllaria: {
    character: 'ellaria-sand',
    type: { en: 'Paramour', it: 'Amante' },
    summary: {
      en: 'The woman who rides with him to King’s Landing. Oberyn hints to Tyrion at what she is curious about.',
      it: 'La donna che viaggia con lui verso Approdo del Re. Oberyn lascia intendere a Tyrion che cosa la incuriosisce.',
    },
  },
  // Ellaria Sand, the books
  ellOberyn: {
    character: 'oberyn-martell',
    type: { en: 'Paramour', it: 'Amante' },
    summary: {
      en: 'The prince of Dorne she rides with to King’s Landing, at the head of the Dornishmen.',
      it: 'Il principe di Dorne con cui viaggia verso Approdo del Re, alla testa dei dorniani.',
    },
  },
  ellTyrion: {
    character: 'tyrion-lannister',
    type: { en: 'Envoy who greets them', it: 'Inviato che li accoglie' },
    summary: {
      en: 'The Lannister sent to meet the Dornishmen on the road. He worries about where a baseborn paramour can sit at the royal wedding.',
      it: 'Il Lannister mandato incontro ai dorniani lungo la strada. Si chiede dove potrà sedere un’amante di nascita bassa alle nozze reali.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Dragonstone (#1657): the cards of the group's new characters, all three
 * the books' alone. Each opens at Davos IV (chapter 180), and its cards
 * hold what Davos II and III (154, 169) told of them before their names
 * were said.
 */
const dragonstone = {
  // Axell Florent (books only)
  axeDavos: {
    character: 'davos-seaworth',
    type: { en: 'Prisoner', it: 'Prigioniero' },
    summary: {
      en: 'The knight he arrested on his return to Dragonstone for plotting to kill Melisandre. He brings Davos before the king, and threatens to have him killed if Davos does not help make him Hand.',
      it: 'Il cavaliere che ha arrestato al suo ritorno a Roccia del Drago perché tramava di uccidere Melisandre. Lo porta davanti al re, e minaccia di farlo uccidere se Davos non lo aiuta a diventare Primo Cavaliere.',
    },
  },
  axeStannis: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king he serves. Stannis has him explain to Davos his plan to attack the island of a lord who bent the knee to Joffrey, and sends him out when Davos calls it a folly.',
      it: 'Il re che serve. Stannis gli fa spiegare a Davos il suo piano per attaccare l’isola di un lord che si è piegato a Joffrey, e lo manda via quando Davos lo definisce una follia.',
    },
  },
  axeAlester: {
    character: 'alester-florent',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'His brother, whom he threw into Davos’s cell. When he takes Davos up to the king, he takes the torch too, and leaves Alester in the dark.',
      it: 'Suo fratello, che ha gettato nella cella di Davos. Quando porta Davos dal re si prende anche la torcia, e lascia Alester al buio.',
    },
  },
  // Alester Florent (books only)
  aleAxell: {
    character: 'axell-florent',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'His brother, who threw him into a cell beneath Dragonstone and leaves him there in the dark.',
      it: 'Suo fratello, che lo ha gettato in una cella sotto Roccia del Drago e ve lo lascia al buio.',
    },
  },
  aleDavos: {
    character: 'davos-seaworth',
    type: { en: 'Cellmate', it: 'Compagno di cella' },
    summary: {
      en: 'The knight he shares a cell with. Alester tells him of his letter to Tywin, and Davos answers that Stannis would rather die a king than bend the knee.',
      it: 'Il cavaliere con cui divide la cella. Alester gli racconta della sua lettera a Tywin, e Davos risponde che Stannis preferirebbe morire da re piuttosto che piegare il ginocchio.',
    },
  },
  aleStannis: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king who made him Hand after the Blackwater. Alester wrote to Tywin Lannister offering peace in his name, and Stannis proclaims that he will die for treason.',
      it: 'Il re che lo ha nominato Primo Cavaliere dopo le Acque Nere. Alester ha scritto a Tywin Lannister offrendo la pace a suo nome, e Stannis proclama che morirà per tradimento.',
    },
  },
  aleShireen: {
    character: 'shireen-baratheon',
    type: { en: 'The king’s daughter', it: 'Figlia del re' },
    summary: {
      en: 'The princess whose hand he offered to Tommen in his letter to Tywin.',
      it: 'La principessa di cui ha offerto la mano a Tommen nella lettera a Tywin.',
    },
  },
  aleMelisandre: {
    character: 'melisandre',
    type: { en: 'Priestess', it: 'Sacerdotessa' },
    summary: {
      en: 'The red priestess whose talk of a stone dragon he calls madness. No good, he says, has ever come of dreams of dragons.',
      it: 'La sacerdotessa rossa i cui discorsi su un drago di pietra lui chiama follia. Dice che dai sogni di draghi non è mai venuto niente di buono.',
    },
  },
  // Edric Storm (books only)
  edrShireen: {
    character: 'shireen-baratheon',
    type: { en: 'Playmate', it: 'Compagna di giochi' },
    summary: {
      en: 'The king’s daughter, with whom he plays monsters and maidens in the castle garden, her fool joining in.',
      it: 'La figlia del re, con cui gioca a mostri e fanciulle nel giardino del castello, insieme al giullare di lei.',
    },
  },
  edrRobert: {
    character: 'robert-baratheon',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'His father, the late king, whom he reveres.',
      it: 'Suo padre, il defunto re, che venera.',
    },
  },
  edrDavos: {
    character: 'davos-seaworth',
    type: { en: 'Knight he meets', it: 'Cavaliere che incontra' },
    summary: {
      en: 'The knight who finds him playing in the garden. Edric tells him his uncle Stannis should never have cut off his fingers.',
      it: 'Il cavaliere che lo trova a giocare in giardino. Edric gli dice che suo zio Stannis non avrebbe mai dovuto tagliargli le dita.',
    },
  },
  edrStannis: {
    character: 'stannis-baratheon',
    type: { en: 'Uncle', it: 'Zio' },
    summary: {
      en: 'His uncle the king. Melisandre asks Stannis to burn Edric, and he refuses, but throws three leeches full of the boy’s blood into the brazier.',
      it: 'Suo zio, il re. Melisandre chiede a Stannis di bruciare Edric e lui rifiuta, ma getta nel braciere tre sanguisughe piene del sangue del ragazzo.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Bran's road and Theon (#1658): the cards of the group's new character,
 * Myranda, whom the show alone has. "The Bear and the Maiden Fair" (episode
 * 27); Reek I of A Dance with Dragons (chapter 284), the chapter the scene
 * adapts, only orders the entry.
 */
const bran = {
  // Myranda (show only)
  myrTheon27: {
    character: 'theon-greyjoy',
    type: { en: 'Captive', it: 'Prigioniero' },
    summary: {
      en: 'The captive she and Violet untie from his cross and seduce, until his tormentor comes in and has him held down to be gelded.',
      it: 'Il prigioniero che lei e Violet slegano dalla croce e seducono, finché non entra il suo aguzzino, che lo fa tenere fermo per evirarlo.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * The Wall and beyond (#1656): the cards of the group's new characters. The
 * show: "Valar Dohaeris" (episode 21) to "The Rains of Castamere" (29). The
 * books: the prologue (chapter 144), Jon I to V (151, 159, 170, 174 and
 * 185), Samwell I (162) and II (177). Returning characters' stage-3 cards
 * are in the `wall3` blocks of `season-1.relationships.ts` and
 * `season-2.relationships.ts`.
 */
const wall = {
  // Mance Rayder, the show
  manJon21: {
    character: 'jon-snow',
    type: { en: 'Deserter he questions', it: 'Disertore che interroga' },
    summary: {
      en: 'The bastard of Winterfell who killed Qhorin Halfhand. Jon kneels to the wrong man, then tells Mance he left the Watch to fight for the living. Mance takes him in.',
      it: 'Il bastardo di Grande Inverno che ha ucciso Qhorin il Monco. Jon si inginocchia davanti all’uomo sbagliato, poi gli dice di aver lasciato i Guardiani della notte per combattere dalla parte dei vivi. Mance lo accoglie tra i suoi.',
    },
  },
  manYgritte21: {
    character: 'ygritte',
    type: { en: 'Wildling of his host', it: 'Bruta del suo esercito' },
    summary: {
      en: 'The wildling girl who leads Jon into his camp.',
      it: 'La ragazza dei bruti che conduce Jon nel suo accampamento.',
    },
  },
  manQhorin21: {
    character: 'qhorin-halfhand',
    type: { en: 'Old enemy', it: 'Vecchio nemico' },
    summary: {
      en: 'The ranger who killed many of his people. Qhorin was his brother in the Watch once, and Mance is glad he is dead.',
      it: 'Il ranger che ha ucciso molti dei suoi. Un tempo Qhorin era suo confratello nei Guardiani della notte, e Mance è contento che sia morto.',
    },
  },
  manTormund23: {
    character: 'tormund',
    type: { en: 'War leader', it: 'Condottiero' },
    summary: {
      en: 'His lieutenant, whom he sends with twenty men to climb the Wall and strike Castle Black from behind when Mance lights his signal fire.',
      it: 'Il suo luogotenente, che manda con venti uomini a scalare la Barriera e ad attaccare Castello Nero alle spalle quando Mance accenderà il suo fuoco di segnalazione.',
    },
  },
  manJon23: {
    character: 'jon-snow',
    type: { en: 'Recruit on trial', it: 'Recluta alla prova' },
    summary: {
      en: 'The deserter who sees the Fist with him. Mance sends Jon to climb the Wall with Tormund, who is to throw him off it if he proves false.',
      it: 'Il disertore che vede il Pugno insieme a lui. Mance lo manda a scalare la Barriera con Tormund, che dovrà buttarlo giù se si rivelerà falso.',
    },
  },
  // Mance Rayder, the books
  manJonBook: {
    character: 'jon-snow',
    type: { en: 'Deserter he questions', it: 'Disertore che interroga' },
    summary: {
      en: 'Ned Stark’s bastard, brought to his tent as the man who killed Qhorin Halfhand. Mance has seen him twice at Winterfell, the second time as a singer at King Robert’s feast, and asks him why he left the Watch.',
      it: 'Il bastardo di Ned Stark, portato nella sua tenda come l’uomo che ha ucciso Qhorin il Monco. Mance lo ha già visto due volte a Grande Inverno, la seconda travestito da cantore al banchetto di re Robert, e gli chiede perché ha lasciato i Guardiani della notte.',
    },
  },
  manDalla: {
    character: 'dalla',
    type: { en: 'Wife', it: 'Moglie' },
    summary: {
      en: 'His wife, who is carrying his child. Mance introduces her to Jon in his tent.',
      it: 'Sua moglie, che aspetta un figlio da lui. Mance la presenta a Jon nella sua tenda.',
    },
  },
  manVal: {
    character: 'val',
    type: { en: 'Wife’s sister', it: 'Sorella della moglie' },
    summary: {
      en: 'Dalla’s sister, in the tent when Jon is brought in.',
      it: 'La sorella di Dalla, nella tenda quando vi viene portato Jon.',
    },
  },
  manTormundBook: {
    character: 'tormund',
    type: { en: 'War leader', it: 'Condottiero' },
    summary: {
      en: 'One of his chiefs, whom Mance introduces to Jon in the tent.',
      it: 'Uno dei suoi capi, che Mance presenta a Jon nella tenda.',
    },
  },
  manStyr: {
    character: 'styr',
    type: { en: 'Chief', it: 'Capo' },
    summary: {
      en: 'The Magnar of Thenn, whom Jon takes for the king when he walks into the tent.',
      it: 'Il Magnar di Thenn, che Jon scambia per il re quando entra nella tenda.',
    },
  },
  manJonFist: {
    character: 'jon-snow',
    type: { en: 'Deserter he questions', it: 'Disertore che interroga' },
    summary: {
      en: 'The deserter he questions again at the Fist of the First Men. Jon tells him the truth: three hundred men under the Lord Commander. Ygritte claims him as her lover, and Mance sends him to climb the Wall with the Magnar.',
      it: 'Il disertore che interroga di nuovo al Pugno dei Primi Uomini. Jon gli dice la verità: trecento uomini agli ordini del lord comandante. Ygritte lo reclama come suo amante, e Mance lo manda a scalare la Barriera con il Magnar.',
    },
  },
  manYgritteBook: {
    character: 'ygritte',
    type: { en: 'Spearwife', it: 'Lancera' },
    summary: {
      en: 'The spearwife who says Jon is her lover when Mance doubts him. Mance sends her to climb the Wall with Jon.',
      it: 'La lancera che dice che Jon è il suo amante quando Mance dubita di lui. Mance la manda a scalare la Barriera insieme a Jon.',
    },
  },
  manStyrFist: {
    character: 'styr',
    type: { en: 'Chief', it: 'Capo' },
    summary: {
      en: 'The Magnar of Thenn, who still distrusts Jon. Mance sends him to climb the Wall, and to make use of what Jon knows of the Watch.',
      it: 'Il Magnar di Thenn, che continua a non fidarsi di Jon. Mance lo manda a scalare la Barriera, servendosi di quello che Jon sa dei Guardiani della notte.',
    },
  },

  // Tormund, the show
  torMance: {
    character: 'mance-rayder',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The King-Beyond-the-Wall, who sends him with twenty men to climb the Wall and attack Castle Black from behind.',
      it: 'Il Re oltre la Barriera, che lo manda con venti uomini a scalare la Barriera e ad attaccare Castello Nero alle spalle.',
    },
  },
  torJon23: {
    character: 'jon-snow',
    type: { en: 'Crow on trial', it: 'Corvo alla prova' },
    summary: {
      en: 'The deserter Mance sends with him. If Jon proves false, Tormund is to throw him off the Wall.',
      it: 'Il disertore che Mance gli affida. Se Jon si rivelerà falso, Tormund dovrà buttarlo giù dalla Barriera.',
    },
  },
  torJon26: {
    character: 'jon-snow',
    type: { en: 'Crow on trial', it: 'Corvo alla prova' },
    summary: {
      en: 'The deserter in his band. When Jon puts a thousand men at Castle Black, Tormund threatens to gut him if he is lying. Jon reaches the top of the Wall with them.',
      it: 'Il disertore della sua banda. Quando Jon dice che a Castello Nero ci sono mille uomini, Tormund minaccia di sventrarlo se sta mentendo. Jon arriva in cima alla Barriera con loro.',
    },
  },
  torOrell26: {
    character: 'orell',
    type: { en: 'Warg of his band', it: 'Warg della sua banda' },
    summary: {
      en: 'The warg who climbs on his rope. When the ice gives way under Jon and Ygritte, Orell starts to cut the rope, because their weight is dragging Tormund down.',
      it: 'Il warg che sale sulla sua stessa corda. Quando il ghiaccio cede sotto Jon e Ygritte, Orell comincia a tagliare la corda, perché il loro peso trascina giù Tormund.',
    },
  },
  torYgritte26: {
    character: 'ygritte',
    type: { en: 'Raider of his band', it: 'Razziatrice della sua banda' },
    summary: {
      en: 'A raider of his band, who climbs the Wall with Jon.',
      it: 'Una razziatrice della sua banda, che scala la Barriera con Jon.',
    },
  },
  torJon29: {
    character: 'jon-snow',
    type: { en: 'Traitor', it: 'Traditore' },
    summary: {
      en: 'The crow who would not kill the old horse breeder. Tormund ordered his men to kill Jon, but Jon fought his way out, killed Orell and rode off.',
      it: 'Il corvo che non ha voluto uccidere il vecchio allevatore di cavalli. Tormund ha ordinato ai suoi di ucciderlo, ma Jon si è aperto la strada, ha ucciso Orell ed è fuggito a cavallo.',
    },
  },
  torYgritte29: {
    character: 'ygritte',
    type: { en: 'Raider of his band', it: 'Razziatrice della sua banda' },
    summary: {
      en: 'A raider of his band. Tormund held her back when she tried to help Jon.',
      it: 'Una razziatrice della sua banda. Tormund l’ha trattenuta quando ha cercato di aiutare Jon.',
    },
  },
  torOrell29: {
    character: 'orell',
    type: { en: 'Warg of his band', it: 'Warg della sua banda' },
    summary: {
      en: 'The warg of his band, who told him to make Jon kill the old man. Jon killed him.',
      it: 'Il warg della sua banda, che gli aveva detto di far uccidere il vecchio a Jon. Jon lo ha ucciso.',
    },
  },
  // Tormund, the books
  torManceBook: {
    character: 'mance-rayder',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The King-Beyond-the-Wall, in whose tent he sits when Jon is brought in.',
      it: 'Il Re oltre la Barriera, nella cui tenda si trova quando vi viene portato Jon.',
    },
  },
  torJonBook: {
    character: 'jon-snow',
    type: { en: 'Crow', it: 'Corvo' },
    summary: {
      en: 'The crow who killed Qhorin Halfhand, brought to Mance’s tent while Tormund is there.',
      it: 'Il corvo che ha ucciso Qhorin il Monco, portato nella tenda di Mance mentre Tormund è lì.',
    },
  },
  torJonMarch: {
    character: 'jon-snow',
    type: { en: 'Crow', it: 'Corvo' },
    summary: {
      en: 'The crow who rides with his war band down the Milkwater. Tormund tells him tall tales about himself.',
      it: 'Il corvo che viaggia con la sua banda lungo il Fiumelatte. Tormund gli racconta storie esagerate su sé stesso.',
    },
  },
  torYgritteMarch: {
    character: 'ygritte',
    type: { en: 'Spearwife of his band', it: 'Lancera della sua banda' },
    summary: {
      en: 'A spearwife who joins his band with Jon, and weeps when his men sing of the last of the giants.',
      it: 'Una lancera che si unisce alla sua banda con Jon, e piange quando i suoi uomini cantano dell’ultimo dei giganti.',
    },
  },

  // Orell, the show
  orMance: {
    character: 'mance-rayder',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The King-Beyond-the-Wall, who shows him to Jon as a warg. Orell tells Mance that his eagle has seen the Fist of the First Men, and many dead crows.',
      it: 'Il Re oltre la Barriera, che lo mostra a Jon come warg. Orell gli dice che la sua aquila ha visto il Pugno dei Primi Uomini, e molti corvi morti.',
    },
  },
  orJon22: {
    character: 'jon-snow',
    type: { en: 'Crow', it: 'Corvo' },
    summary: {
      en: 'The deserter Mance brings to watch him at work. Jon does not know what a warg is.',
      it: 'Il disertore che Mance porta a guardarlo all’opera. Jon non sa cosa sia un warg.',
    },
  },
  orJon25: {
    character: 'jon-snow',
    type: { en: 'Crow', it: 'Corvo' },
    summary: {
      en: 'The crow he questions on the Watch’s patrols and castles. Under his threats Jon says only three castles are manned, and puts a thousand men at Castle Black.',
      it: 'Il corvo che interroga sulle pattuglie e sui castelli dei Guardiani della notte. Sotto le sue minacce Jon dice che i castelli presidiati sono solo tre, e che a Castello Nero ci sono mille uomini.',
    },
  },
  orTormund: {
    character: 'tormund',
    type: { en: 'Leader of the band', it: 'Capo della banda' },
    summary: {
      en: 'The leader of the band sent to climb the Wall. Tormund warns Jon what will happen to him if he lies.',
      it: 'Il capo della banda mandata a scalare la Barriera. Tormund avverte Jon di cosa gli succederà se mente.',
    },
  },
  orJon27: {
    character: 'jon-snow',
    type: { en: 'Rival', it: 'Rivale' },
    summary: {
      en: 'The crow whose rope he cut on the climb. Jon confronts him on the march, and Orell tells him he will never keep Ygritte.',
      it: 'Il corvo di cui ha tagliato la corda durante la scalata. Jon lo affronta durante la marcia, e Orell gli dice che non riuscirà mai a tenersi Ygritte.',
    },
  },
  orYgritte27: {
    character: 'ygritte',
    type: { en: 'Woman he wants', it: 'Donna che desidera' },
    summary: {
      en: 'A raider of the band. Orell tells her he would be a better man for her than Jon.',
      it: 'Una razziatrice della banda. Orell le dice che sarebbe per lei un uomo migliore di Jon.',
    },
  },
  orJon29: {
    character: 'jon-snow',
    type: { en: 'Killer', it: 'Assassino' },
    summary: {
      en: 'The crow who would not kill the old horse breeder. They fought, and Jon killed him. With his last strength Orell sent his eagle at Jon’s face.',
      it: 'Il corvo che non ha voluto uccidere il vecchio allevatore di cavalli. Hanno combattuto, e Jon lo ha ucciso. Con le ultime forze Orell ha scagliato la sua aquila contro il viso di Jon.',
    },
  },
  orTormund29: {
    character: 'tormund',
    type: { en: 'Leader of the band', it: 'Capo della banda' },
    summary: {
      en: 'The leader of the band. Orell told him to have Jon kill the old man, to prove himself.',
      it: 'Il capo della banda. Orell gli aveva detto di far uccidere il vecchio a Jon, perché desse prova di sé.',
    },
  },
  orYgritte29: {
    character: 'ygritte',
    type: { en: 'Woman he wanted', it: 'Donna che desiderava' },
    summary: {
      en: 'The raider who chose Jon over him. She killed the old man with an arrow when Jon would not.',
      it: 'La razziatrice che gli aveva preferito Jon. Ha ucciso il vecchio con una freccia quando Jon si è rifiutato.',
    },
  },
  orMance29: {
    character: 'mance-rayder',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The King-Beyond-the-Wall, for whom he scouted with his eagle.',
      it: 'Il Re oltre la Barriera, per cui faceva da esploratore con la sua aquila.',
    },
  },
  // Older stale cards (#2716): Mance dies in "The Wars to Come" (41).
  orMance41: {
    character: 'mance-rayder',
    type: { en: 'Late king', it: 'Re defunto' },
    summary: {
      en: 'Mance Rayder, then King-Beyond-the-Wall, for whom he scouted with his eagle.',
      it: 'Mance Rayder, allora Re oltre la Barriera, per cui Orell faceva da esploratore con la sua aquila.',
    },
  },
  // Orell, the books: he opens dead, the watcher Jon killed in A Clash of
  // Kings.
  orJonBook: {
    character: 'jon-snow',
    type: { en: 'Killer', it: 'Assassino' },
    summary: {
      en: 'The ranger who cut him down by the fire at his post in the Skirling Pass. Ygritte later told Jon that the eagle was Orell.',
      it: 'Il ranger che lo ha abbattuto accanto al fuoco, al suo posto di guardia nel Passo Skirling. Ygritte ha poi detto a Jon che l’aquila era Orell.',
    },
  },
  orYgritteBook: {
    character: 'ygritte',
    type: { en: 'Fellow lookout', it: 'Compagna di guardia' },
    summary: {
      en: 'The spearwife who kept watch with him in the pass. She was taken alive when he was killed.',
      it: 'La lancera che faceva la guardia con lui nel passo. È stata presa viva quando lui è stato ucciso.',
    },
  },

  // Styr (books only)
  styMance: {
    character: 'mance-rayder',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The King-Beyond-the-Wall. When Jon is brought into the tent, he takes Styr for the king.',
      it: 'Il Re oltre la Barriera. Quando Jon viene portato nella tenda, scambia Styr per il re.',
    },
  },
  styJon: {
    character: 'jon-snow',
    type: { en: 'Crow', it: 'Corvo' },
    summary: {
      en: 'The deserter who takes him for Mance when he walks into the tent.',
      it: 'Il disertore che, entrando nella tenda, lo scambia per Mance.',
    },
  },
  styManceFist: {
    character: 'mance-rayder',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The King-Beyond-the-Wall, who sends him and Jarl to climb the Wall, with Jon to tell them what he knows of the Watch.',
      it: 'Il Re oltre la Barriera, che manda lui e Jarl a scalare la Barriera, con Jon a dire loro quello che sa dei Guardiani della notte.',
    },
  },
  styManceFistB282: {
    character: 'mance-rayder',
    type: { en: 'Late king', it: 'Re defunto' },
    summary: {
      en: 'Mance Rayder, then King-Beyond-the-Wall, who sent him and Jarl to climb the Wall, with Jon to tell them what he knew of the Watch.',
      it: 'Mance Rayder, allora Re oltre la Barriera, che ha mandato Styr e Jarl a scalare la Barriera, con Jon a dire loro quello che sapeva dei Guardiani della notte.',
    },
  },
  styManceFistB282B303: {
    character: 'mance-rayder',
    type: { en: 'Former King-Beyond-the-Wall', it: 'Ex Re oltre la Barriera' },
    summary: {
      en: 'Mance Rayder, then King-Beyond-the-Wall, who sent him and Jarl to climb the Wall, with Jon to tell them what he knew of the Watch.',
      it: 'Mance Rayder, allora Re oltre la Barriera, che ha mandato Styr e Jarl a scalare la Barriera, con Jon a dire loro quello che sapeva dei Guardiani della notte.',
    },
  },
  styJonFist: {
    character: 'jon-snow',
    type: { en: 'Crow he distrusts', it: 'Corvo di cui diffida' },
    summary: {
      en: 'The crow he does not trust. Ygritte saves Jon by claiming him as her lover, and Mance sends Jon with Styr to climb the Wall.',
      it: 'Il corvo di cui non si fida. Ygritte salva Jon dicendo che è il suo amante, e Mance lo manda con Styr a scalare la Barriera.',
    },
  },
  styJarl: {
    character: 'jarl',
    type: { en: 'Fellow leader', it: 'Altro capo' },
    summary: {
      en: 'The young raider who is to lead the climb with him.',
      it: 'Il giovane razziatore che guiderà la scalata con lui.',
    },
  },
  styYgritte: {
    character: 'ygritte',
    type: { en: 'Raider of the party', it: 'Razziatrice del gruppo' },
    summary: {
      en: 'The spearwife who claims Jon as her lover, and goes to climb the Wall with them.',
      it: 'La lancera che dice che Jon è il suo amante, e va a scalare la Barriera con loro.',
    },
  },
  styJonClimb: {
    character: 'jon-snow',
    type: { en: 'Crow he distrusts', it: 'Corvo di cui diffida' },
    summary: {
      en: 'The crow he and Jarl press for the Watch’s patrols, to choose where to climb.',
      it: 'Il corvo a cui lui e Jarl strappano notizie sulle pattuglie dei Guardiani della notte, per scegliere dove scalare.',
    },
  },
  styJarlDead: {
    character: 'jarl',
    type: { en: 'Fellow leader', it: 'Altro capo' },
    summary: {
      en: 'The raider who led the climb with him. Jarl fell to his death from the Wall.',
      it: 'Il razziatore che guidava la scalata con lui. Jarl è precipitato dalla Barriera ed è morto.',
    },
  },
  styJonFled: {
    character: 'jon-snow',
    type: { en: 'Deserter', it: 'Disertore' },
    summary: {
      en: 'The crow he ordered to kill an old man at a village by a lake. Jon balked, and fled on the old man’s horse when a direwolf fell on the Thenns.',
      it: 'Il corvo a cui ha ordinato di uccidere un vecchio in un villaggio sul lago. Jon ha esitato, ed è fuggito sul cavallo del vecchio quando un meta-lupo si è avventato sui Thenn.',
    },
  },
  styYgritteOld: {
    character: 'ygritte',
    type: { en: 'Raider of the party', it: 'Razziatrice del gruppo' },
    summary: {
      en: 'The spearwife who slit the old man’s throat when Jon would not.',
      it: 'La lancera che ha tagliato la gola al vecchio quando Jon si è rifiutato.',
    },
  },

  // Dalla (books only)
  dalMance: {
    character: 'mance-rayder',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'Her husband, the King-Beyond-the-Wall, whose child she is carrying.',
      it: 'Suo marito, il Re oltre la Barriera, di cui aspetta un figlio.',
    },
  },
  dalVal: {
    character: 'val',
    type: { en: 'Sister', it: 'Sorella' },
    summary: {
      en: 'Her sister, with her in Mance’s tent.',
      it: 'Sua sorella, con lei nella tenda di Mance.',
    },
  },

  // Val (books only)
  valDalla: {
    character: 'dalla',
    type: { en: 'Sister', it: 'Sorella' },
    summary: {
      en: 'Her sister, Mance’s wife, who is with child.',
      it: 'Sua sorella, la moglie di Mance, che aspetta un figlio.',
    },
  },
  valJarl: {
    character: 'jarl',
    type: { en: 'Lover', it: 'Amante' },
    summary: {
      en: 'Her lover, a young raider. Mance introduces him so to Jon.',
      it: 'Il suo amante, un giovane razziatore. Mance lo presenta così a Jon.',
    },
  },
  valMance: {
    character: 'mance-rayder',
    type: { en: 'Sister’s husband', it: 'Cognato' },
    summary: {
      en: 'Her sister’s husband, the King-Beyond-the-Wall.',
      it: 'Il marito di sua sorella, il Re oltre la Barriera.',
    },
  },
  valJarlDead: {
    character: 'jarl',
    type: { en: 'Lover', it: 'Amante' },
    summary: {
      en: 'Her lover, a young raider, who fell to his death climbing the Wall.',
      it: 'Il suo amante, un giovane razziatore, morto precipitando durante la scalata della Barriera.',
    },
  },

  // Jarl (books only)
  jarVal: {
    character: 'val',
    type: { en: 'Lover', it: 'Amante' },
    summary: {
      en: 'His lover, Dalla’s sister.',
      it: 'La sua amante, la sorella di Dalla.',
    },
  },
  jarMance: {
    character: 'mance-rayder',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The King-Beyond-the-Wall, who introduces him to Jon as Val’s lover.',
      it: 'Il Re oltre la Barriera, che lo presenta a Jon come l’amante di Val.',
    },
  },
  jarStyr: {
    character: 'styr',
    type: { en: 'Fellow leader', it: 'Altro capo' },
    summary: {
      en: 'The Magnar of Thenn, with whom Mance sends him to climb the Wall.',
      it: 'Il Magnar di Thenn, con cui Mance lo manda a scalare la Barriera.',
    },
  },
  jarJon: {
    character: 'jon-snow',
    type: { en: 'Crow', it: 'Corvo' },
    summary: {
      en: 'The deserter Mance sends with them, for what he knows of the Watch.',
      it: 'Il disertore che Mance manda con loro, per quello che sa dei Guardiani della notte.',
    },
  },
  jarStyrDead: {
    character: 'styr',
    type: { en: 'Fellow leader', it: 'Altro capo' },
    summary: {
      en: 'The Magnar of Thenn, with whom he led the climb. Their men raced each other up the Wall.',
      it: 'Il Magnar di Thenn, con cui guidava la scalata. I loro uomini hanno fatto a gara per arrivare in cima alla Barriera.',
    },
  },
  jarJonDead: {
    character: 'jon-snow',
    type: { en: 'Crow', it: 'Corvo' },
    summary: {
      en: 'The deserter he and the Magnar pressed for the Watch’s patrols, to choose where to climb.',
      it: 'Il disertore a cui lui e il Magnar avevano strappato notizie sulle pattuglie dei Guardiani della notte, per scegliere dove scalare.',
    },
  },
  jarValDead: {
    character: 'val',
    type: { en: 'Lover', it: 'Amante' },
    summary: {
      en: 'His lover, Dalla’s sister. He fell to his death from the Wall.',
      it: 'La sua amante, la sorella di Dalla. Lui è precipitato dalla Barriera ed è morto.',
    },
  },
  jarManceDead: {
    character: 'mance-rayder',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The King-Beyond-the-Wall, who sent him to climb it.',
      it: 'Il Re oltre la Barriera, che lo aveva mandato a scalarla.',
    },
  },
  jarManceDeadB282: {
    character: 'mance-rayder',
    type: { en: 'Late king', it: 'Re defunto' },
    summary: {
      en: 'Mance Rayder, then King-Beyond-the-Wall, who sent him to climb it.',
      it: 'Mance Rayder, allora Re oltre la Barriera, che lo aveva mandato a scalarla.',
    },
  },
  jarManceDeadB282B303: {
    character: 'mance-rayder',
    type: { en: 'Former King-Beyond-the-Wall', it: 'Ex Re oltre la Barriera' },
    summary: {
      en: 'Mance Rayder, then King-Beyond-the-Wall, who sent him to climb it.',
      it: 'Mance Rayder, allora Re oltre la Barriera, che lo aveva mandato a scalarla.',
    },
  },

  // Small Paul (books only)
  spaChett: {
    character: 'chett',
    type: { en: 'Ringleader', it: 'Capo del complotto' },
    summary: {
      en: 'The brother he hunts with near the Milkwater, who leads the plot to desert. Paul is one of the fourteen.',
      it: 'Il confratello con cui va a caccia vicino al Fiumelatte, a capo del complotto per disertare. Paul è uno dei quattordici.',
    },
  },
  spaJeor: {
    character: 'jeor-mormont',
    type: { en: 'Lord Commander', it: 'Lord comandante' },
    summary: {
      en: 'The Lord Commander the plotters mean to kill. Paul wants his raven for himself.',
      it: 'Il lord comandante che i congiurati vogliono uccidere. Paul vuole per sé il suo corvo.',
    },
  },
  spaSam: {
    character: 'samwell-tarly',
    type: { en: 'Brother he carried', it: 'Confratello che ha portato' },
    summary: {
      en: 'The fat steward who fell in the snow on the flight from the Fist. Paul carried him until an Other killed Paul with its sword.',
      it: 'Il grasso attendente caduto nella neve durante la fuga dal Pugno. Paul lo ha portato in spalla finché un Estraneo non lo ha ucciso con la sua spada.',
    },
  },
  spaGrenn: {
    character: 'grenn',
    type: { en: 'Fellow brother', it: 'Confratello' },
    summary: {
      en: 'The brother who stayed behind with him and Sam.',
      it: 'Il confratello rimasto indietro con lui e con Sam.',
    },
  },
  spaChettDead: {
    character: 'chett',
    type: { en: 'Ringleader', it: 'Capo del complotto' },
    summary: {
      en: 'The brother who led the plot to desert. The snow ruined it before the Fist was attacked.',
      it: 'Il confratello a capo del complotto per disertare. La neve lo ha mandato a monte prima dell’attacco al Pugno.',
    },
  },
  spaJeorDead: {
    character: 'jeor-mormont',
    type: { en: 'Lord Commander', it: 'Lord comandante' },
    summary: {
      en: 'The Lord Commander whose raven Paul wanted. Jeor led the survivors out of the Fist.',
      it: 'Il lord comandante di cui Paul voleva il corvo. Jeor ha guidato i sopravvissuti fuori dal Pugno.',
    },
  },
  spaJeorDeadB177: {
    character: 'jeor-mormont',
    type: { en: 'Late Lord Commander', it: 'Defunto Lord comandante' },
    summary: {
      en: 'Jeor Mormont, then Lord Commander, whose raven Paul wanted. Jeor led the survivors out of the Fist.',
      it: 'Jeor Mormont, allora lord comandante, di cui Paul voleva il corvo. Jeor ha guidato i sopravvissuti fuori dal Pugno.',
    },
  },

  // Dirk, Ollo Lophand and Clubfoot Karl (books only)
  plotChett: {
    character: 'chett',
    type: { en: 'Ringleader', it: 'Capo del complotto' },
    summary: {
      en: 'The brother who leads the plot to kill the Lord Commander and desert, fourteen men in all.',
      it: 'Il confratello a capo del complotto per uccidere il lord comandante e disertare, quattordici uomini in tutto.',
    },
  },
  plotJeor: {
    character: 'jeor-mormont',
    type: { en: 'Lord Commander', it: 'Lord comandante' },
    summary: {
      en: 'The Lord Commander the plotters mean to kill, so that no one will hunt them.',
      it: 'Il lord comandante che i congiurati vogliono uccidere, perché nessuno dia loro la caccia.',
    },
  },
  dirCraster: {
    character: 'craster',
    type: { en: 'Host he killed', it: 'Padrone di casa che ha ucciso' },
    summary: {
      en: 'The master of the keep, who wanted the crows gone and was hiding food. When Craster went for Clubfoot Karl, Dirk slit his throat.',
      it: 'Il padrone della fortezza, che voleva i corvi fuori dai piedi e nascondeva il cibo. Quando Craster si è scagliato contro Karl Piededuro, Dirk gli ha tagliato la gola.',
    },
  },
  dirJeor: {
    character: 'jeor-mormont',
    type: { en: 'Late Lord Commander', it: 'Defunto Lord comandante' },
    summary: {
      en: 'Jeor Mormont, then Lord Commander, who cried that there was no worse crime than murder at a host’s table. Ollo stabbed him.',
      it: 'Jeor Mormont, allora lord comandante, che ha gridato che non c’è delitto peggiore di un omicidio alla tavola di chi ti ospita. Ollo lo ha pugnalato.',
    },
  },
  dirOllo: {
    character: 'ollo-lophand',
    type: { en: 'Fellow mutineer', it: 'Altro ammutinato' },
    summary: {
      en: 'The brother who stabbed the Lord Commander once Dirk had killed Craster.',
      it: 'Il confratello che ha pugnalato il lord comandante dopo che Dirk aveva ucciso Craster.',
    },
  },
  dirKarl: {
    character: 'clubfoot-karl',
    type: { en: 'Fellow mutineer', it: 'Altro ammutinato' },
    summary: {
      en: 'The brother Craster attacked first, which started the mutiny.',
      it: 'Il confratello che Craster ha attaccato per primo, dando inizio all’ammutinamento.',
    },
  },
  olJeor: {
    character: 'jeor-mormont',
    type: {
      en: 'Lord Commander he stabbed',
      it: 'Lord comandante che ha pugnalato',
    },
    summary: {
      en: 'Jeor Mormont, then Lord Commander, who cried out against the murder of their host at his own table. Ollo stabbed him.',
      it: 'Jeor Mormont, allora lord comandante, che ha gridato contro l’omicidio del loro ospite alla sua stessa tavola. Ollo lo ha pugnalato.',
    },
  },
  olCraster: {
    character: 'craster',
    type: { en: 'Host', it: 'Padrone di casa' },
    summary: {
      en: 'The master of the keep, killed by Dirk when he went for Clubfoot Karl.',
      it: 'Il padrone della fortezza, ucciso da Dirk quando si è scagliato contro Karl Piededuro.',
    },
  },
  olDirk: {
    character: 'dirk',
    type: { en: 'Fellow mutineer', it: 'Altro ammutinato' },
    summary: {
      en: 'The brother who slit Craster’s throat and began the killing.',
      it: 'Il confratello che ha tagliato la gola a Craster e ha dato il via alla strage.',
    },
  },
  olKarl: {
    character: 'clubfoot-karl',
    type: { en: 'Fellow mutineer', it: 'Altro ammutinato' },
    summary: {
      en: 'The brother Craster went for first.',
      it: 'Il confratello contro cui Craster si è scagliato per primo.',
    },
  },
  kaCraster: {
    character: 'craster',
    type: {
      en: 'Host who attacked him',
      it: 'Padrone di casa che lo ha aggredito',
    },
    summary: {
      en: 'The master of the keep. When the brothers accused him of hiding food, Craster attacked Karl, and Dirk slit his throat.',
      it: 'Il padrone della fortezza. Quando i confratelli lo hanno accusato di nascondere il cibo, Craster ha aggredito Karl, e Dirk gli ha tagliato la gola.',
    },
  },
  kaJeor: {
    character: 'jeor-mormont',
    type: { en: 'Late Lord Commander', it: 'Defunto Lord comandante' },
    summary: {
      en: 'Jeor Mormont, then Lord Commander, stabbed by Ollo in the mutiny that followed.',
      it: 'Jeor Mormont, allora lord comandante, pugnalato da Ollo nell’ammutinamento che è seguito.',
    },
  },
  kaDirk: {
    character: 'dirk',
    type: { en: 'Fellow mutineer', it: 'Altro ammutinato' },
    summary: {
      en: 'The brother who killed Craster when Craster went for Karl.',
      it: 'Il confratello che ha ucciso Craster quando Craster si è scagliato contro Karl.',
    },
  },
  kaOllo: {
    character: 'ollo-lophand',
    type: { en: 'Fellow mutineer', it: 'Altro ammutinato' },
    summary: {
      en: 'The brother who stabbed the Lord Commander.',
      it: 'Il confratello che ha pugnalato il lord comandante.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Jaime, Brienne and Harrenhal (#1655): the cards of the group's new
 * characters. The show: "Valar Dohaeris" (episode 21), "Kissed by Fire"
 * (25) and "The Bear and the Maiden Fair" (27). The books: Jaime IV to VI
 * (chapters 175, 181 and 188). Steelshanks Walton is the books' alone.
 * Returning characters' stage-3 cards are in the `harrenhal3` blocks of
 * `season-1.relationships.ts` and `season-2.relationships.ts`.
 */
const harrenhal = {
  // Qyburn, the show
  qybRobb21: {
    character: 'robb-stark',
    type: { en: 'King who finds him', it: 'Re che lo trova' },
    summary: {
      en: 'The king whose host takes Harrenhal and finds him alive among the slain prisoners. Qyburn gives Robb his name.',
      it: 'Il re il cui esercito prende Harrenhal e lo trova vivo tra i prigionieri uccisi. Qyburn gli dice il proprio nome.',
    },
  },
  qybTalisa21: {
    character: 'talisa-maegyr',
    type: { en: 'Healer who tends him', it: 'Guaritrice che lo cura' },
    summary: {
      en: 'Robb’s wife, who tends the wound in his throat.',
      it: 'La moglie di Robb, che gli cura la ferita alla gola.',
    },
  },
  qybJaime25: {
    character: 'jaime-lannister',
    type: { en: 'Patient', it: 'Paziente' },
    summary: {
      en: 'The Kingslayer, brought in with his stump rotting. Jaime will not let him take the arm, so Qyburn cuts out the rot with no milk of the poppy. He tells Jaime the Citadel took his chain for experiments it thought too bold.',
      it: 'Lo Sterminatore di re, portato lì con il moncherino in cancrena. Jaime non gli permette di amputare il braccio, così Qyburn asporta la carne marcia senza latte di papavero. Gli racconta che la Cittadella gli ha tolto la catena per esperimenti che giudicava troppo audaci.',
    },
  },
  qybRoose25: {
    character: 'roose-bolton',
    type: { en: 'Lord he serves', it: 'Lord che serve' },
    summary: {
      en: 'The lord holding Harrenhal, who sends for him to treat Jaime.',
      it: 'Il lord che tiene Harrenhal, che lo fa chiamare per curare Jaime.',
    },
  },
  qybJaime27: {
    character: 'jaime-lannister',
    type: { en: 'Patient', it: 'Paziente' },
    summary: {
      en: 'The Kingslayer, whom he goes with to King’s Landing to keep treating the arm. He tells Jaime he cut open the living to learn how to save lives, and goes back to Harrenhal with him for Brienne.',
      it: 'Lo Sterminatore di re, che accompagna ad Approdo del Re per continuare a curargli il braccio. Gli racconta di aver aperto dei vivi per imparare a salvare vite, e torna con lui a Harrenhal per Brienne.',
    },
  },
  qybBrienne27: {
    character: 'brienne-of-tarth',
    type: { en: 'Captive', it: 'Prigioniera' },
    summary: {
      en: 'The woman left behind at Harrenhal. He tells Jaime her captors turned down her father’s ransom, and that the men will likely kill her for sport.',
      it: 'La donna rimasta a Harrenhal. Racconta a Jaime che i suoi carcerieri hanno rifiutato il riscatto del padre, e che probabilmente gli uomini la uccideranno per divertimento.',
    },
  },
  // Qyburn, the books
  qybJaime175: {
    character: 'jaime-lannister',
    type: { en: 'Patient', it: 'Paziente' },
    summary: {
      en: 'The Kingslayer, brought to Harrenhal with his sword hand cut off. Qyburn cleans and bandages the stump.',
      it: 'Lo Sterminatore di re, portato a Harrenhal con la mano della spada tagliata. Qyburn gli pulisce e gli fascia il moncherino.',
    },
  },
  qybRoose175: {
    character: 'roose-bolton',
    type: { en: 'Lord he serves', it: 'Lord che serve' },
    summary: {
      en: 'The northern lord holding Harrenhal, who sets him to tend Jaime’s stump.',
      it: 'Il lord del Nord che tiene Harrenhal, che gli affida le cure del moncherino di Jaime.',
    },
  },
  qybBrienne175: {
    character: 'brienne-of-tarth',
    type: { en: 'Patient', it: 'Paziente' },
    summary: {
      en: 'The woman brought in with Jaime, who asks him to see to her wounds as well.',
      it: 'La donna portata lì con Jaime, che gli chiede di occuparsi anche delle sue ferite.',
    },
  },
  qybJaime188: {
    character: 'jaime-lannister',
    type: { en: 'Patient', it: 'Paziente' },
    summary: {
      en: 'The Kingslayer, whose escort he rides with. When Jaime wakes from a fever dream, Qyburn comes to check on him, and Jaime turns the column back to Harrenhal.',
      it: 'Lo Sterminatore di re, con la cui scorta viaggia. Quando Jaime si sveglia da un sogno febbrile, Qyburn va a vedere come sta, e Jaime fa tornare la colonna a Harrenhal.',
    },
  },
  qybWalton188: {
    character: 'steelshanks-walton',
    type: { en: 'Escort captain', it: 'Capitano della scorta' },
    summary: {
      en: 'The captain of Jaime’s escort, with whom he checks on Jaime in the night.',
      it: 'Il capitano della scorta di Jaime, con cui va a vedere come sta Jaime durante la notte.',
    },
  },
  qybBrienne188: {
    character: 'brienne-of-tarth',
    type: { en: 'Captive', it: 'Prigioniera' },
    summary: {
      en: 'The woman held at Harrenhal. He tells Jaime that her father has offered Vargo Hoat three hundred dragons for her, and that Vargo wants more.',
      it: 'La donna prigioniera a Harrenhal. Racconta a Jaime che il padre ha offerto a Vargo Hoat trecento dragoni per lei, e che Vargo vuole di più.',
    },
  },
  // Steelshanks Walton (books only)
  walRoose181: {
    character: 'roose-bolton',
    type: { en: 'Lord', it: 'Signore' },
    summary: {
      en: 'The lord he serves at Harrenhal. Roose names him to Jaime Lannister.',
      it: 'Il lord che serve a Harrenhal. Roose lo nomina a Jaime Lannister.',
    },
  },
  walJaime188: {
    character: 'jaime-lannister',
    type: { en: 'Man he escorts', it: 'Uomo che scorta' },
    summary: {
      en: 'The Kingslayer, whom he leads toward King’s Landing with two hundred Dreadfort men. Jaime threatens to tell his father that Walton cut off his hand unless they ride back to Harrenhal, and Walton gives in.',
      it: 'Lo Sterminatore di re, che guida verso Approdo del Re con duecento uomini di Forte Terrore. Jaime minaccia di dire a suo padre che è stato Walton a tagliargli la mano se non tornano a Harrenhal, e Walton cede.',
    },
  },
  walRoose188: {
    character: 'roose-bolton',
    type: { en: 'Lord', it: 'Signore' },
    summary: {
      en: 'The lord who puts him at the head of Jaime’s escort before marching for the Twins.',
      it: 'Il lord che lo mette a capo della scorta di Jaime prima di partire per le Torri Gemelle.',
    },
  },
  walQyburn188: {
    character: 'qyburn',
    type: { en: 'Healer of the column', it: 'Guaritore della colonna' },
    summary: {
      en: 'The healer riding with the escort, with whom he checks on Jaime in the night.',
      it: 'Il guaritore che viaggia con la scorta, con cui va a vedere come sta Jaime durante la notte.',
    },
  },
  walBrienne188: {
    character: 'brienne-of-tarth',
    type: { en: 'Woman his men save', it: 'Donna salvata dai suoi uomini' },
    summary: {
      en: 'The woman in Harrenhal’s bear pit. When Jaime jumps in after her, Walton’s men fill the bear with crossbow bolts.',
      it: 'La donna nella fossa dell’orso di Harrenhal. Quando Jaime salta dentro da lei, gli uomini di Walton crivellano l’orso di quadrelli.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Arya, the Brotherhood Without Banners and the Hound (#1654): the cards of
 * the group's new characters, all of them the books' alone. Arya II to
 * VIII (chapters 157, 161, 166, 173 and 187). Each record opens where its
 * name is said, so a card written there may carry an earlier scene of the
 * same chapters. Returning characters' stage-3 cards are in the
 * `brotherhood3` block of `season-1.relationships.ts`.
 */
const brotherhood = {
  // Anguy (books only)
  angArya157: {
    character: 'arya-stark',
    type: { en: 'Girl with a sword', it: 'Ragazza con la spada' },
    summary: {
      en: 'A girl with a sword they find by the river. A show of his archery persuades her to come with them to the inn.',
      it: 'Una ragazza armata di spada che trovano vicino al fiume. Una dimostrazione della sua abilità con l’arco la convince a seguirli alla locanda.',
    },
  },
  angTom157: {
    character: 'tom-of-sevenstreams',
    type: { en: 'Fellow outlaw', it: 'Compagno fuorilegge' },
    summary: {
      en: 'The singer he rides with, who leads the way to the inn.',
      it: 'Il cantante con cui cavalca, che fa strada fino alla locanda.',
    },
  },
  angLem157: {
    character: 'lem',
    type: { en: 'Fellow outlaw', it: 'Compagno fuorilegge' },
    summary: {
      en: 'The big outlaw in the yellow cloak he rides with.',
      it: 'Il fuorilegge grande e grosso dal mantello giallo con cui cavalca.',
    },
  },
  // Tom of Sevenstreams (books only)
  tomArya157: {
    character: 'arya-stark',
    type: { en: 'Girl with a sword', it: 'Ragazza con la spada' },
    summary: {
      en: 'The girl they find by the river, who tells him singing is dangerous. At the inn he takes her horses and gives her a paper promising three dragons after the war.',
      it: 'La ragazza che trovano vicino al fiume, e che gli dice che cantare è pericoloso. Alla locanda le prende i cavalli e le dà un foglio che promette tre draghi a guerra finita.',
    },
  },
  tomHotPie157: {
    character: 'hot-pie',
    type: { en: 'Boy who sings along', it: 'Ragazzo che canta con lui' },
    summary: {
      en: 'The baker’s boy who joins him in a song on the road to the inn.',
      it: 'Il garzone di fornaio che canta con lui sulla strada per la locanda.',
    },
  },
  tomLem157: {
    character: 'lem',
    type: { en: 'Fellow outlaw', it: 'Compagno fuorilegge' },
    summary: {
      en: 'The outlaw in the yellow cloak, who rides with him and tells the children these woods are theirs.',
      it: 'Il fuorilegge dal mantello giallo, che cavalca con lui e dice ai ragazzi che quei boschi sono loro.',
    },
  },
  tomAnguy157: {
    character: 'anguy',
    type: { en: 'Fellow outlaw', it: 'Compagno fuorilegge' },
    summary: {
      en: 'The archer who rides with him and brings down a duck on the way.',
      it: 'L’arciere che cavalca con lui e lungo la strada abbatte un’anatra.',
    },
  },
  tomGhost187: {
    character: 'ghost-of-high-heart',
    type: { en: 'Seer', it: 'Veggente' },
    summary: {
      en: 'The old woman of High Heart, who asks him for her song as payment for her dreams, the same song every time.',
      it: 'La vecchia di Cuore Alto, che in cambio dei suoi sogni gli chiede la sua canzone, sempre la stessa.',
    },
  },
  // Lem (books only)
  lemArya157: {
    character: 'arya-stark',
    type: { en: 'Girl with a sword', it: 'Ragazza con la spada' },
    summary: {
      en: 'A girl they find by the river. At the inn she smashes a tankard into his face and tries to run.',
      it: 'Una ragazza che trovano vicino al fiume. Alla locanda gli spacca un boccale in faccia e prova a scappare.',
    },
  },
  lemTom157: {
    character: 'tom-of-sevenstreams',
    type: { en: 'Fellow outlaw', it: 'Compagno fuorilegge' },
    summary: {
      en: 'The singer he rides with, who leads the children to the inn.',
      it: 'Il cantante con cui cavalca, che porta i ragazzi alla locanda.',
    },
  },
  lemAnguy157: {
    character: 'anguy',
    type: { en: 'Fellow outlaw', it: 'Compagno fuorilegge' },
    summary: {
      en: 'The archer he rides with, whose bow persuades the children to come along.',
      it: 'L’arciere con cui cavalca, il cui arco convince i ragazzi a seguirli.',
    },
  },
  // Jack-Be-Lucky (books only)
  jacArya161: {
    character: 'arya-stark',
    type: { en: 'Captive', it: 'Prigioniera' },
    summary: {
      en: 'The Stark girl the band is taking to Lord Beric. When she bolts from the road, Harwin rides after her.',
      it: 'La ragazza Stark che la banda sta portando da lord Beric. Quando lei scappa dalla strada, Harwin la insegue.',
    },
  },
  jacHarwin161: {
    character: 'harwin',
    type: { en: 'Fellow outlaw', it: 'Compagno fuorilegge' },
    summary: {
      en: 'Once Lord Eddard’s man, he rides with the band and tells Arya how it came to be.',
      it: 'Un tempo uomo di lord Eddard, cavalca con la banda e racconta ad Arya come è nata.',
    },
  },
  jacTom161: {
    character: 'tom-of-sevenstreams',
    type: { en: 'Fellow outlaw', it: 'Compagno fuorilegge' },
    summary: {
      en: 'The singer of the band, who sings for the villagers who come out to greet them at the sound of Jack’s horn.',
      it: 'Il cantante della banda, che canta per gli abitanti del villaggio usciti ad accoglierli al suono del corno di Jack.',
    },
  },
  // Greenbeard (books only)
  grnTom166: {
    character: 'tom-of-sevenstreams',
    type: { en: 'Fellow outlaw', it: 'Compagno fuorilegge' },
    summary: {
      en: 'The singer of the band. At High Heart an old woman takes him, Lem and Greenbeard aside to tell them her dreams.',
      it: 'Il cantante della banda. A Cuore Alto una vecchia prende da parte lui, Lem e Barbaverde per raccontare loro i suoi sogni.',
    },
  },
  grnLem166: {
    character: 'lem',
    type: { en: 'Fellow outlaw', it: 'Compagno fuorilegge' },
    summary: {
      en: 'The outlaw in the yellow cloak, who listens to the old woman of High Heart with him.',
      it: 'Il fuorilegge dal mantello giallo, che ascolta con lui la vecchia di Cuore Alto.',
    },
  },
  grnArya166: {
    character: 'arya-stark',
    type: { en: 'Captive', it: 'Prigioniera' },
    summary: {
      en: 'The Stark girl the band is taking to Lord Beric. She overhears the old woman’s dreams.',
      it: 'La ragazza Stark che la banda sta portando da lord Beric. Origlia i sogni della vecchia.',
    },
  },
  // The Mad Huntsman (books only)
  madSandor173: {
    character: 'sandor-clegane',
    type: { en: 'Captive', it: 'Prigioniero' },
    summary: {
      en: 'The man he takes and brings into the town in chains at night.',
      it: 'L’uomo che cattura e porta in città in catene, di notte.',
    },
  },
  // Edric Dayne (books only)
  ednBeric187: {
    character: 'beric-dondarrion',
    type: { en: 'Lord he squires for', it: 'Lord di cui è scudiero' },
    summary: {
      en: 'The lord he squires for, as he did at the Hand’s tourney. Beric was once promised to Edric’s aunt.',
      it: 'Il lord di cui è scudiero, come al torneo del Primo Cavaliere. Un tempo Beric era promesso a sua zia.',
    },
  },
  ednArya187: {
    character: 'arya-stark',
    type: { en: 'Lord Eddard’s daughter', it: 'Figlia di lord Eddard' },
    summary: {
      en: 'Lord Eddard’s daughter. He tells her of his wet nurse Wylla, and that her father loved his aunt Ashara; she does not believe him.',
      it: 'La figlia di lord Eddard. Le parla della sua balia Wylla, e le dice che suo padre amava sua zia Ashara; lei non gli crede.',
    },
  },
  ednEddard187: {
    character: 'eddard-stark',
    type: {
      en: 'Late Hand he saw',
      it: 'Defunto Primo Cavaliere che ha visto',
    },
    summary: {
      en: 'Arya’s father, whom he saw at the Hand’s tourney while squiring for Lord Beric. He says Eddard loved his aunt Ashara at Harrenhal.',
      it: 'Il padre di Arya, che ha visto al torneo del Primo Cavaliere mentre faceva da scudiero a lord Beric. Dice che Eddard amò sua zia Ashara a Harrenhal.',
    },
  },
  // The Ghost of High Heart (books only)
  ghoBeric187: {
    character: 'beric-dondarrion',
    type: { en: 'Lord back from death', it: 'Lord tornato dalla morte' },
    summary: {
      en: 'The outlaws’ lord, on whom she smells the grave. She tells him her dreams of kings and of a wedding.',
      it: 'Il signore dei fuorilegge, su cui sente l’odore della tomba. Gli racconta i suoi sogni di re e di un matrimonio.',
    },
  },
  ghoArya187: {
    character: 'arya-stark',
    type: { en: 'Girl she sends away', it: 'Ragazza che scaccia' },
    summary: {
      en: 'A girl among the outlaws who frightens her. She bids her leave, then tells Beric to seek the girl’s mother at the Twins, where there is to be a wedding.',
      it: 'Una ragazza tra i fuorilegge che la spaventa. Le ordina di andarsene, poi dice a Beric di cercare la madre di lei alle Torri Gemelle, dove ci sarà un matrimonio.',
    },
  },
  ghoTom187: {
    character: 'tom-of-sevenstreams',
    type: { en: 'Singer', it: 'Cantante' },
    summary: {
      en: 'The singer she asks for the same song each time, as payment for her dreams.',
      it: 'Il cantante a cui chiede ogni volta la stessa canzone, come pagamento per i suoi sogni.',
    },
  },
  ghoLem187: {
    character: 'lem',
    type: { en: 'Outlaw', it: 'Fuorilegge' },
    summary: {
      en: 'The outlaw in the yellow cloak, one of the three she took aside on the band’s last visit to tell her dreams.',
      it: 'Il fuorilegge dal mantello giallo, uno dei tre che ha preso da parte all’ultima visita della banda per raccontare i suoi sogni.',
    },
  },
  ghoGreenbeard187: {
    character: 'greenbeard',
    type: { en: 'Outlaw', it: 'Fuorilegge' },
    summary: {
      en: 'The outlaw with the green beard, one of the three she took aside on the band’s last visit to tell her dreams.',
      it: 'Il fuorilegge dalla barba verde, uno dei tre che ha preso da parte all’ultima visita della banda per raccontare i suoi sogni.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Stage 4's King's Landing cards for the season-3 cast (#1763): season 4
 * and A Storm of Swords from chapter 53, episodes 31 to 40 and chapters 197
 * to 225. The new characters' own cards are in `season-4.relationships.ts`.
 */
const kingsLanding4 = {
  // "The Lion and the Rose" (32): the show's meeting was in the gardens, so
  // the books' supper card stays in the books (#1795 review).
  oleSansaGoneShow: {
    character: 'sansa-stark',
    type: { en: 'Guest', it: 'Ospite' },
    summary: {
      en: 'The Stark girl she walked with in the gardens, now Tyrion’s wife. She vanished on the night of the wedding feast.',
      it: 'La ragazza Stark con cui ha passeggiato nei giardini, ora moglie di Tyrion. È sparita la notte del banchetto di nozze.',
    },
  },
  // "The Children" (40): Cersei refuses Tywin the match, and Tyrion kills
  // Tywin the same night (#1795 review).
  oleLorasSpared: {
    character: 'loras-tyrell',
    type: { en: 'Grandson', it: 'Nipote' },
    summary: {
      en: 'Her grandson, whom she agreed to give to Cersei. Cersei refused the match.',
      it: 'Suo nipote, che aveva accettato di dare in sposo a Cersei. Cersei ha rifiutato le nozze.',
    },
  },
  oleCerseiRefused: {
    character: 'cersei-lannister',
    type: { en: 'Refused bride', it: 'Sposa mancata' },
    summary: {
      en: 'Tywin’s daughter, whom Loras was to marry. She refused the match.',
      it: 'La figlia di Tywin, che Loras avrebbe dovuto sposare. Ha rifiutato le nozze.',
    },
  },
  // Olenna, the show
  oleMargaeryTommen: {
    character: 'margaery-tyrell',
    type: { en: 'Granddaughter', it: 'Nipote' },
    summary: {
      en: 'Her granddaughter, Joffrey’s widow. Before leaving for Highgarden, Olenna urges her to win over the new king, Tommen, before Cersei turns him against her.',
      it: 'Sua nipote, vedova di Joffrey. Prima di partire per Alto Giardino, Olenna la esorta a conquistare il nuovo re, Tommen, prima che Cersei glielo metta contro.',
    },
  },
  oleTommen: {
    character: 'tommen-baratheon',
    type: { en: 'New king', it: 'Nuovo re' },
    summary: {
      en: 'Joffrey’s younger brother and heir, the match she now wants for Margaery.',
      it: 'Il fratello minore ed erede di Joffrey, il partito che ora vuole per Margaery.',
    },
  },
  // Olenna, the books
  oleMargaeryWidow: {
    character: 'margaery-tyrell',
    type: { en: 'Granddaughter', it: 'Nipote' },
    summary: {
      en: 'Her granddaughter, widowed at her own wedding feast.',
      it: 'Sua nipote, rimasta vedova al suo stesso banchetto di nozze.',
    },
  },
  oleJoffreyDead: {
    character: 'joffrey-baratheon',
    type: { en: 'Granddaughter’s husband', it: 'Marito della nipote' },
    summary: {
      en: 'The king Margaery married. He choked at the wedding feast, and Olenna called for help as he died.',
      it: 'Il re che Margaery ha sposato. Ha cominciato a soffocare al banchetto di nozze, e Olenna ha chiamato aiuto mentre moriva.',
    },
  },

  // Round 2 (#1795)
  oleMaceHighgarden: {
    character: 'mace-tyrell',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'Her son, the lord of Highgarden, who wanted his daughter on the throne.',
      it: 'Suo figlio, il signore di Alto Giardino, che voleva la figlia sul trono.',
    },
  },
  oleSansaGone: {
    character: 'sansa-stark',
    type: { en: 'Guest', it: 'Ospite' },
    summary: {
      en: 'The Stark girl she had to supper, now Tyrion’s wife. She vanished on the night of the wedding feast.',
      it: 'La ragazza Stark che ha avuto a cena, ora moglie di Tyrion. È sparita la notte del banchetto di nozze.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Dorne's visitors (#1764): Oberyn's and Ellaria's stage-4 cards. The show:
 * "Two Swords" (31), "The Lion and the Rose" (32), "Breaker of Chains" (33),
 * "First of His Name" (35), "The Laws of Gods and Men" (36), "Mockingbird"
 * (37) and "The Mountain and the Viper" (38). The books: Tyrion VI (197),
 * Tyrion IX (210) and Tyrion X (214). Oberyn dies at 38 / 214, the one pair
 * both media share; every card from there on speaks of him in the past.
 */
const dorne4 = {
  // Oberyn, the show
  obeTyrion31: {
    character: 'tyrion-lannister',
    type: { en: 'Lannister he warns', it: 'Lannister che avverte' },
    summary: {
      en: 'Tywin’s son, who comes for him at a brothel on the day he arrives. Oberyn tells him how Elia and her children were butchered, and wants his father told that Dorne has a debt to collect.',
      it: 'Il figlio di Tywin, che va a cercarlo in un bordello il giorno del suo arrivo. Oberyn gli racconta come sono stati massacrati Elia e i suoi figli, e vuole che suo padre sappia che Dorne ha un debito da riscuotere.',
    },
  },
  obeTywin31: {
    character: 'tywin-lannister',
    type: { en: 'Lord he blames', it: 'Lord che accusa' },
    summary: {
      en: 'Tyrion’s father. Oberyn holds that if the Mountain killed Elia, he did it on Tywin’s order.',
      it: 'Il padre di Tyrion. Per Oberyn, se la Montagna ha ucciso Elia, lo ha fatto per ordine di Tywin.',
    },
  },
  obeGregor31: {
    character: 'gregor-clegane',
    type: { en: 'Man he wants dead', it: 'Uomo che vuole morto' },
    summary: {
      en: 'The Mountain, who by every account raped and killed Elia in the sack of King’s Landing. Oberyn has come for him.',
      it: 'La Montagna, che a quanto si dice ha violentato e ucciso Elia nel sacco di Approdo del Re. Oberyn è venuto per lui.',
    },
  },
  obeEllariaShow: {
    character: 'ellaria-sand',
    type: { en: 'Paramour', it: 'Amante' },
    summary: {
      en: 'The woman who came to King’s Landing with him. They pick lovers together at the brothel, and she goes with him to the royal wedding.',
      it: 'La donna venuta con lui ad Approdo del Re. Al bordello scelgono insieme con chi andare a letto, e lei lo accompagna alle nozze reali.',
    },
  },
  obeTywin32: {
    character: 'tywin-lannister',
    type: { en: 'Lord he blames', it: 'Lord che accusa' },
    summary: {
      en: 'Tyrion’s father, whom he meets at the wedding. Oberyn holds that if the Mountain killed Elia, he did it on Tywin’s order.',
      it: 'Il padre di Tyrion, che incontra alle nozze. Per Oberyn, se la Montagna ha ucciso Elia, lo ha fatto per ordine di Tywin.',
    },
  },
  obeCersei32: {
    character: 'cersei-lannister',
    type: { en: 'Lannister he taunts', it: 'Lannister che provoca' },
    summary: {
      en: 'Joffrey’s mother, who sneers at Ellaria’s birth at the wedding. Oberyn reminds her that her daughter Myrcella is in Dorne.',
      it: 'La madre di Joffrey, che alle nozze disprezza le origini di Ellaria. Oberyn le ricorda che sua figlia Myrcella si trova a Dorne.',
    },
  },
  // Joffrey dies in "The Lion and the Rose" (32) (#2717).
  obeJoffrey32: {
    character: 'joffrey-baratheon',
    type: { en: 'Late king', it: 'Re defunto' },
    summary: {
      en: 'The king whose wedding he attends in his brother’s place. Joffrey dies at the feast.',
      it: 'Il re alle cui nozze partecipa al posto del fratello. Joffrey muore al banchetto.',
    },
  },
  obeTywin33: {
    character: 'tywin-lannister',
    type: { en: 'Hand of the King', it: 'Primo Cavaliere del re' },
    summary: {
      en: 'The Hand, who walks in on him at the brothel. Tywin denies ordering Elia’s death, asks him to sit as the third judge at Tyrion’s trial, and offers him a seat on the small council and a meeting with the Mountain. Oberyn accepts.',
      it: 'Il Primo Cavaliere, che lo sorprende nel bordello. Tywin nega di aver ordinato la morte di Elia, gli chiede di essere il terzo giudice al processo di Tyrion e gli offre un seggio nel concilio ristretto e un incontro con la Montagna. Oberyn accetta.',
    },
  },
  obeTyrion33: {
    character: 'tyrion-lannister',
    type: { en: 'Accused', it: 'Accusato' },
    summary: {
      en: 'Tywin’s son, accused of the king’s murder. Tywin asks Oberyn, who knows poisons, whether he helped Tyrion.',
      it: 'Il figlio di Tywin, accusato dell’omicidio del re. Tywin chiede a Oberyn, esperto di veleni, se abbia aiutato Tyrion.',
    },
  },
  obeGregor33: {
    character: 'gregor-clegane',
    type: { en: 'Man he wants dead', it: 'Uomo che vuole morto' },
    summary: {
      en: 'The Mountain, whom he holds guilty of Elia’s death. Tywin promises to bring the two of them face to face.',
      it: 'La Montagna, che ritiene colpevole della morte di Elia. Tywin promette di metterli faccia a faccia.',
    },
  },
  obeCersei35: {
    character: 'cersei-lannister',
    type: { en: 'Myrcella’s mother', it: 'Madre di Myrcella' },
    summary: {
      en: 'Joffrey’s mother. She finds him in the gardens, asks after Myrcella, and gives him a gift to take to her daughter.',
      it: 'La madre di Joffrey. Lo raggiunge nei giardini, gli chiede notizie di Myrcella e gli affida un regalo per la figlia.',
    },
  },
  obeMyrcella35: {
    character: 'myrcella-baratheon',
    type: { en: 'Ward of his house', it: 'Ospite della sua casa' },
    summary: {
      en: 'Cersei’s daughter, who lives in Dorne. Oberyn tells Cersei she is well and plays with two of his daughters.',
      it: 'La figlia di Cersei, che vive a Dorne. Oberyn racconta a Cersei che sta bene e gioca con due delle sue figlie.',
    },
  },
  obeTyrion36: {
    character: 'tyrion-lannister',
    type: { en: 'Accused he judges', it: 'Accusato che giudica' },
    summary: {
      en: 'Tywin’s son, on trial for the king’s murder. Oberyn sits as one of his three judges, and looks interested when Tyrion demands a trial by combat.',
      it: 'Il figlio di Tywin, processato per l’omicidio del re. Oberyn è uno dei suoi tre giudici, e si mostra interessato quando Tyrion chiede un processo per combattimento.',
    },
  },
  obeTywin36: {
    character: 'tywin-lannister',
    type: { en: 'Hand of the King', it: 'Primo Cavaliere del re' },
    summary: {
      en: 'The Hand, who sits with him on the small council and as a judge at Tyrion’s trial. Oberyn does not rise when Tywin enters.',
      it: 'Il Primo Cavaliere, che siede con lui nel concilio ristretto e come giudice al processo di Tyrion. Oberyn non si alza quando Tywin entra.',
    },
  },
  obeMace36: {
    character: 'mace-tyrell',
    type: { en: 'Fellow judge', it: 'Altro giudice' },
    summary: {
      en: 'The lord of Highgarden, who sits with him on the small council and as a judge at Tyrion’s trial.',
      it: 'Il signore di Alto Giardino, che siede con lui nel concilio ristretto e come giudice al processo di Tyrion.',
    },
  },
  obeVarys36: {
    character: 'varys',
    type: { en: 'Master of whisperers', it: 'Maestro dei sussurri' },
    summary: {
      en: 'The eunuch he unsettles in the throne room by guessing that he was born in Lys. Varys says the throne is the one thing he cares about.',
      it: 'L’eunuco che mette a disagio nella sala del trono indovinando che è nato a Lys. Varys dice che il trono è l’unica cosa che gli interessa.',
    },
  },
  obeTyrion37: {
    character: 'tyrion-lannister',
    type: { en: 'Champion', it: 'Campione' },
    summary: {
      en: 'Tywin’s son, whom he first saw as a baby at Casterly Rock. Oberyn visits his cell, tells him so, and offers to be his champion against the Mountain.',
      it: 'Il figlio di Tywin, che ha visto per la prima volta in fasce a Castel Granito. Oberyn va a trovarlo in cella, glielo racconta e si offre come suo campione contro la Montagna.',
    },
  },
  obeCersei37: {
    character: 'cersei-lannister',
    type: { en: 'Lannister he taunts', it: 'Lannister che provoca' },
    summary: {
      en: 'Tywin’s daughter, who showed him and Elia her baby brother at Casterly Rock and already hated him. She has chosen the Mountain as her champion.',
      it: 'La figlia di Tywin, che a Castel Granito mostrò a lui e a Elia il fratellino in fasce, e già lo odiava. Ha scelto la Montagna come suo campione.',
    },
  },
  obeGregor37: {
    character: 'gregor-clegane',
    type: { en: 'Man he wants dead', it: 'Uomo che vuole morto' },
    summary: {
      en: 'The Mountain, Cersei’s champion. Oberyn means to begin his revenge for Elia with him.',
      it: 'La Montagna, campione di Cersei. Oberyn vuole cominciare da lui la sua vendetta per Elia.',
    },
  },
  // Oberyn, the books: Tyrion IX (210)
  obeTyrion210: {
    character: 'tyrion-lannister',
    type: { en: 'Accused he judges', it: 'Accusato che giudica' },
    summary: {
      en: 'Tywin’s son, on trial for the king’s murder, with Oberyn among his judges. Oberyn visits his cell, hears from him that the Mountain killed Elia, and speaks of standing as his champion.',
      it: 'Il figlio di Tywin, processato per l’omicidio del re, con Oberyn tra i giudici. Oberyn va a trovarlo in cella, sente da lui che è stata la Montagna a uccidere Elia e parla di battersi come suo campione.',
    },
  },
  obeCersei210: {
    character: 'cersei-lannister',
    type: {
      en: 'Queen who wants his vote',
      it: 'Regina che vuole il suo voto',
    },
    summary: {
      en: 'Tyrion’s sister, who has tried to buy his vote at the trial with talk of marriage.',
      it: 'La sorella di Tyrion, che ha cercato di comprare il suo voto al processo parlando di nozze.',
    },
  },
  obeTywin210: {
    character: 'tywin-lannister',
    type: { en: 'Lord he blames', it: 'Lord che accusa' },
    summary: {
      en: 'Tyrion’s father, who sits with him as a judge. Tywin has told him that Amory Lorch killed Elia and her children.',
      it: 'Il padre di Tyrion, che siede con lui come giudice. Tywin gli ha detto che a uccidere Elia e i suoi figli è stato Amory Lorch.',
    },
  },
  obeGregor210: {
    character: 'gregor-clegane',
    type: { en: 'Man he wants dead', it: 'Uomo che vuole morto' },
    summary: {
      en: 'The Mountain. Tywin named Amory Lorch, but Tyrion tells Oberyn that it was the Mountain who raped and killed Elia. Oberyn means to kill him.',
      it: 'La Montagna. Tywin ha fatto il nome di Amory Lorch, ma Tyrion dice a Oberyn che è stata la Montagna a violentare e uccidere Elia. Oberyn intende ucciderlo.',
    },
  },
  // Oberyn, both media: his death, 38 / 214
  obeGregorKiller: {
    character: 'gregor-clegane',
    type: { en: 'Man who killed him', it: 'Uomo che lo ha ucciso' },
    summary: {
      en: 'The Mountain, Cersei’s champion. Oberyn wounded him badly while accusing him of Elia’s murder, but the Mountain dragged him down and killed him with his bare hands, admitting the murder as he did.',
      it: 'La Montagna, campione di Cersei. Oberyn lo ha ferito gravemente accusandolo dell’omicidio di Elia, ma la Montagna lo ha trascinato a terra e lo ha ucciso a mani nude, confessando il delitto.',
    },
  },
  obeTyrionFought: {
    character: 'tyrion-lannister',
    type: { en: 'Man he fought for', it: 'Uomo per cui ha combattuto' },
    summary: {
      en: 'Tywin’s son, accused of the king’s murder. Oberyn fought as his champion in the trial by combat, and died in it.',
      it: 'Il figlio di Tywin, accusato dell’omicidio del re. Oberyn ha combattuto come suo campione nel processo per combattimento, e ci è morto.',
    },
  },
  obeEllariaWatched: {
    character: 'ellaria-sand',
    type: { en: 'Paramour', it: 'Amante' },
    summary: {
      en: 'The woman who came to King’s Landing with him. She watched him die in the trial by combat.',
      it: 'La donna venuta con lui ad Approdo del Re. Lo ha visto morire nel processo per combattimento.',
    },
  },
  obeTywinBlamed: {
    character: 'tywin-lannister',
    type: { en: 'Lord he blamed', it: 'Lord che accusava' },
    summary: {
      en: 'Tyrion’s father, one of the judges at Tyrion’s trial. Oberyn held him to blame for Elia’s death.',
      it: 'Il padre di Tyrion, uno dei giudici al processo del figlio. Oberyn lo riteneva responsabile della morte di Elia.',
    },
  },
  obeCerseiChampion: {
    character: 'cersei-lannister',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'Tywin’s daughter, who chose the Mountain as her champion against Tyrion.',
      it: 'La figlia di Tywin, che ha scelto la Montagna come suo campione contro Tyrion.',
    },
  },
  obeCersei72: {
    character: 'cersei-lannister',
    type: { en: 'Late queen', it: 'Regina defunta' },
    summary: {
      en: 'Tywin’s daughter, who chose the Mountain as her champion against Tyrion.',
      it: 'La figlia di Tywin, che ha scelto la Montagna come suo campione contro Tyrion.',
    },
  },

  // Ellaria, the show
  ellOberynShow: {
    character: 'oberyn-martell',
    type: { en: 'Paramour', it: 'Amante' },
    summary: {
      en: 'The Dornish prince she came to King’s Landing with. They pick lovers together at the brothel, and she goes with him to the royal wedding.',
      it: 'Il principe dorniano con cui è venuta ad Approdo del Re. Al bordello scelgono insieme con chi andare a letto, e lei lo accompagna alle nozze reali.',
    },
  },
  ellCersei32: {
    character: 'cersei-lannister',
    type: { en: 'Queen who scorns her', it: 'Regina che la disprezza' },
    summary: {
      en: 'Joffrey’s mother, who sneers at her bastard birth when Oberyn introduces her at the wedding.',
      it: 'La madre di Joffrey, che disprezza la sua nascita illegittima quando Oberyn gliela presenta alle nozze.',
    },
  },
  ellTywin32: {
    character: 'tywin-lannister',
    type: { en: 'Hand of the King', it: 'Primo Cavaliere del re' },
    summary: {
      en: 'Cersei’s father, who is courteous to her when Oberyn introduces her at the wedding.',
      it: 'Il padre di Cersei, che è cortese con lei quando Oberyn gliela presenta alle nozze.',
    },
  },
  // Joffrey dies in "The Lion and the Rose" (32) (#2717).
  ellJoffrey32: {
    character: 'joffrey-baratheon',
    type: { en: 'Late king', it: 'Re defunto' },
    summary: {
      en: 'The king whose wedding she attends with Oberyn. Joffrey dies at the feast.',
      it: 'Il re alle cui nozze partecipa con Oberyn. Joffrey muore al banchetto.',
    },
  },
  // Joffrey is dead from 33, so the card is in the past.
  ellJoffreyDead: {
    character: 'joffrey-baratheon',
    type: { en: 'Late king', it: 'Re defunto' },
    summary: {
      en: 'The king whose wedding she attended with Oberyn. Joffrey died at the feast.',
      it: 'Il re alle cui nozze ha partecipato con Oberyn. Joffrey è morto al banchetto.',
    },
  },
  ellTywin33: {
    character: 'tywin-lannister',
    type: { en: 'Hand of the King', it: 'Primo Cavaliere del re' },
    summary: {
      en: 'The Hand, who walks in on her and Oberyn at the brothel and asks to speak with Oberyn alone. She leaves them.',
      it: 'Il Primo Cavaliere, che sorprende lei e Oberyn nel bordello e chiede di parlare da solo con Oberyn. Lei li lascia.',
    },
  },
  // Ellaria, the books: Tyrion VI (197)
  ellOlenna: {
    character: 'olenna-tyrell',
    type: { en: 'Lady who insults her', it: 'Lady che la insulta' },
    summary: {
      en: 'The Tyrells’ grandmother, who calls her Oberyn’s whore in the yard of the Red Keep.',
      it: 'La nonna dei Tyrell, che nel cortile della Fortezza Rossa le dà della sgualdrina di Oberyn.',
    },
  },
  // Ellaria, both media: Oberyn's death, 38 / 214
  ellOberynKilled: {
    character: 'oberyn-martell',
    type: { en: 'Paramour', it: 'Amante' },
    summary: {
      en: 'The Dornish prince she came to King’s Landing with. She watched the Mountain kill him in the trial by combat.',
      it: 'Il principe dorniano con cui è venuta ad Approdo del Re. Ha visto la Montagna ucciderlo nel processo per combattimento.',
    },
  },
  ellGregor: {
    character: 'gregor-clegane',
    type: { en: 'Oberyn’s killer', it: 'Uccisore di Oberyn' },
    summary: {
      en: 'The Mountain, Cersei’s champion, who killed Oberyn with his bare hands before her eyes.',
      it: 'La Montagna, campione di Cersei, che ha ucciso Oberyn a mani nude davanti ai suoi occhi.',
    },
  },
  ellTyrion: {
    character: 'tyrion-lannister',
    type: { en: 'Accused', it: 'Accusato' },
    summary: {
      en: 'Tywin’s son, accused of the king’s murder. Oberyn died fighting as his champion.',
      it: 'Il figlio di Tywin, accusato dell’omicidio del re. Oberyn è morto combattendo come suo campione.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Brienne, Pod and Jaime's road (#1767): stage 4's cards for Qyburn and
 * Steelshanks Walton. The show: "Two Swords" (31), where Qyburn fits
 * Jaime's golden hand, and "The Children" (40), where Cersei gives him the
 * Mountain. The books: Jaime VII (206), where the escort reaches King's
 * Landing (A Wiki of Ice and Fire's Qyburn page, cited to Chapter 62), and
 * Jaime IX (216), where Walton leaves for the Dreadfort.
 */
const road4 = {
  // Qyburn, the show
  qybJaime31: {
    character: 'jaime-lannister',
    type: { en: 'Patient', it: 'Paziente' },
    summary: {
      en: 'The Kingslayer, back in King’s Landing. Qyburn fits the golden hand Cersei had made for him.',
      it: 'Lo Sterminatore di re, tornato ad Approdo del Re. Qyburn gli applica la mano d’oro fatta fare da Cersei.',
    },
  },
  qybCersei31: {
    character: 'cersei-lannister',
    type: { en: 'Queen he serves', it: 'Regina che serve' },
    summary: {
      en: 'The queen, who had the golden hand made for Jaime. Qyburn asks after her health, and makes himself useful to her.',
      it: 'La regina, che ha fatto fare la mano d’oro per Jaime. Qyburn le chiede come sta, e si rende utile alla regina.',
    },
  },
  qybGregor40: {
    character: 'gregor-clegane',
    type: { en: 'Patient', it: 'Paziente' },
    summary: {
      en: 'The Mountain, his wounds festering from Oberyn’s poisoned spear. Pycelle gives him up for lost, but Qyburn says he can save him, though the cure may change him.',
      it: 'La Montagna, con le ferite in cancrena per la lancia avvelenata di Oberyn. Pycelle lo dà per spacciato, ma Qyburn dice di poterlo salvare, anche se la cura potrebbe cambiarlo.',
    },
  },
  qybPycelle40: {
    character: 'pycelle',
    type: { en: 'Rival', it: 'Rivale' },
    summary: {
      en: 'The Grand Maester, who scorns him as no maester at all. Cersei dismisses Pycelle and gives Qyburn his laboratory.',
      it: 'Il Gran Maestro, che disprezza Qyburn perché Qyburn non è nemmeno un maestro. Cersei congeda Pycelle e affida a Qyburn il laboratorio del Gran Maestro.',
    },
  },
  qybCersei40: {
    character: 'cersei-lannister',
    type: { en: 'Queen he serves', it: 'Regina che serve' },
    summary: {
      en: 'The queen, who trusts him with the Mountain’s life and tells him to come to her for anything he needs.',
      it: 'La regina, che gli affida la vita della Montagna e gli dice di rivolgersi a lei per qualunque cosa gli serva.',
    },
  },
  // Qyburn, the books: Jaime VII (206).
  qybJaime206: {
    character: 'jaime-lannister',
    type: { en: 'Patient', it: 'Paziente' },
    summary: {
      en: 'The Kingslayer, whose stump he tends on the road to King’s Landing. Qyburn keeps trying to win his favour, to Jaime’s irritation.',
      it: 'Lo Sterminatore di re, di cui cura il moncherino lungo la strada per Approdo del Re. Qyburn cerca di continuo di ingraziarselo, con fastidio di Jaime.',
    },
  },
  qybBrienne206: {
    character: 'brienne-of-tarth',
    type: { en: 'Fellow traveller', it: 'Compagna di viaggio' },
    summary: {
      en: 'The woman Jaime pulled from the bear pit, who rides to King’s Landing with them.',
      it: 'La donna che Jaime ha tirato fuori dalla fossa dell’orso, e che viaggia con loro fino ad Approdo del Re.',
    },
  },
  qybWalton206: {
    character: 'steelshanks-walton',
    type: { en: 'Escort captain', it: 'Capitano della scorta' },
    summary: {
      en: 'The captain of Jaime’s escort, who brings them all to King’s Landing.',
      it: 'Il capitano della scorta di Jaime, che li porta tutti ad Approdo del Re.',
    },
  },
  qybRoose206: {
    character: 'roose-bolton',
    type: { en: 'Lord he served', it: 'Lord che ha servito' },
    summary: {
      en: 'The northern lord who set him to tend Jaime’s stump at Harrenhal, then sent him with Jaime’s escort.',
      it: 'Il lord del Nord che a Harrenhal gli ha affidato le cure del moncherino di Jaime, e poi lo ha mandato con la scorta di Jaime.',
    },
  },
  // Steelshanks Walton, the books: Jaime VII (206) and IX (216).
  walJaime206: {
    character: 'jaime-lannister',
    type: { en: 'Man he escorted', it: 'Uomo che ha scortato' },
    summary: {
      en: 'The Kingslayer, whom he brings to King’s Landing with the Dreadfort men, after turning back to Harrenhal at Jaime’s threat.',
      it: 'Lo Sterminatore di re, che porta ad Approdo del Re con gli uomini di Forte Terrore, dopo essere tornato a Harrenhal sotto la minaccia di Jaime.',
    },
  },
  walBrienne206: {
    character: 'brienne-of-tarth',
    type: { en: 'Woman his men saved', it: 'Donna salvata dai suoi uomini' },
    summary: {
      en: 'The woman his men saved from the bear, who reaches King’s Landing with them. At the Red Keep, Jaime has her taken to a tower cell.',
      it: 'La donna che i suoi uomini hanno salvato dall’orso, e che arriva con loro ad Approdo del Re. Alla Fortezza Rossa Jaime la fa rinchiudere in una cella della torre.',
    },
  },
  walQyburn206: {
    character: 'qyburn',
    type: { en: 'Healer of the column', it: 'Guaritore della colonna' },
    summary: {
      en: 'The healer who rode with the escort to King’s Landing.',
      it: 'Il guaritore che ha viaggiato con la scorta fino ad Approdo del Re.',
    },
  },
  walRoose216: {
    character: 'roose-bolton',
    type: { en: 'Lord', it: 'Signore' },
    summary: {
      en: 'The lord he serves, now Warden of the North. Walton makes ready to leave King’s Landing and take him a girl the court presents as Arya Stark.',
      it: 'Il lord che serve, ora Protettore del Nord. Walton si prepara a lasciare Approdo del Re per portargli una ragazza che la corte presenta come Arya Stark.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Megga's and Alla's snapshots before the wedding, the same in both: Margaery
 * and Sansa from Sansa I (150), and Elinor from Sansa II (160), where the
 * cousins' ranks are told. Books only; the episodes only order them.
 */
const COUSINS_BEFORE_THE_WEDDING = [
  {
    episode: 22,
    chapter: 150,
    source: 'chapter',
    value: [kingsLanding.cousinMargaery, kingsLanding.cousinSansaMet],
  },
  {
    episode: 24,
    chapter: 160,
    source: 'chapter',
    value: [
      kingsLanding.cousinMargaery,
      kingsLanding.cousinSansaMet,
      kingsLanding.megElinor,
    ],
  },
] satisfies Timeline<Relationship[]>

/**
 * Stage 4 (#1770), Essos and Meereen: the cards of Missandei, Grey Worm,
 * Mero and Daario Naharis. The show: "Two Swords" (episode 31) to "The
 * Children" (40); Missandei and Grey Worm's lessons and the river are the
 * show's alone. The books: Daenerys V (chapter 201), the war council before
 * Meereen and Mero's attack, and Daenerys VI (215), Jorah's exile. The
 * books' Mero dies at 201; the show's died at 28.
 */
const essos4 = {
  // Missandei, the show
  misDaenerys31: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen she serves. On the road she tells Daenerys that Meereen would be wise to fear her coming.',
      it: 'La regina che serve. Lungo la strada dice a Daenerys che Meereen farebbe bene a temere il suo arrivo.',
    },
  },
  misDaenerys34: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen she serves. Grey Worm’s men stir up Meereen’s slaves, and the city falls to Daenerys.',
      it: 'La regina che serve. Gli uomini di Verme Grigio sollevano gli schiavi di Meereen, e la città cade nelle mani di Daenerys.',
    },
  },
  misGreyWorm34: {
    character: 'grey-worm',
    type: { en: 'Pupil', it: 'Allievo' },
    summary: {
      en: 'The Unsullied commander, to whom she teaches the Common Tongue. Grey Worm remembers only that he was born in the Summer Isles; Missandei remembers Naath burning when she was taken.',
      it: 'Il comandante degli Immacolati, a cui insegna la lingua comune. Verme Grigio ricorda solo di essere nato nelle Isole dell’Estate; Missandei ricorda Naath in fiamme quando è stata presa.',
    },
  },
  misGreyWorm38: {
    character: 'grey-worm',
    type: { en: 'Pupil', it: 'Allievo' },
    summary: {
      en: 'The Unsullied commander. He sees her bathing in the river and comes to apologise; Missandei tells him she is glad he saw her.',
      it: 'Il comandante degli Immacolati. Verme Grigio la vede fare il bagno nel fiume e poi viene a scusarsi; Missandei gli dice di essere contenta che l’abbia vista.',
    },
  },
  misDaenerys38: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen she serves. After Grey Worm sees Missandei bathing, Daenerys asks whether she has wondered about him, and Missandei admits she has.',
      it: 'La regina che serve. Dopo che Verme Grigio ha visto Missandei fare il bagno, Daenerys le chiede se si sia mai fatta domande su di lui, e Missandei ammette di sì.',
    },
  },
  misDaenerys40: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen she serves. Missandei translates for a goatherd who brings Daenerys the burned bones of his small daughter.',
      it: 'La regina che serve. Missandei traduce per un pastore di capre che porta a Daenerys le ossa bruciate della figlioletta.',
    },
  },
  misGreyWorm40: {
    character: 'grey-worm',
    type: { en: 'Pupil', it: 'Allievo' },
    summary: {
      en: 'The Unsullied commander. They meet the queen in private about her dragons, and Grey Worm reports that no one has seen Drogon for three days.',
      it: 'Il comandante degli Immacolati. Insieme incontrano la regina in privato per parlare dei draghi, e Verme Grigio riferisce che da tre giorni nessuno ha più visto Drogon.',
    },
  },
  // Missandei, the books
  misDaenerys201: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen she serves. Missandei is with her and Arstan in the camps outside Meereen when Mero attacks.',
      it: 'La regina che serve. Missandei è con lei e con Arstan negli accampamenti fuori Meereen quando Mero aggredisce la regina.',
    },
  },
  misBarristan201: {
    character: 'barristan-selmy',
    type: { en: 'Protector', it: 'Protettore' },
    summary: {
      en: 'The old squire Arstan, who strikes Mero down with only a staff and then tells the queen he is Ser Barristan Selmy.',
      it: 'Il vecchio scudiero Arstan, che abbatte Mero con il solo bastone e poi dice alla regina di essere ser Barristan Selmy.',
    },
  },
  misMero201: {
    character: 'mero',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'The captain of the Second Sons, who attacked the queen in the camps. Arstan struck him down with his staff, and Mero died.',
      it: 'Il capitano dei Secondi Figli, che ha aggredito la regina negli accampamenti. Arstan lo ha abbattuto con il bastone, e Mero è morto.',
    },
  },

  // Grey Worm, the show
  greDaario31: {
    character: 'daario-naharis',
    type: { en: 'Rival', it: 'Rivale' },
    summary: {
      en: 'The sellsword. They sit up all night, swords held out, to settle who rides beside the queen, until she sends them both to the rear.',
      it: 'Il mercenario. Passano la notte con le spade tese per decidere chi cavalcherà accanto alla regina, finché lei non li manda entrambi in coda.',
    },
  },
  greDaenerys31: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen he serves, who sends him and Daario to the rear for keeping her waiting.',
      it: 'La regina che serve, che manda lui e Daario in coda per averla fatta aspettare.',
    },
  },
  greDaenerys34: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen he serves. She sends him into Meereen dressed as a slave, with weapons for the slaves. They rise, and the city falls to her.',
      it: 'La regina che serve. Lo manda dentro Meereen vestito da schiavo, con armi per gli schiavi. Gli schiavi insorgono, e la città cade nelle mani di Daenerys.',
    },
  },
  greMissandei34: {
    character: 'missandei',
    type: { en: 'Teacher', it: 'Insegnante' },
    summary: {
      en: 'Daenerys’s interpreter, who teaches him the Common Tongue. Missandei remembers Naath burning; Grey Worm remembers only that he was born in the Summer Isles.',
      it: 'L’interprete di Daenerys, che gli insegna la lingua comune. Missandei ricorda Naath in fiamme; Verme Grigio ricorda solo di essere nato nelle Isole dell’Estate.',
    },
  },
  greMissandei38: {
    character: 'missandei',
    type: { en: 'Teacher', it: 'Insegnante' },
    summary: {
      en: 'Daenerys’s interpreter. He sees her bathing in the river and comes to apologise; Missandei tells him she is glad he saw her.',
      it: 'L’interprete di Daenerys. Verme Grigio la vede fare il bagno nel fiume e poi viene a scusarsi; Missandei gli dice di essere contenta che l’abbia vista.',
    },
  },
  greJorah38: {
    character: 'jorah-mormont',
    type: { en: 'Teacher', it: 'Maestro' },
    summary: {
      en: 'The knight who has taught him words of the Common Tongue. Daenerys banishes Jorah from Meereen for spying on her.',
      it: 'Il cavaliere che gli ha insegnato alcune parole della lingua comune. Daenerys bandisce Jorah da Meereen perché la spiava.',
    },
  },
  greDaenerys40: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen he serves. After a dragon burns a goatherd’s child, he tells her that no one has seen Drogon for three days.',
      it: 'La regina che serve. Dopo che un drago ha bruciato la figlia di un pastore di capre, Verme Grigio le riferisce che da tre giorni nessuno ha più visto Drogon.',
    },
  },
  // Grey Worm, the books
  greDaenerys201: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen who freed the Unsullied. At her war council before Meereen he says that with a ram they would break the gate or die; she will not throw their lives away.',
      it: 'La regina che ha liberato gli Immacolati. Al suo consiglio di guerra davanti a Meereen Verme Grigio dice che con un ariete abbatterebbero la porta o morirebbero; lei non vuole sprecare le loro vite.',
    },
  },
  greDaario201: {
    character: 'daario-naharis',
    type: { en: 'Fellow captain', it: 'Altro capitano' },
    summary: {
      en: 'The Tyroshi captain, who says boiling oil is a warm bath to the Unsullied. Grey Worm answers that it would blind and kill them.',
      it: 'Il capitano tyroshi, secondo cui per gli Immacolati l’olio bollente è un bagno caldo. Verme Grigio risponde che li accecherebbe e li ucciderebbe.',
    },
  },
  greJorah201: {
    character: 'jorah-mormont',
    type: { en: 'Teacher', it: 'Maestro' },
    summary: {
      en: 'The knight who taught him how to command.',
      it: 'Il cavaliere che gli ha insegnato a comandare.',
    },
  },

  // Mero, the books. He dies at his own pin.
  merDaenerys201: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen he attacked', it: 'Regina da lui aggredita' },
    summary: {
      en: 'The queen his company fought at Yunkai. He vanished in the fighting there, then attacked her in the camps outside Meereen, and died there.',
      it: 'La regina contro cui la sua compagnia ha combattuto a Yunkai. Mero è sparito durante i combattimenti, poi l’ha aggredita negli accampamenti fuori Meereen, e lì è morto.',
    },
  },
  merBarristan201: {
    character: 'barristan-selmy',
    type: { en: 'Killer', it: 'Uccisore' },
    summary: {
      en: 'The old squire at Daenerys’s side, who struck him down with only a staff and killed him. Then the squire gave his true name: Ser Barristan Selmy.',
      it: 'Il vecchio scudiero al fianco di Daenerys, che lo ha abbattuto e ucciso con il solo bastone. Poi lo scudiero ha detto il suo vero nome: ser Barristan Selmy.',
    },
  },

  // Daario Naharis, the show
  daaDaenerys31: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen he serves. After his contest with Grey Worm she sends them both to the rear. He brings her flowers, to show her the land ahead.',
      it: 'La regina che serve. Dopo la sua sfida con Verme Grigio, lei li manda entrambi in coda. Daario le porta dei fiori, per mostrarle la terra che hanno davanti.',
    },
  },
  daaGreyWorm31: {
    character: 'grey-worm',
    type: { en: 'Rival', it: 'Rivale' },
    summary: {
      en: 'The Unsullied commander. They sit up all night, swords held out, to settle who rides beside the queen, until she sends them both to the rear.',
      it: 'Il comandante degli Immacolati. Passano la notte con le spade tese per decidere chi cavalcherà accanto alla regina, finché lei non li manda entrambi in coda.',
    },
  },
  daaDaenerys33: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen he serves. He offers to be her champion against the rider from Meereen. She accepts, and he kills the man at once.',
      it: 'La regina che serve. Si offre come suo campione contro il cavaliere di Meereen. Lei accetta, e Daario lo uccide subito.',
    },
  },
  daaDaenerys35: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen he serves. He takes Meereen’s fleet without her orders, which annoys her.',
      it: 'La regina che serve. Si impadronisce della flotta di Meereen senza un ordine della regina, e questo la irrita.',
    },
  },
  daaDaenerys37: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen and lover', it: 'Regina e amante' },
    summary: {
      en: 'The queen he serves. He comes to her rooms complaining that he has no one to fight. She takes him to bed, then sends him with the Second Sons to Yunkai, where the masters have taken the city back.',
      it: 'La regina che serve. Daario va nelle stanze di lei a lamentarsi di non avere nessuno da combattere. Lei lo porta a letto, poi lo manda con i Secondi Figli a Yunkai, dove i padroni si sono ripresi la città.',
    },
  },
  daaJorah37: {
    character: 'jorah-mormont',
    type: { en: 'Rival', it: 'Rivale' },
    summary: {
      en: 'Daenerys’s knight. Leaving her rooms one morning, Daario lets Jorah know where he spent the night.',
      it: 'Il cavaliere di Daenerys. Una mattina, uscendo dalle stanze di lei, Daario fa capire a Jorah dove ha passato la notte.',
    },
  },
  daaJorah38: {
    character: 'jorah-mormont',
    type: { en: 'Rival', it: 'Rivale' },
    summary: {
      en: 'The knight Daario met leaving the queen’s rooms. A pardon from Robert shows that Jorah spied on her for Varys, and she banishes him from Meereen.',
      it: 'Il cavaliere che Daario ha incontrato uscendo dalle stanze della regina. Un perdono di Robert rivela che Jorah la spiava per Varys, e lei bandisce Jorah da Meereen.',
    },
  },
  // Daario Naharis, the books
  daaDaenerys201: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen he serves. He leads her van on the march to Meereen and brings her flowers every day.',
      it: 'La regina che serve. Guida l’avanguardia della regina nella marcia su Meereen e le porta fiori ogni giorno.',
    },
  },
  daaGreyWorm201: {
    character: 'grey-worm',
    type: { en: 'Fellow captain', it: 'Altro capitano' },
    summary: {
      en: 'An officer of the Unsullied. At the war council Daario says boiling oil is a warm bath to them; Grey Worm answers that it would blind and kill them.',
      it: 'Un ufficiale degli Immacolati. Al consiglio di guerra Daario dice che per loro l’olio bollente è un bagno caldo; Verme Grigio risponde che li accecherebbe e li ucciderebbe.',
    },
  },
  daaJorah201: {
    character: 'jorah-mormont',
    type: { en: 'Wary knight', it: 'Cavaliere diffidente' },
    summary: {
      en: 'The knight who warned Daenerys not to trust Daario.',
      it: 'Il cavaliere che ha detto a Daenerys di non fidarsi di Daario.',
    },
  },
  daaDaenerys215: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen he serves, who takes Meereen. He tells her she should have kept Jorah close or had him killed, not sent him away.',
      it: 'La regina che serve, che prende Meereen. Le dice che avrebbe dovuto tenere Jorah vicino a sé o farlo uccidere, non mandarlo via.',
    },
  },
  daaJorah215: {
    character: 'jorah-mormont',
    type: { en: 'Exiled knight', it: 'Cavaliere esiliato' },
    summary: {
      en: 'The knight Daenerys exiles. Daario tells her she should have kept Jorah close or killed him.',
      it: 'Il cavaliere che Daenerys esilia. Daario le dice che avrebbe dovuto tenere Jorah vicino a sé o ucciderlo.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Stage 4 (#1768), the Wall and beyond: the wildlings. The show: Tormund's
 * band south of the Wall (31), the attack on Castle Black (39) and Stannis's
 * charge (40). The books: the Thenns' attack (Jon VII, 199), the giant in the
 * tunnel (Jon VIII, 208), the parley and Stannis's charge (Jon X, 217) and
 * Dalla's death (Samwell IV, 219). The show's Styr, Val and Dalla are not
 * filed in the stage, and its Tormund is taken at Castle Black (39), where
 * the books' Tormund escapes Stannis's knights (217). Mag the Mighty's book
 * side opens in stage 3, at his gate (Jon II, 159).
 */
const wall4 = {
  // Tormund, the show
  toYgritte31: {
    character: 'ygritte',
    type: { en: 'Raider of his band', it: 'Predatrice della sua banda' },
    summary: {
      en: 'A raider of his band, whom he chides for not finishing Jon off.',
      it: 'Una predatrice della sua banda, che Tormund rimprovera per non aver finito Jon.',
    },
  },
  toJon39: {
    character: 'jon-snow',
    type: { en: 'Captor', it: 'Carceriere' },
    summary: {
      en: 'The crow who left them for the Watch. In the battle at Castle Black Jon brings Tormund down with crossbow bolts, and the Watch takes him prisoner.',
      it: 'Il corvo che li ha lasciati per i Guardiani della notte. Nella battaglia di Castello Nero Jon abbatte Tormund con le frecce di balestra, e i Guardiani della notte lo fanno prigioniero.',
    },
  },
  toYgritte39: {
    character: 'ygritte',
    type: { en: 'Raider of his band', it: 'Predatrice della sua banda' },
    summary: {
      en: 'A raider of his band, killed in the attack on Castle Black.',
      it: 'Una predatrice della sua banda, uccisa nell’attacco a Castello Nero.',
    },
  },
  toAlliser39: {
    character: 'alliser-thorne',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'The knight he duels on the walkways of Castle Black. Tormund wounds him badly.',
      it: 'Il cavaliere con cui si batte sui camminamenti di Castello Nero. Tormund lo ferisce gravemente.',
    },
  },
  toJon40: {
    character: 'jon-snow',
    type: { en: 'Captor', it: 'Carceriere' },
    summary: {
      en: 'The crow who took him prisoner. Tormund tells Jon that Ygritte loved Jon, and asks Jon to burn her in the true north.',
      it: 'Il corvo che lo ha fatto prigioniero. Secondo Tormund, Ygritte amava Jon, e Tormund chiede a Jon di bruciarla nel vero nord.',
    },
  },
  toAemon40: {
    character: 'aemon',
    type: { en: 'Maester', it: 'Maestro' },
    summary: {
      en: 'The blind maester who dresses his arrow wounds.',
      it: 'Il maestro cieco che gli cura le ferite di freccia.',
    },
  },
  toMance40: {
    character: 'mance-rayder',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The King-Beyond-the-Wall. The day after the battle, Stannis’s riders break his host and Mance surrenders.',
      it: 'Il Re oltre la Barriera. Il giorno dopo la battaglia i cavalieri di Stannis travolgono il suo esercito e Mance si arrende.',
    },
  },
  // Tormund, the books
  toYgritte199: {
    character: 'ygritte',
    type: { en: 'Spearwife of his band', it: 'Lancera della sua banda' },
    summary: {
      en: 'A spearwife who joined his band with Jon. She dies in the attack on Castle Black.',
      it: 'Una lancera che si è unita alla sua banda con Jon. Muore nell’attacco a Castello Nero.',
    },
  },
  toJon217: {
    character: 'jon-snow',
    type: { en: 'Crow', it: 'Corvo' },
    summary: {
      en: 'The crow who comes to parley for the Watch. Tormund greets him almost as a friend, takes him to Mance and defends Jon’s right to speak.',
      it: 'Il corvo che viene a trattare per i Guardiani della notte. Tormund lo accoglie quasi come un amico, lo porta da Mance e difende il diritto di Jon a parlare.',
    },
  },
  toMance217: {
    character: 'mance-rayder',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The King-Beyond-the-Wall, who threatens to have Tormund sound the Horn of Winter. When Stannis’s knights attack, Mance is taken.',
      it: 'Il Re oltre la Barriera, che minaccia di far suonare a Tormund il Corno dell’Inverno. Quando i cavalieri di Stannis attaccano, Mance viene catturato.',
    },
  },
  toStannis217: {
    character: 'stannis-baratheon',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'The king whose knights break Tormund’s spearmen from the flank. Tormund escapes them.',
      it: 'Il re i cui cavalieri travolgono di fianco i lancieri di Tormund. Tormund riesce a sfuggire.',
    },
  },
  // Fixes for ended plans
  toMance39: {
    character: 'mance-rayder',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The King-Beyond-the-Wall, whose host attacks the Wall from the north the night Tormund’s band strikes Castle Black from the south.',
      it: 'Il Re oltre la Barriera, il cui esercito attacca la Barriera da nord la notte in cui la banda di Tormund colpisce Castello Nero da sud.',
    },
  },
  toJon199: {
    character: 'jon-snow',
    type: { en: 'Crow', it: 'Corvo' },
    summary: {
      en: 'The crow who rode with his war band and went back to the Watch. Jon helps hold Castle Black against the Thenns.',
      it: 'Il corvo che ha viaggiato con la sua banda ed è tornato dai Guardiani della notte. Jon aiuta a difendere Castello Nero contro i Thenn.',
    },
  },
  maJon39: {
    character: 'jon-snow',
    type: { en: 'Deserter', it: 'Disertore' },
    summary: {
      en: 'The deserter who climbed the Wall with Tormund and went back to the Watch. Jon fights for Castle Black when the wildlings attack it.',
      it: 'Il disertore che ha scalato la Barriera con Tormund ed è tornato dai Guardiani della notte. Jon combatte per Castello Nero quando i bruti lo attaccano.',
    },
  },
  maJon199: {
    character: 'jon-snow',
    type: { en: 'Deserter', it: 'Disertore' },
    summary: {
      en: 'The deserter he questioned at the Fist, who climbed the Wall with the Magnar and went back to the Watch. Jon helps hold Castle Black against Styr.',
      it: 'Il disertore interrogato al Pugno, che ha scalato la Barriera con il Magnar ed è tornato dai Guardiani della notte. Jon aiuta a difendere Castello Nero contro Styr.',
    },
  },
  // Mance Rayder, the show
  maTormund39: {
    character: 'tormund',
    type: { en: 'War leader', it: 'Condottiero' },
    summary: {
      en: 'His lieutenant, who leads the attack on Castle Black from the south. The Watch takes Tormund prisoner.',
      it: 'Il suo luogotenente, che guida l’attacco a Castello Nero da sud. I Guardiani della notte fanno prigioniero Tormund.',
    },
  },
  maYgritte39: {
    character: 'ygritte',
    type: { en: 'Wildling of his host', it: 'Bruta del suo esercito' },
    summary: {
      en: 'The wildling girl who led Jon into his camp. She is killed in the attack on Castle Black.',
      it: 'La ragazza dei bruti che ha condotto Jon nel suo accampamento. Viene uccisa nell’attacco a Castello Nero.',
    },
  },
  maJon40: {
    character: 'jon-snow',
    type: { en: 'Envoy of the Watch', it: 'Inviato dei Guardiani della notte' },
    summary: {
      en: 'The crow who comes to parley after the battle and tells him that Ygritte is dead. Mance sees that Jon came to kill him, but Stannis’s riders strike first.',
      it: 'Il corvo che viene a trattare dopo la battaglia e gli dice che Ygritte è morta. Mance capisce che Jon è venuto per ucciderlo, ma i cavalieri di Stannis colpiscono per primi.',
    },
  },
  maStannis40: {
    character: 'stannis-baratheon',
    type: { en: 'King who takes him', it: 'Re che lo cattura' },
    summary: {
      en: 'The king whose riders break his host. Mance throws down his arms but will not kneel, and on Jon’s advice Stannis takes Mance prisoner.',
      it: 'Il re i cui cavalieri travolgono il suo esercito. Mance getta le armi ma non si inginocchia, e su consiglio di Jon Stannis fa prigioniero Mance.',
    },
  },
  maMag40: {
    character: 'mag-the-mighty',
    type: { en: 'Late king of the giants', it: 'Re dei giganti defunto' },
    summary: {
      en: 'The king of the giants, last of an ancient line, who died in the tunnel beneath the Wall. Mance and Jon drink to him.',
      it: 'Il re dei giganti, ultimo di una stirpe antichissima, morto nel tunnel sotto la Barriera. Mance e Jon brindano alla sua memoria.',
    },
  },
  maYgritte40: {
    character: 'ygritte',
    type: { en: 'Wildling of his host', it: 'Bruta del suo esercito' },
    summary: {
      en: 'The wildling girl who led Jon into his camp. She died in the battle at Castle Black, and Mance drinks to her with Jon.',
      it: 'La ragazza dei bruti che ha condotto Jon nel suo accampamento. È morta nella battaglia di Castello Nero, e Mance brinda a lei con Jon.',
    },
  },
  // Mance Rayder, the books
  maYgritte199: {
    character: 'ygritte',
    type: { en: 'Spearwife', it: 'Lancera' },
    summary: {
      en: 'The spearwife he sent to climb the Wall with Jon. She dies in the attack on Castle Black.',
      it: 'La lancera che ha mandato a scalare la Barriera con Jon. Muore nell’attacco a Castello Nero.',
    },
  },
  maStyr199: {
    character: 'styr',
    type: { en: 'Chief', it: 'Capo' },
    summary: {
      en: 'The Magnar of Thenn, whom he sent over the Wall. Styr dies leading the attack on Castle Black.',
      it: 'Il Magnar di Thenn, che ha mandato oltre la Barriera. Styr muore guidando l’attacco a Castello Nero.',
    },
  },
  maJon217: {
    character: 'jon-snow',
    type: { en: 'Envoy of the Watch', it: 'Inviato dei Guardiani della notte' },
    summary: {
      en: 'The crow sent to treat with him. Mance shows Jon the Horn of Winter and offers it for passage south of the Wall. During the parley Stannis’s knights attack.',
      it: 'Il corvo mandato a trattare con lui. Mance mostra a Jon il Corno dell’Inverno e glielo offre in cambio del passaggio a sud della Barriera. Durante il colloquio i cavalieri di Stannis attaccano.',
    },
  },
  maStannis217: {
    character: 'stannis-baratheon',
    type: { en: 'King who takes him', it: 'Re che lo cattura' },
    summary: {
      en: 'The king whose knights fall on his host from the east and take him.',
      it: 'Il re i cui cavalieri piombano da est sul suo esercito e lo catturano.',
    },
  },
  maDalla217: {
    character: 'dalla',
    type: { en: 'Wife', it: 'Moglie' },
    summary: {
      en: 'His wife, giving birth in his tent as Stannis’s knights attack.',
      it: 'Sua moglie, che partorisce nella tenda del re mentre i cavalieri di Stannis attaccano.',
    },
  },
  maVal217: {
    character: 'val',
    type: { en: 'Wife’s sister', it: 'Sorella della moglie' },
    summary: {
      en: 'His wife’s sister, who helps Dalla give birth.',
      it: 'La sorella di sua moglie, che aiuta Dalla a partorire.',
    },
  },
  maDalla219: {
    character: 'dalla',
    type: { en: 'Wife', it: 'Moglie' },
    summary: {
      en: 'His wife, who dies giving birth to their son.',
      it: 'Sua moglie, che muore dando alla luce il loro figlio.',
    },
  },
  maVal219: {
    character: 'val',
    type: { en: 'Wife’s sister', it: 'Sorella della moglie' },
    summary: {
      en: 'His wife’s sister, held at Castle Black. Jon will not let her bring the baby to Mance.',
      it: 'La sorella di sua moglie, tenuta a Castello Nero. Jon non le permette di portare il bambino da Mance.',
    },
  },
  maGilly219: {
    character: 'gilly',
    type: { en: 'Wet nurse', it: 'Balia' },
    summary: {
      en: 'The wildling woman at Castle Black who nurses his son.',
      it: 'La bruta di Castello Nero che allatta il figlio di Mance.',
    },
  },
  // Styr, the books
  stJon199: {
    character: 'jon-snow',
    type: { en: 'Deserter', it: 'Disertore' },
    summary: {
      en: 'The crow who fled his band. Jon helps hold Castle Black when Styr attacks it.',
      it: 'Il corvo fuggito dalla sua banda. Jon aiuta a difendere Castello Nero quando Styr lo attacca.',
    },
  },
  stNoye199: {
    character: 'donal-noye',
    type: { en: 'Killer', it: 'Assassino' },
    summary: {
      en: 'The armorer holding Castle Black. When Styr and his men climb the stair, Noye fires the kegs along it and brings the stair down on them, killing them.',
      it: 'L’armaiolo che tiene Castello Nero. Quando Styr e i suoi uomini salgono la scala, Noye dà fuoco ai barili lungo i gradini e fa crollare la scala su di loro, uccidendoli.',
    },
  },
  stYgritte199: {
    character: 'ygritte',
    type: { en: 'Raider of the party', it: 'Predatrice del gruppo' },
    summary: {
      en: 'The spearwife of his party. She dies in the same attack.',
      it: 'La lancera del suo gruppo. Muore nello stesso attacco.',
    },
  },
  // Val, the books
  vaDalla217: {
    character: 'dalla',
    type: { en: 'Sister', it: 'Sorella' },
    summary: {
      en: 'Her sister, whom she helps through childbirth in Mance’s tent as Stannis’s knights attack.',
      it: 'Sua sorella, che Val aiuta a partorire nella tenda di Mance mentre i cavalieri di Stannis attaccano.',
    },
  },
  vaMance217: {
    character: 'mance-rayder',
    type: { en: 'Sister’s husband', it: 'Marito della sorella' },
    summary: {
      en: 'Her sister’s husband, captured by Stannis’s knights during the battle.',
      it: 'Il marito di sua sorella, catturato dai cavalieri di Stannis durante la battaglia.',
    },
  },
  vaJon217: {
    character: 'jon-snow',
    type: { en: 'Crow', it: 'Corvo' },
    summary: {
      en: 'The crow who comes into Mance’s tent during the birth.',
      it: 'Il corvo che entra nella tenda di Mance durante il parto.',
    },
  },
  vaDalla219: {
    character: 'dalla',
    type: { en: 'Sister', it: 'Sorella' },
    summary: {
      en: 'Her sister, who died giving birth.',
      it: 'Sua sorella, morta di parto.',
    },
  },
  vaMance219: {
    character: 'mance-rayder',
    type: { en: 'Sister’s husband', it: 'Marito della sorella' },
    summary: {
      en: 'Her sister’s husband, held at Castle Black, whom only Maester Aemon may see.',
      it: 'Il marito di sua sorella, prigioniero a Castello Nero, che solo maestro Aemon può vedere.',
    },
  },
  vaJon219: {
    character: 'jon-snow',
    type: { en: 'Crow', it: 'Corvo' },
    summary: {
      en: 'The crow who tells her she may not bring her sister’s son to Mance.',
      it: 'Il corvo che le dice che non può portare da Mance il figlio di sua sorella.',
    },
  },
  vaGilly219: {
    character: 'gilly',
    type: { en: 'Wet nurse', it: 'Balia' },
    summary: {
      en: 'The woman who nurses her sister’s son.',
      it: 'La donna che allatta il figlio di sua sorella.',
    },
  },
  // Dalla, the books
  dlMance217: {
    character: 'mance-rayder',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'Her husband, captured by Stannis’s knights while she is giving birth.',
      it: 'Suo marito, catturato dai cavalieri di Stannis mentre lei partorisce.',
    },
  },
  dlVal217: {
    character: 'val',
    type: { en: 'Sister', it: 'Sorella' },
    summary: {
      en: 'Her sister, who helps her give birth.',
      it: 'Sua sorella, che la aiuta a partorire.',
    },
  },
  dlJon217: {
    character: 'jon-snow',
    type: { en: 'Crow', it: 'Corvo' },
    summary: {
      en: 'The crow who comes into the tent during the birth.',
      it: 'Il corvo che entra nella tenda durante il parto.',
    },
  },
  dlMance219: {
    character: 'mance-rayder',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'Her husband, a prisoner at Castle Black. She dies giving birth to his son.',
      it: 'Suo marito, prigioniero a Castello Nero. Dalla muore dando alla luce il figlio di Mance.',
    },
  },
  dlMance219B282: {
    character: 'mance-rayder',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'Her husband, then a prisoner at Castle Black. She died giving birth to his son.',
      it: 'Suo marito, allora prigioniero a Castello Nero. Dalla è morta dando alla luce il figlio di Mance.',
    },
  },
  dlVal219: {
    character: 'val',
    type: { en: 'Sister', it: 'Sorella' },
    summary: {
      en: 'Her sister, who wants to bring Dalla’s son to Mance.',
      it: 'Sua sorella, che vuole portare il figlio di Dalla da Mance.',
    },
  },
  dlGilly219: {
    character: 'gilly',
    type: { en: 'Wet nurse', it: 'Balia' },
    summary: {
      en: 'The wildling woman at Castle Black who nurses Dalla’s son.',
      it: 'La bruta di Castello Nero che allatta il figlio di Dalla.',
    },
  },
  // Mag the Mighty, the books
  mgMance159: {
    character: 'mance-rayder',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The King-Beyond-the-Wall, whose host he follows south at the head of the giants.',
      it: 'Il Re oltre la Barriera, di cui segue l’esercito verso sud alla testa dei giganti.',
    },
  },
  mgMance159B282: {
    character: 'mance-rayder',
    type: { en: 'Late king', it: 'Re defunto' },
    summary: {
      en: 'Mance Rayder, then King-Beyond-the-Wall, whose host he followed south at the head of the giants.',
      it: 'Mance Rayder, allora Re oltre la Barriera, di cui Mag ha seguito l’esercito verso sud alla testa dei giganti.',
    },
  },
  mgMance159B282B303: {
    character: 'mance-rayder',
    type: { en: 'Former King-Beyond-the-Wall', it: 'Ex Re oltre la Barriera' },
    summary: {
      en: 'Mance Rayder, then King-Beyond-the-Wall, whose host he followed south at the head of the giants.',
      it: 'Mance Rayder, allora Re oltre la Barriera, di cui Mag ha seguito l’esercito verso sud alla testa dei giganti.',
    },
  },
  mgTormund159: {
    character: 'tormund',
    type: { en: 'Wildling chief', it: 'Capo dei bruti' },
    summary: {
      en: 'The wildling chief who tells Jon the giant’s name.',
      it: 'Il capo dei bruti che dice a Jon il nome del gigante.',
    },
  },
  mgJon159: {
    character: 'jon-snow',
    type: { en: 'Crow', it: 'Corvo' },
    summary: {
      en: 'The crow riding with Tormund’s band, who sees him at the head of the giants.',
      it: 'Il corvo che viaggia con la banda di Tormund e lo vede alla testa dei giganti.',
    },
  },
  mgNoye208: {
    character: 'donal-noye',
    type: { en: 'Killer', it: 'Assassino' },
    summary: {
      en: 'The armorer who meets him in the tunnel beneath the Wall. Mag and Noye kill each other there.',
      it: 'L’armaiolo che lo affronta nel tunnel sotto la Barriera. Lì Mag e Noye si uccidono a vicenda.',
    },
  },
  mgJon208: {
    character: 'jon-snow',
    type: { en: 'Crow', it: 'Corvo' },
    summary: {
      en: 'The crow in command atop the Wall, who finds him dead in the tunnel beside Donal Noye.',
      it: 'Il corvo al comando in cima alla Barriera, che lo trova morto nel tunnel accanto a Donal Noye.',
    },
  },
  // Mag the Mighty, the show
  mgMance40: {
    character: 'mance-rayder',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The King-Beyond-the-Wall, who tells Jon after the battle that the giant who never came out of the tunnel was Mag the Mighty, king of the giants, and drinks to him.',
      it: 'Il Re oltre la Barriera, che dopo la battaglia dice a Jon che il gigante mai uscito dal tunnel era Mag il Possente, re dei giganti, e brinda alla sua memoria.',
    },
  },
  // Older stale cards (#2716): Mance dies in "The Wars to Come" (41).
  mgMance41: {
    character: 'mance-rayder',
    type: { en: 'Late king', it: 'Re defunto' },
    summary: {
      en: 'Mance Rayder, then King-Beyond-the-Wall, who told Jon after the battle that the giant who never came out of the tunnel was Mag the Mighty, king of the giants, and drank to him.',
      it: 'Mance Rayder, allora Re oltre la Barriera, che dopo la battaglia ha detto a Jon che il gigante mai uscito dal tunnel era Mag il Possente, re dei giganti, e ha brindato alla sua memoria.',
    },
  },
  mgGrenn40: {
    character: 'grenn',
    type: {
      en: 'Brother who held the gate',
      it: 'Confratello che teneva il cancello',
    },
    summary: {
      en: 'The brother who held the inner gate against him with a handful of men. Mag and Grenn both died there.',
      it: 'Il confratello che con pochi uomini gli ha tenuto testa al cancello interno. Lì sono morti sia Mag sia Grenn.',
    },
  },
  mgJon40: {
    character: 'jon-snow',
    type: { en: 'Crow', it: 'Corvo' },
    summary: {
      en: 'The crow who sent Grenn to hold the gate. Jon tells Mance how the giant died.',
      it: 'Il corvo che ha mandato Grenn a tenere il cancello. Jon racconta a Mance come è morto il gigante.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * The Dreadfort (#1769): Myranda's stage-4 cards, the show's alone. "The
 * Lion and the Rose" (32), the hunt, and "The Laws of Gods and Men" (36),
 * the raid. The girl they hunt is pending (#1788), so no card names her.
 */
const dreadfort4 = {
  myRamsay32: {
    character: 'ramsay-snow',
    type: { en: 'Lover', it: 'Amante' },
    summary: {
      en: 'Roose Bolton’s bastard, whose bed she shares. Jealous of another girl Ramsay has bedded, Myranda hunts the girl through the woods with him. Myranda’s arrow brings the girl down, and Ramsay’s dogs tear the girl apart.',
      it: 'Il bastardo di Roose Bolton, di cui divide il letto. Gelosa di un’altra ragazza che Ramsay si è portato a letto, Myranda le dà la caccia nei boschi insieme a lui. Myranda la ferisce con una freccia, e i cani di Ramsay sbranano la fuggitiva.',
    },
  },
  myTheon32: {
    character: 'theon-greyjoy',
    type: { en: 'Ramsay’s servant', it: 'Servo di Ramsay' },
    summary: {
      en: 'The captive, now Ramsay’s servant Reek, who limps after the hunt and watches the dogs kill the girl.',
      it: 'Il prigioniero, ora Reek, il servo di Ramsay, che arranca dietro la caccia e guarda i cani uccidere la fuggitiva.',
    },
  },
  myRamsay36: {
    character: 'ramsay-snow',
    type: { en: 'Lover', it: 'Amante' },
    summary: {
      en: 'Roose Bolton’s son, in bed with Myranda when the ironborn climb the Dreadfort’s walls to free Theon.',
      it: 'Il figlio di Roose Bolton, a letto con Myranda quando gli uomini di ferro scalano le mura di Forte Terrore per liberare Theon.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Winterfell (#1862), stage 5: Myranda, the show's alone, from "High
 * Sparrow" (43) to her death in "Mother's Mercy" (50); she keeps the cards
 * she dies with. A show entry is ordered at a Dance chapter its episode
 * lists, as `season-5.relationships.ts` explains. Facts from the Game of
 * Thrones Wiki's season-5 episode pages.
 */
const winterfell5 = {
  myrRamsay43: {
    character: 'ramsay-snow',
    type: { en: 'Lover', it: 'Amante' },
    summary: {
      en: 'Her lover, now at Winterfell, whom the Boltons mean to marry to Sansa Stark.',
      it: 'Il suo amante, ora a Grande Inverno, che i Bolton vogliono far sposare con Sansa Stark.',
    },
  },
  myrSansa43: {
    character: 'sansa-stark',
    type: { en: 'Rival', it: 'Rivale' },
    summary: {
      en: 'The Stark girl brought to Winterfell to marry Ramsay. Myranda watches her arrive with jealousy.',
      it: 'La ragazza Stark portata a Grande Inverno per sposare Ramsay. Myranda la guarda arrivare con gelosia.',
    },
  },
  myrRamsay45: {
    character: 'ramsay-snow',
    type: { en: 'Lover', it: 'Amante' },
    summary: {
      en: 'Her lover, who once promised to marry her. When she says she might marry too, he tells her she is his and warns her not to bore him.',
      it: 'Il suo amante, che un tempo le aveva promesso di sposarla. Quando lei dice che potrebbe sposarsi anche lei, lui le dice che gli appartiene e la avverte di non annoiarlo.',
    },
  },
  myrSansa45: {
    character: 'sansa-stark',
    type: { en: 'Rival', it: 'Rivale' },
    summary: {
      en: 'Ramsay’s betrothed, whom Myranda draws in with talk of Catelyn’s death and leads to the kennels to see Reek.',
      it: 'La promessa sposa di Ramsay, che Myranda avvicina parlandole della morte di Catelyn e porta ai canili a vedere Reek.',
    },
  },
  myrTheon45: {
    character: 'theon-greyjoy',
    type: { en: 'Ramsay’s servant', it: 'Servo di Ramsay' },
    summary: {
      en: 'Reek, asleep in a kennel when Myranda shows him to Sansa.',
      it: 'Reek, che Myranda mostra a Sansa mentre Reek dorme in un canile.',
    },
  },
  myrSansa46: {
    character: 'sansa-stark',
    type: { en: 'Rival', it: 'Rivale' },
    summary: {
      en: 'Ramsay’s bride, whom Myranda bathes for the wedding while telling her of the girls Ramsay tired of. Sansa asks how long Myranda has loved Ramsay, and sends her away.',
      it: 'La sposa di Ramsay, a cui Myranda fa il bagno prima delle nozze raccontandole delle ragazze di cui Ramsay si è stancato. Sansa le chiede da quanto ami Ramsay e la manda via.',
    },
  },
  myrSansa50: {
    character: 'sansa-stark',
    type: { en: 'Rival', it: 'Rivale' },
    summary: {
      en: 'Ramsay’s wife, whom Myranda stops on the walls with a bow and threatens.',
      it: 'La moglie di Ramsay, che Myranda ferma sulle mura con l’arco e minaccia.',
    },
  },
  myrTheon50: {
    character: 'theon-greyjoy',
    type: { en: 'Ramsay’s servant', it: 'Servo di Ramsay' },
    summary: {
      en: 'Reek, who spoils Myranda’s shot at Sansa and throws Myranda from the walls to her death.',
      it: 'Reek, che fa mancare a Myranda il tiro contro Sansa e getta Myranda dalle mura, uccidendola.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * King's Landing (#1858), stage 5: Olenna and Qyburn through season 5
 * (episodes 41–50) and A Feast for Crows (chapters 226–271). The books'
 * Mountain dies in the black cells by Cersei IV (243), where his skull goes
 * to Dorne. Facts from the Game of Thrones Wiki's season-5 episode pages and
 * A Wiki of Ice and Fire's Feast chapters 3, 7, 12, 17, 32, 39 and 43.
 */
const kingsLanding5 = {
  // Olenna, the show.
  oleMargaery43: {
    character: 'margaery-tyrell',
    type: { en: 'Granddaughter', it: 'Nipote' },
    summary: {
      en: 'Her granddaughter, now queen as Tommen’s wife.',
      it: 'La nipote, ora regina come moglie di Tommen.',
    },
  },
  oleTommen43: {
    character: 'tommen-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The boy king, now Margaery’s husband.',
      it: 'Il giovane re, ora marito di Margaery.',
    },
  },
  oleLoras46: {
    character: 'loras-tyrell',
    type: { en: 'Grandson', it: 'Nipote' },
    summary: {
      en: 'Her grandson, held by the Faith. She comes back to the capital to free him, but he is sent to trial.',
      it: 'Il nipote, prigioniero della Fede. Lei torna nella capitale per farlo liberare, ma lui viene mandato a processo.',
    },
  },
  oleMargaery46: {
    character: 'margaery-tyrell',
    type: { en: 'Granddaughter', it: 'Nipote' },
    summary: {
      en: 'Her granddaughter, taken by the Faith for bearing false witness at Loras’s hearing.',
      it: 'La nipote, arrestata dalla Fede per falsa testimonianza all’udienza di Loras.',
    },
  },
  oleCersei46: {
    character: 'cersei-lannister',
    type: { en: 'Queen mother', it: 'Regina madre' },
    summary: {
      en: 'The queen mother, who denies any part in Loras’s arrest. Olenna warns her that the Tyrells feed the city, and sees Cersei’s barely hidden glee when Margaery is taken.',
      it: 'La regina madre, che nega ogni ruolo nell’arresto di Loras. Olenna la avverte che sono i Tyrell a sfamare la città, e quando Margaery viene arrestata vede la gioia malcelata di Cersei.',
    },
  },
  oleHighSparrow47: {
    character: 'high-sparrow',
    type: { en: 'High Septon', it: 'Alto Septon' },
    summary: {
      en: 'The High Septon, who will not free her grandchildren. He turns down her gold and does not fear her threat to stop the food from the Reach.',
      it: 'L’Alto Septon, che non libera i nipoti di Olenna. Rifiuta l’oro che Olenna gli offre e non teme la minaccia di fermare il cibo dell’Altopiano.',
    },
  },
  // Olenna, the books.
  oleCersei233: {
    character: 'cersei-lannister',
    type: { en: 'Queen regent', it: 'Regina reggente' },
    summary: {
      en: 'The queen regent, who gives the post of master of coin to Gyles Rosby instead of Garth. At the funeral Olenna remarks on the stench of Tywin’s body, and will not leave until Margaery weds Tommen.',
      it: 'La regina reggente, che dà il posto di maestro del conio a Gyles Rosby invece che a Garth. Al funerale Olenna commenta il fetore della salma di Tywin, e non partirà finché Margaery non avrà sposato Tommen.',
    },
  },
  oleMargaery233: {
    character: 'margaery-tyrell',
    type: { en: 'Granddaughter', it: 'Nipote' },
    summary: {
      en: 'Her granddaughter, Joffrey’s widow, promised to Tommen.',
      it: 'La nipote, vedova di Joffrey, promessa a Tommen.',
    },
  },
  oleMargaery238: {
    character: 'margaery-tyrell',
    type: { en: 'Granddaughter', it: 'Nipote' },
    summary: {
      en: 'Her granddaughter, now queen as Tommen’s wife.',
      it: 'La nipote, ora regina come moglie di Tommen.',
    },
  },
  oleCersei238: {
    character: 'cersei-lannister',
    type: { en: 'Queen regent', it: 'Regina reggente' },
    summary: {
      en: 'The queen regent, who agreed to let Margaery and Tommen share a bed on the wedding night only.',
      it: 'La regina reggente, che ha concesso a Margaery e Tommen di dormire insieme solo la prima notte di nozze.',
    },
  },
  oleMargaery269: {
    character: 'margaery-tyrell',
    type: { en: 'Granddaughter', it: 'Nipote' },
    summary: {
      en: 'Her granddaughter, Tommen’s queen, held by the Faith for adultery and treason.',
      it: 'La nipote, regina di Tommen, prigioniera della Fede per adulterio e tradimento.',
    },
  },
  // Qyburn, the show.
  qybCersei42: {
    character: 'cersei-lannister',
    type: { en: 'Queen he serves', it: 'Regina che serve' },
    summary: {
      en: 'The queen mother, who has the king name him master of whisperers. He asks to keep a dwarf’s head a bounty hunter brought her.',
      it: 'La regina madre, che lo fa nominare dal re maestro dei sussurri. Lui le chiede di tenere la testa di un nano che un cacciatore di taglie le ha portato.',
    },
  },
  qybPycelle42: {
    character: 'pycelle',
    type: { en: 'Rival', it: 'Rivale' },
    summary: {
      en: 'The Grand Maester, outraged to see a man thrown out of the Citadel on the small council.',
      it: 'Il Gran Maestro, indignato nel vedere nel concilio ristretto un uomo cacciato dalla Cittadella.',
    },
  },
  qybCersei48: {
    character: 'cersei-lannister',
    type: { en: 'Queen he serves', it: 'Regina che serve' },
    summary: {
      en: 'The queen mother, held by the Faith. He visits her cell to tell her the charges, and that the work goes on.',
      it: 'La regina madre, prigioniera della Fede. Lui va a trovarla in cella per dirle di cosa è accusata, e che il lavoro continua.',
    },
  },
  qybKevan48: {
    character: 'kevan-lannister',
    type: { en: 'Hand of the King', it: 'Primo Cavaliere del re' },
    summary: {
      en: 'Cersei’s uncle, summoned back by Pycelle as Hand. Kevan will not visit her cell.',
      it: 'Lo zio di Cersei, richiamato da Pycelle come Primo Cavaliere. Kevan non va a trovarla in cella.',
    },
  },
  qybTommen48: {
    character: 'tommen-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The young king, who shuts himself away and will not eat.',
      it: 'Il giovane re, che si chiude in camera e non mangia.',
    },
  },
  qybCersei50: {
    character: 'cersei-lannister',
    type: { en: 'Queen he serves', it: 'Regina che serve' },
    summary: {
      en: 'The queen mother, whom he waits for at the Red Keep after her walk. He covers her with a cloak and presents a huge new knight of the Kingsguard, sworn to silence, who carries her inside.',
      it: 'La regina madre, che lui aspetta alla Fortezza Rossa dopo la camminata. La copre con un mantello e le presenta un enorme nuovo cavaliere della Guardia reale, votato al silenzio, che la porta dentro in braccio.',
    },
  },
  // Qyburn, the books.
  qybCersei229: {
    character: 'cersei-lannister',
    type: { en: 'Queen he serves', it: 'Regina che serve' },
    summary: {
      en: 'The queen regent, who has him take the quarrel from her father’s body and ready it for the silent sisters.',
      it: 'La regina reggente, che gli fa estrarre il dardo dal corpo del padre e preparare la salma per le sorelle silenziose.',
    },
  },
  qybCersei233: {
    character: 'cersei-lannister',
    type: { en: 'Queen he serves', it: 'Regina che serve' },
    summary: {
      en: 'The queen regent, to whom he brings a gold coin of the Reach found in the cell of the missing gaoler.',
      it: 'La regina reggente, a cui porta una moneta d’oro dell’Altopiano trovata nella cella del carceriere scomparso.',
    },
  },
  qybGregor233: {
    character: 'gregor-clegane',
    type: { en: 'Subject', it: 'Soggetto' },
    summary: {
      en: 'The Mountain, dying in the black cells. Cersei lets Qyburn work on Gregor, as long as she gets the head when Gregor dies.',
      it: 'La Montagna, morente nelle celle nere. Cersei permette a Qyburn di fare esperimenti su Gregor, purché alla fine le porti la testa.',
    },
  },
  qybCersei243: {
    character: 'cersei-lannister',
    type: { en: 'Queen he serves', it: 'Regina che serve' },
    summary: {
      en: 'The queen regent, who makes him a lord and her master of whisperers. He readies a skull in an ebony box for Dorne.',
      it: 'La regina reggente, che lo nomina lord e maestro dei sussurri. Lui prepara un teschio in una scatola d’ebano per Dorne.',
    },
  },
  qybPycelle243: {
    character: 'pycelle',
    type: { en: 'Rival', it: 'Rivale' },
    summary: {
      en: 'The Grand Maester, near apoplexy to see Qyburn raised to lord and seated in Varys’s place.',
      it: 'Il Gran Maestro, furibondo nel vedere Qyburn nominato lord e seduto al posto di Varys.',
    },
  },
  // Older stale cards (#2720): the books’ card from qybPycelle326.
  qybPycelle344: {
    character: 'pycelle',
    type: { en: 'Rival', it: 'Rivale' },
    summary: {
      en: 'Pycelle, then Grand Maester, who governed the realm with Harys Swyft after Cersei’s fall. Their council dropped Qyburn, though Qyburn still runs the whisperers.',
      it: 'Pycelle, allora Gran Maestro, che ha governato il regno con Harys Swyft dopo la caduta di Cersei. Il loro concilio ha estromesso Qyburn, che però dirige ancora i sussurratori.',
    },
  },
  qybGregor243: {
    character: 'gregor-clegane',
    type: { en: 'Subject', it: 'Soggetto' },
    summary: {
      en: 'The Mountain, who has died in the black cells, where Cersei let Qyburn work on Gregor.',
      it: 'La Montagna, morto nelle celle nere, dove Cersei ha lasciato che Qyburn facesse esperimenti su Gregor.',
    },
  },
  qybFalyse258: {
    character: 'falyse-stokeworth',
    type: { en: 'Prisoner', it: 'Prigioniera' },
    summary: {
      en: 'Lady Falyse, whom the queen hands over to Qyburn for the black cells.',
      it: 'Lady Falyse, che la regina consegna a Qyburn per le celle nere.',
    },
  },
  qybCersei258: {
    character: 'cersei-lannister',
    type: { en: 'Queen he serves', it: 'Regina che serve' },
    summary: {
      en: 'The queen regent. Qyburn tells her he has a champion ready should Loras fall, though her smiths doubt any man could bear the armour.',
      it: 'La regina reggente. Qyburn le dice di avere pronto un campione nel caso Loras cada, anche se i fabbri della regina dubitano che un uomo possa portarne l’armatura.',
    },
  },
  qybBlueBard265: {
    character: 'blue-bard',
    type: { en: 'Prisoner', it: 'Prigioniero' },
    summary: {
      en: 'Margaery’s singer, whom he tortures in the black cells until the Blue Bard says what the queen wants.',
      it: 'Il cantore di Margaery, che lui tortura nelle celle nere finché il Bardo Blu non dice ciò che vuole la regina.',
    },
  },
  qybCersei269: {
    character: 'cersei-lannister',
    type: { en: 'Queen he serves', it: 'Regina che serve' },
    summary: {
      en: 'The queen regent, held by the Faith. He visits her cell, tells her who governs now and writes her plea to Jaime.',
      it: 'La regina reggente, prigioniera della Fede. Lui va a trovarla in cella, le dice chi governa ora e scrive per lei la supplica a Jaime.',
    },
  },
  // Older stale cards (#2720): the books’ card from qybCersei269.
  qybCersei326: {
    character: 'cersei-lannister',
    type: { en: 'Queen he serves', it: 'Regina che serve' },
    summary: {
      en: 'Cersei, then queen regent, whom he visited in her cell while the Faith held her. He told her who governed and wrote her plea to Jaime.',
      it: 'Cersei, allora regina reggente, che Qyburn è andato a trovare in cella mentre era prigioniera della Fede. Le ha detto chi governava e ha scritto per lei la supplica a Jaime.',
    },
  },
  qybBlueBard269: {
    character: 'blue-bard',
    type: { en: 'Prisoner', it: 'Prigioniero' },
    summary: {
      en: 'Margaery’s singer, whom he hands over to the High Septon. Under the Faith’s questioning the Blue Bard keeps to the tale Qyburn taught.',
      it: 'Il cantore di Margaery, che lui consegna all’Alto Septon. Interrogato dalla Fede, il Bardo Blu ripete la storia imparata da Qyburn.',
    },
  },
  qybPycelle269: {
    character: 'pycelle',
    type: { en: 'Rival', it: 'Rivale' },
    summary: {
      en: 'The Grand Maester, who governs the realm with Harys Swyft after Cersei’s fall. Their council drops Qyburn, though Qyburn still runs the whisperers for them.',
      it: 'Il Gran Maestro, che governa il regno con Harys Swyft dopo la caduta di Cersei. Il loro concilio estromette Qyburn, che però per loro dirige ancora i sussurratori.',
    },
  },
  // Present states (#2726), Cersei I (326): Kevan governs as Lord Regent.
  qybPycelle326: {
    character: 'pycelle',
    type: { en: 'Rival', it: 'Rivale' },
    summary: {
      en: 'The Grand Maester, who governed the realm with Harys Swyft after Cersei’s fall. Their council dropped Qyburn, though Qyburn still runs the whisperers.',
      it: 'Il Gran Maestro, che ha governato il regno con Harys Swyft dopo la caduta di Cersei. Il loro concilio ha estromesso Qyburn, che però dirige ancora i sussurratori.',
    },
  },
  oleLoras44: {
    character: 'loras-tyrell',
    type: { en: 'Grandson', it: 'Nipote' },
    summary: {
      en: 'Her grandson, arrested by the Faith Militant. Margaery sets out to bring Olenna back to the capital.',
      it: 'Il nipote, arrestato dal Credo Militante. Margaery parte per riportare Olenna nella capitale.',
    },
  },
  oleCersei47: {
    character: 'cersei-lannister',
    type: { en: 'Queen mother', it: 'Regina madre' },
    summary: {
      en: 'The queen mother, who denied any part in Loras’s arrest. Now the Faith holds Cersei in a cell too.',
      it: 'La regina madre, che ha negato ogni ruolo nell’arresto di Loras. Ora anche Cersei è chiusa in una cella dalla Fede.',
    },
  },
  oleCersei50: {
    character: 'cersei-lannister',
    type: { en: 'Queen mother', it: 'Regina madre' },
    summary: {
      en: 'The queen mother, back in the Red Keep after her walk of atonement through the city, to await her trial.',
      it: 'La regina madre, tornata alla Fortezza Rossa dopo la camminata dell’espiazione per la città, in attesa del processo.',
    },
  },
  oleCersei269: {
    character: 'cersei-lannister',
    type: { en: 'Queen regent', it: 'Regina reggente' },
    summary: {
      en: 'The queen regent, now held by the Faith herself, soon after Margaery.',
      it: 'La regina reggente, ora anche lei prigioniera della Fede, poco dopo Margaery.',
    },
  },
  qybCersei47: {
    character: 'cersei-lannister',
    type: { en: 'Queen he serves', it: 'Regina che serve' },
    summary: {
      en: 'The queen mother who made him master of whisperers, now held in a cell of the Great Sept.',
      it: 'La regina madre che lo ha nominato maestro dei sussurri, ora chiusa in una cella del Grande Tempio.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Stage 5, Dorne (#1859): Ellaria Sand, the show only, from "The House of
 * Black and White" (42) to "Mother's Mercy" (50). A Feast for Crows only
 * mentions her, so her book page keeps its stage-4 cards. Each entry is
 * ordered by the chapter its episode adapts, as `season-5.relationships.ts`
 * explains.
 */
const dorne5 = {
  ellMyrcella42: {
    character: 'myrcella-baratheon',
    type: { en: 'Cersei’s daughter', it: 'Figlia di Cersei' },
    summary: {
      en: 'Cersei’s daughter, living at the Water Gardens. Ellaria asks Prince Doran for the girl, to send Cersei a finger at a time, and Doran refuses.',
      it: 'La figlia di Cersei, che vive ai Giardini dell’Acqua. Ellaria chiede la ragazza al principe Doran, per mandarla a Cersei un dito alla volta, e Doran rifiuta.',
    },
  },
  ellObara44: {
    character: 'obara-sand',
    type: { en: 'Oberyn’s daughter', it: 'Figlia di Oberyn' },
    summary: {
      en: 'Oberyn’s eldest daughter. Ellaria asks the Sand Snakes to choose war over Doran’s peace, and Obara answers that the choice was made long ago.',
      it: 'La figlia maggiore di Oberyn. Ellaria chiede alle Serpi delle Sabbie di scegliere la guerra invece della pace di Doran, e Obara risponde di aver scelto molto tempo fa.',
    },
  },
  ellDoran44: {
    character: 'doran-martell',
    type: { en: 'Prince of Dorne', it: 'Principe di Dorne' },
    summary: {
      en: 'Oberyn’s brother, who would not give Myrcella to Ellaria. Ellaria tells the Sand Snakes that Doran will weep for Oberyn and do nothing else.',
      it: 'Il fratello di Oberyn, che ha negato Myrcella a Ellaria. Ellaria dice alle Serpi delle Sabbie che Doran piangerà Oberyn e non farà altro.',
    },
  },
  ellMyrcella44: {
    character: 'myrcella-baratheon',
    type: { en: 'Cersei’s daughter', it: 'Figlia di Cersei' },
    summary: {
      en: 'Cersei’s daughter, in Doran’s keeping. Ellaria means to use Myrcella to start a war, before Jaime can take the girl home.',
      it: 'La figlia di Cersei, nelle mani di Doran. Ellaria vuole servirsi di Myrcella per scatenare una guerra, prima che Jaime riporti la ragazza a casa.',
    },
  },
  ellJaime44: {
    character: 'jaime-lannister',
    type: { en: 'Lannister in Dorne', it: 'Lannister a Dorne' },
    summary: {
      en: 'Cersei’s brother, smuggled into Dorne, as a ship’s captain told Obara. Ellaria is sure that Jaime has come for Myrcella.',
      it: 'Il fratello di Cersei, portato di nascosto a Dorne, come un capitano di nave ha detto a Obara. Ellaria è certa che Jaime sia venuto per Myrcella.',
    },
  },
  ellMyrcella46: {
    character: 'myrcella-baratheon',
    type: { en: 'Cersei’s daughter', it: 'Figlia di Cersei' },
    summary: {
      en: 'Cersei’s daughter. Ellaria sends the Sand Snakes to seize Myrcella in the Water Gardens, and Areo’s guards stop them.',
      it: 'La figlia di Cersei. Ellaria manda le Serpi delle Sabbie a prendere Myrcella nei Giardini dell’Acqua, e le guardie di Areo le fermano.',
    },
  },
  ellObara46: {
    character: 'obara-sand',
    type: { en: 'Oberyn’s daughter', it: 'Figlia di Oberyn' },
    summary: {
      en: 'Oberyn’s eldest daughter, who fights Jaime for Myrcella. Areo’s guards take Obara and Ellaria.',
      it: 'La figlia maggiore di Oberyn, che combatte contro Jaime per Myrcella. Le guardie di Areo arrestano Obara ed Ellaria.',
    },
  },
  ellAreo46: {
    character: 'areo-hotah',
    type: { en: 'Captor', it: 'Carceriere' },
    summary: {
      en: 'Prince Doran’s captain. Areo barred Ellaria’s way to the prince, and now takes Ellaria and the Sand Snakes in the Water Gardens.',
      it: 'Il capitano del principe Doran. Areo ha sbarrato la strada a Ellaria verso il principe, e ora arresta Ellaria e le Serpi delle Sabbie nei Giardini dell’Acqua.',
    },
  },
  ellJaime46: {
    character: 'jaime-lannister',
    type: { en: 'Lannister in Dorne', it: 'Lannister a Dorne' },
    summary: {
      en: 'Cersei’s brother, who reaches Myrcella first and is taken with the Sand Snakes.',
      it: 'Il fratello di Cersei, che arriva per primo da Myrcella e viene arrestato con le Serpi delle Sabbie.',
    },
  },
  // Myrcella leaves Dorne in "Mother’s Mercy" (50) (#2718).
  ellDoran50: {
    character: 'doran-martell',
    type: { en: 'Prince of Dorne', it: 'Principe di Dorne' },
    summary: {
      en: 'Oberyn’s brother, who drank to King Tommen and let Myrcella leave for home. Ellaria called Doran spineless. In the courtyard she had to swear Doran allegiance or die, and knelt.',
      it: 'Il fratello di Oberyn, che ha brindato a re Tommen e ha lasciato partire Myrcella verso casa. Ellaria ha accusato Doran di non avere spina dorsale. Nel cortile Ellaria ha dovuto giurare fedeltà a Doran o morire, e si è inginocchiata.',
    },
  },
  ellDoran49: {
    character: 'doran-martell',
    type: { en: 'Prince of Dorne', it: 'Principe di Dorne' },
    summary: {
      en: 'Oberyn’s brother, who drinks to King Tommen and sends Myrcella home. Ellaria calls Doran spineless. In the courtyard she must swear Doran allegiance or die, and kneels.',
      it: 'Il fratello di Oberyn, che brinda a re Tommen e rimanda a casa Myrcella. Ellaria accusa Doran di non avere spina dorsale. Nel cortile deve giurare fedeltà a Doran o morire, e si inginocchia.',
    },
  },
  ellJaime49: {
    character: 'jaime-lannister',
    type: { en: 'Myrcella’s father', it: 'Padre di Myrcella' },
    summary: {
      en: 'Myrcella’s father, as Ellaria knows. Ellaria tells Jaime that Myrcella had no part in Oberyn’s death, and perhaps neither did Jaime.',
      it: 'Il padre di Myrcella, come Ellaria sa. Ellaria dice a Jaime che Myrcella non ha avuto parte nella morte di Oberyn, e forse neanche Jaime.',
    },
  },
  ellMyrcella49: {
    character: 'myrcella-baratheon',
    type: { en: 'Cersei’s daughter', it: 'Figlia di Cersei' },
    summary: {
      en: 'Cersei’s daughter, whom Doran sends home with Trystane.',
      it: 'La figlia di Cersei, che Doran rimanda a casa con Trystane.',
    },
  },
  ellObara49: {
    character: 'obara-sand',
    type: { en: 'Oberyn’s daughter', it: 'Figlia di Oberyn' },
    summary: {
      en: 'Oberyn’s eldest daughter, brought from the cells before Doran with Ellaria.',
      it: 'La figlia maggiore di Oberyn, portata dalle celle davanti a Doran insieme a Ellaria.',
    },
  },
  ellMyrcella50: {
    character: 'myrcella-baratheon',
    type: { en: 'Cersei’s daughter', it: 'Figlia di Cersei' },
    summary: {
      en: 'Cersei’s daughter. At the harbour Ellaria kisses Myrcella goodbye with poisoned lips. On the ship the girl dies in Jaime’s arms, and Ellaria takes the antidote.',
      it: 'La figlia di Cersei. Al porto Ellaria dà a Myrcella un bacio d’addio con le labbra avvelenate. Sulla nave la ragazza muore tra le braccia di Jaime, ed Ellaria prende l’antidoto.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Stage 5, the Wall (#1861): Jon's command, Stannis's household and the
 * march, Hardhome and the mutiny in the show (episodes 41-50); Sam's
 * voyage with Gilly and Aemon to Oldtown in the books (A Feast for Crows,
 * chapters 231-271). A show entry's chapter only orders it: the chapter its
 * episode adapts (41: 282, 42: 223, 43: 279, 44: 231, 45: 325, 47: 261,
 * 48: 341, 49: 321, 50: 341). A book entry's episode only orders it: the
 * episode that adapts its chapter (231: 42, 241: 43, 260: 48, 261: 47,
 * 271: 50; 252, which episode 42 also lists, is ordered
 * with 241 at 43). Jon's command,
 * Hardhome, Stannis's march, Shireen and the mutiny are A Dance with
 * Dragons' in the books, so no book card tells them.
 */
const wall5 = {
  // Older stale cards (#2716): Mance dies in "The Wars to Come" (41).
  toMance41: {
    character: 'mance-rayder',
    type: { en: 'Late king', it: 'Re defunto' },
    summary: {
      en: 'Mance Rayder, then King-Beyond-the-Wall. Stannis has Mance burned for refusing to kneel, and an arrow from Jon ends it.',
      it: 'Mance Rayder, allora Re oltre la Barriera. Stannis fa bruciare Mance perché rifiuta di inginocchiarsi, e una freccia di Jon pone fine a tutto.',
    },
  },
  toJon45: {
    character: 'jon-snow',
    type: { en: 'Ally', it: 'Alleato' },
    summary: {
      en: 'The Lord Commander, who unlocks his chains and asks him to bring the free folk south to fight the White Walkers. Tormund agrees, if Jon comes with him.',
      it: 'Il Lord Comandante, che gli toglie le catene e gli chiede di portare i bruti a sud per combattere gli Estranei. Tormund accetta, se Jon verrà con lui.',
    },
  },
  toJon48: {
    character: 'jon-snow',
    type: { en: 'Ally', it: 'Alleato' },
    summary: {
      en: 'The crow he brings to Hardhome. Tormund vouches for Jon before the elders, telling how Jon spared Mance the flames, and they escape the dead together.',
      it: 'Il corvo che porta ad Aspra Dimora. Tormund garantisce per Jon davanti agli anziani, raccontando come Jon abbia risparmiato le fiamme a Mance, e insieme sfuggono ai morti.',
    },
  },
  toAlliser49: {
    character: 'alliser-thorne',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'The knight he once wounded, who opens the gate of Castle Black to the free folk.',
      it: 'Il cavaliere che un tempo ha ferito, e che apre il cancello di Castello Nero ai bruti.',
    },
  },
  toJon50: {
    character: 'jon-snow',
    type: { en: 'Ally', it: 'Alleato' },
    summary: {
      en: 'The Lord Commander who brought the free folk through the Wall. Jon’s brothers stab him and leave him in the snow.',
      it: 'Il Lord Comandante che ha fatto passare i bruti oltre la Barriera. I confratelli di Jon lo pugnalano e lo lasciano nella neve.',
    },
  },
  maJon41: {
    character: 'jon-snow',
    type: { en: 'Envoy of the Watch', it: 'Inviato dei Guardiani della notte' },
    summary: {
      en: 'The crow who brings Stannis’s offer: kneel, and the free folk may settle south of the Wall. When Mance refuses and burns, an arrow from Jon ends Mance’s suffering.',
      it: 'Il corvo che porta a Mance l’offerta di Stannis: inginocchiarsi, e i bruti potranno stabilirsi a sud della Barriera. Quando Mance rifiuta e brucia, una freccia di Jon pone fine all’agonia di Mance.',
    },
  },
  maStannis41: {
    character: 'stannis-baratheon',
    type: { en: 'King who burns him', it: 'Re che lo manda al rogo' },
    summary: {
      en: 'The king who offers the free folk land if Mance kneels. Mance will not, and Stannis has him burned.',
      it: 'Il re che offre terre ai bruti se Mance si inginocchierà. Mance rifiuta, e Stannis lo fa bruciare.',
    },
  },
  maMelisandre41: {
    character: 'melisandre',
    type: { en: 'Priestess', it: 'Sacerdotessa' },
    summary: {
      en: 'The red priestess, who lights Mance’s pyre.',
      it: 'La sacerdotessa rossa, che accende il rogo di Mance.',
    },
  },
  maMelisandre231: {
    character: 'melisandre',
    type: { en: 'Priestess', it: 'Sacerdotessa' },
    summary: {
      en: 'The red priestess, who means to burn him for his king’s blood.',
      it: 'La sacerdotessa rossa, che vuole bruciarlo per il suo sangue di re.',
    },
  },
  maGilly241: {
    character: 'gilly',
    type: { en: 'Wet nurse', it: 'Balia' },
    summary: {
      en: 'The wildling woman who nursed Mance’s son at Castle Black. On Jon’s orders she carries the boy south, in place of her own.',
      it: 'La bruta che allattava il figlio di Mance a Castello Nero. Per ordine di Jon porta il bambino a sud, al posto del proprio.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Stage 5, the Riverlands (#1865): the outlaws under Lady Stoneheart, and
 * the end of the siege of Riverrun, in A Feast for Crows. Season 5 has
 * neither, and the show tells Riverrun in season 6, so every entry is the
 * books' and carries `source: 'chapter'` (#852), ordered by "No One" (58),
 * whose "In the books" list gives Jaime VI, Brienne VIII and Jaime VII
 * (264, 268, 270). Facts from A Wiki of Ice and Fire's Feast chapters 38,
 * 42 and 44.
 */
const riverlands5 = {
  // Lem, the books: Brienne VIII (268).
  lemBrienne268: {
    character: 'brienne-of-tarth',
    type: { en: 'Accused', it: 'Accusata' },
    summary: {
      en: 'The wounded woman the outlaws carried to Lady Stoneheart. Lem, now wearing Sandor Clegane’s helm, told Brienne that Lady Stoneheart wanted Brienne hanged.',
      it: 'La donna ferita che i fuorilegge hanno portato da Lady Stoneheart. Lem, che ora porta l’elmo di Sandor Clegane, ha detto a Brienne che Lady Stoneheart voleva Brienne impiccata.',
    },
  },
  lemCatelyn268: {
    character: 'catelyn-stark',
    type: { en: 'Outlaws’ leader', it: 'Capo dei fuorilegge' },
    summary: {
      en: 'Lady Stoneheart, who leads the outlaws now that Beric is dead.',
      it: 'Lady Stoneheart, che guida i fuorilegge ora che Beric è morto.',
    },
  },
  lemThoros268: {
    character: 'thoros-of-myr',
    type: { en: 'Fellow outlaw', it: 'Compagno fuorilegge' },
    summary: {
      en: 'The red priest, a shadow of what he was, who rides with Lem under Lady Stoneheart.',
      it: 'Il prete rosso, l’ombra di ciò che era, che cavalca con Lem agli ordini di Lady Stoneheart.',
    },
  },
  // Tom of Sevenstreams, the books: Jaime VII (270).
  tomJaime270: {
    character: 'jaime-lannister',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The Lord Commander who took Tom from Ryman Frey’s following. At Riverrun Tom names himself Tom of Sevenstreams, and hopes aloud to play for Genna and Emmon through the winter.',
      it: 'Il Lord Comandante che ha preso Tom dal seguito di Ryman Frey. A Delta delle Acque Tom si presenta come Tom di Settecorrenti, e dice di sperare di suonare per Genna ed Emmon durante l’inverno.',
    },
  },
  // Jeyne Westerling, the books: Jaime VI (264) and Jaime VII (270).
  jeyBrynden264: {
    character: 'brynden-tully',
    type: { en: 'Protector', it: 'Protettore' },
    summary: {
      en: 'Robb’s great-uncle, holding Riverrun. Brynden swore to Robb to keep Jeyne safe, and at the parley refuses to trade her for Edmure.',
      it: 'Il prozio di Robb, che difende Delta delle Acque. Brynden ha giurato a Robb di proteggere Jeyne, e alla trattativa rifiuta di scambiarla con Edmure.',
    },
  },
  jeyJaime270: {
    character: 'jaime-lannister',
    type: { en: 'Captor', it: 'Carceriere' },
    summary: {
      en: 'The Lord Commander who took Riverrun. When Jeyne’s mother moved to slap Jeyne, Jaime stepped in and gently sent Jeyne from the room, then sent Jeyne west under guard.',
      it: 'Il Lord Comandante che ha preso Delta delle Acque. Quando la madre di Jeyne ha fatto per schiaffeggiare Jeyne, Jaime è intervenuto e ha fatto uscire Jeyne con gentilezza, poi ha mandato Jeyne a ovest sotto scorta.',
    },
  },
  jeyBrynden270: {
    character: 'brynden-tully',
    type: { en: 'Robb’s great-uncle', it: 'Prozio di Robb' },
    summary: {
      en: 'Robb’s great-uncle, who escaped when Edmure yielded the castle.',
      it: 'Il prozio di Robb, fuggito quando Edmure ha ceduto il castello.',
    },
  },
  jeyEdmure270: {
    character: 'edmure-tully',
    type: { en: 'Fellow prisoner', it: 'Compagno di prigionia' },
    summary: {
      en: 'Robb’s uncle, who yielded Riverrun to Jaime. Edmure was sent west as a prisoner with Jeyne.',
      it: 'Lo zio di Robb, che ha ceduto Delta delle Acque a Jaime. Edmure è stato mandato prigioniero a ovest insieme a Jeyne.',
    },
  },
  // Ryman Frey, the books: Jaime VI (264). He is hanged by the outlaws
  // after it, a death told in Jaime VII (270); his page keeps these cards.
  rymJaime264: {
    character: 'jaime-lannister',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The Lord Commander, who has Edmure cut loose from Ryman’s noose. When Ryman protests, Jaime strikes Ryman with the golden hand and sends Ryman back to the Twins.',
      it: 'Il Lord Comandante, che fa liberare Edmure dal cappio di Ryman. Quando Ryman protesta, Jaime colpisce Ryman con la mano d’oro e rimanda Ryman alle Torri Gemelle.',
    },
  },
  rymEdmure264: {
    character: 'edmure-tully',
    type: { en: 'Former hostage', it: 'Ex ostaggio' },
    summary: {
      en: 'Lord Hoster’s son, round whose neck Ryman tied a noose each morning before Riverrun, threatening to hang Edmure unless the castle yielded.',
      it: 'Il figlio di lord Hoster, a cui ogni mattina davanti a Delta delle Acque Ryman metteva un cappio al collo, minacciando di impiccare Edmure se il castello non si fosse arreso.',
    },
  },
  // Edric Dayne and the Ghost of High Heart, the books: Brienne VIII (268)
  // tells Beric's death, so their cards on Beric turn to the past.
  ednBeric268: {
    character: 'beric-dondarrion',
    type: { en: 'Lord he squired for', it: 'Lord di cui era scudiero' },
    summary: {
      en: 'The lord Edric squired for, as he did at the Hand’s tourney. Beric was once promised to Edric’s aunt. Beric has died, giving Catelyn the kiss of life.',
      it: 'Il lord di cui Edric era scudiero, come al torneo del Primo Cavaliere. Un tempo Beric era promesso alla zia di Edric. Beric è morto dando a Catelyn il bacio della vita.',
    },
  },
  ghoBeric268: {
    character: 'beric-dondarrion',
    type: { en: 'Late lord', it: 'Lord defunto' },
    summary: {
      en: 'The lord who led the outlaws, on whom she smelled the grave. Beric has died, giving Catelyn the kiss of life.',
      it: 'Il signore che guidava i fuorilegge, su cui sentiva l’odore della tomba. Beric è morto dando a Catelyn il bacio della vita.',
    },
  },
  // Ryman, the books: Jaime V (259) tells his noose, and Jaime VII (270)
  // his death, where his cards turn to the past.
  rymEdmure259: {
    character: 'edmure-tully',
    type: { en: 'Hostage', it: 'Ostaggio' },
    summary: {
      en: 'Lord Hoster’s son, round whose neck Ryman ties a noose each morning before Riverrun, threatening to hang Edmure unless the castle yields. Brynden saw long ago that the threat is empty.',
      it: 'Il figlio di lord Hoster, a cui ogni mattina davanti a Delta delle Acque Ryman mette un cappio al collo, minacciando di impiccare Edmure se il castello non si arrende. Brynden ha capito da tempo che la minaccia è vuota.',
    },
  },
  rymJaime270: {
    character: 'jaime-lannister',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The Lord Commander, who had Edmure cut loose from Ryman’s noose. When Ryman protested, Jaime struck Ryman with the golden hand and sent Ryman back to the Twins.',
      it: 'Il Lord Comandante, che fece liberare Edmure dal cappio di Ryman. Quando Ryman protestò, Jaime colpì Ryman con la mano d’oro e rimandò Ryman alle Torri Gemelle.',
    },
  },
  // Tom of Sevenstreams, the books: in Jaime VII (270) he is in Jaime's
  // following, so his rides with the outlaws turn to the past.
  tomLem270: {
    character: 'lem',
    type: { en: 'Fellow outlaw', it: 'Compagno fuorilegge' },
    summary: {
      en: 'The outlaw in the yellow cloak, who rode with Tom and told the children those woods were theirs.',
      it: 'Il fuorilegge dal mantello giallo, che cavalcava con Tom e disse ai ragazzi che quei boschi erano loro.',
    },
  },
  tomAnguy270: {
    character: 'anguy',
    type: { en: 'Fellow outlaw', it: 'Compagno fuorilegge' },
    summary: {
      en: 'The archer who rode with Tom and brought down a duck on the way.',
      it: 'L’arciere che cavalcava con Tom e lungo la strada abbatté un’anatra.',
    },
  },
  // Raynald Westerling, the books: Jaime VII (270) tells him presumed dead,
  // and his sister sent west.
  rayJeyne270: {
    character: 'jeyne-westerling',
    type: { en: 'Sister', it: 'Sorella' },
    summary: {
      en: 'His sister, whom he left behind at Riverrun, to the Freys’ anger.',
      it: 'La sorella, che Raynald aveva lasciato a Delta delle Acque, con disappunto dei Frey.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Stage 5, Meereen (#1863): Daario, Grey Worm and Missandei in the show
 * (episodes 41-50). A Feast for Crows has no Meereen chapter: the books tell
 * this Meereen in A Dance with Dragons, past the stage (#852), so every entry
 * is `source: 'episode'`, ordered by the chapter its episode adapts for the
 * scene (the Game of Thrones Wiki's "In the books" lists): 274 (Daenerys I)
 * for 41 and 42, 283 (Daenerys II) for 44, 295 (Daenerys IV) for 45, 315
 * (Daenerys VII) for 47, 324 (Daenerys IX) for 49 and 327 (The
 * Queensguard) for the council of 50.
 */
const meereen5 = {
  daaDaenerys41: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen and lover', it: 'Regina e amante' },
    summary: {
      en: 'The queen he serves. Back from Yunkai, he hears her refuse to reopen the fighting pits, and urges her to think again: the pits are where Daario learned to fight.',
      it: 'La regina che serve. Tornato da Yunkai, la sente rifiutare la riapertura delle fosse da combattimento e la esorta a ripensarci: è nelle fosse che Daario ha imparato a combattere.',
    },
  },
  daaGreyWorm42: {
    character: 'grey-worm',
    type: { en: 'Comrade in arms', it: 'Compagno d’armi' },
    summary: {
      en: 'The Unsullied commander. Daario shows Grey Worm how the Second Sons act as spies in the city, and together they track down a Son of the Harpy behind a false wall.',
      it: 'Il comandante degli Immacolati. Daario mostra a Verme Grigio come i Secondi Figli facciano da spie in città, e insieme scovano un Figlio dell’Arpia dietro una parete finta.',
    },
  },
  daaDaenerys44: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen and lover', it: 'Regina e amante' },
    summary: {
      en: 'The queen he serves. He tells her the day’s petitioners are waiting, Hizdahr zo Loraq first among them, and promises to guard her while Barristan has the day off.',
      it: 'La regina che serve. Le annuncia che i supplici del giorno la aspettano, primo fra tutti Hizdahr zo Loraq, e le promette di proteggerla mentre Barristan ha il giorno libero.',
    },
  },
  daaHizdahr44: {
    character: 'hizdahr-zo-loraq',
    type: { en: 'Petitioner', it: 'Supplice' },
    summary: {
      en: 'A nobleman of Meereen, first among the petitioners Daario announces to the queen. Hizdahr asks her once more to reopen the pits.',
      it: 'Un nobile di Meereen, il primo dei supplici che Daario annuncia alla regina. Hizdahr le chiede ancora una volta di riaprire le fosse.',
    },
  },
  daaDaenerys45: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen and lover', it: 'Regina e amante' },
    summary: {
      en: 'The queen he serves. Over Barristan’s body Daario urges her to pull back to the pyramid and hunt the Sons of the Harpy from there. She rounds up the heads of the great families instead, and at her nod Daario pushes one of the men towards her dragons.',
      it: 'La regina che serve. Davanti al corpo di Barristan, Daario le consiglia di ritirarsi nella piramide e dare da lì la caccia ai Figli dell’Arpia. Lei invece fa radunare i capi delle grandi famiglie, e a un cenno della regina Daario spinge uno degli uomini verso i draghi.',
    },
  },
  daaBarristan45: {
    character: 'barristan-selmy',
    type: { en: 'Queen’s knight', it: 'Cavaliere della regina' },
    summary: {
      en: 'The queen’s old knight, who took a day off on Daario’s word that Daario would guard her. The Sons of the Harpy killed Barristan in the streets, and Daario keeps watch over the body with Daenerys.',
      it: 'Il vecchio cavaliere della regina, che si è preso un giorno libero perché Daario si era impegnato a proteggere la regina. I Figli dell’Arpia hanno ucciso Barristan per le strade, e Daario ne veglia il corpo insieme a Daenerys.',
    },
  },
  daaHizdahr45: {
    character: 'hizdahr-zo-loraq',
    type: { en: 'Queen’s betrothed', it: 'Promesso sposo della regina' },
    summary: {
      en: 'A nobleman of Meereen, one of the masters Daenerys brings before her dragons. She spares Hizdahr, and chooses him as her husband.',
      it: 'Un nobile di Meereen, uno dei padroni che Daenerys porta davanti ai suoi draghi. Lei risparmia Hizdahr, e lo sceglie come marito.',
    },
  },
  daaDaenerys47: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen and lover', it: 'Regina e amante' },
    summary: {
      en: 'The queen he serves. She refuses to marry Daario instead of Hizdahr. Daario advises her to gather the masters on the day the pits reopen and kill them all; she will not be known as a butcher.',
      it: 'La regina che serve. Lei rifiuta di sposare Daario al posto di Hizdahr. Daario le consiglia di radunare i padroni il giorno in cui riapriranno le fosse e di ucciderli tutti; lei non vuole passare per una macellaia.',
    },
  },
  daaHizdahr47: {
    character: 'hizdahr-zo-loraq',
    type: { en: 'Rival', it: 'Rivale' },
    summary: {
      en: 'The nobleman the queen is to marry instead of Daario.',
      it: 'Il nobile che la regina sposerà al posto di Daario.',
    },
  },
  daaDaenerys49: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen and lover', it: 'Regina e amante' },
    summary: {
      en: 'The queen he serves. When the Sons of the Harpy attack the great pit, Daario and Jorah get her out of the royal box, and Daario watches her fly away on Drogon.',
      it: 'La regina che serve. Quando i Figli dell’Arpia attaccano la grande fossa, Daario e Jorah portano la regina via dal palco reale, e Daario la guarda volare via su Drogon.',
    },
  },
  daaHizdahr49: {
    character: 'hizdahr-zo-loraq',
    type: { en: 'Rival', it: 'Rivale' },
    summary: {
      en: 'The nobleman the queen was to marry, whom Daario needles through the first fight at the great pit. The Sons of the Harpy kill Hizdahr there.',
      it: 'Il nobile che la regina doveva sposare, che Daario punzecchia per tutto il primo scontro nella grande fossa. Lì i Figli dell’Arpia uccidono Hizdahr.',
    },
  },
  daaJorah49: {
    character: 'jorah-mormont',
    type: { en: 'Rival', it: 'Rivale' },
    summary: {
      en: 'Daenerys’s banished knight. Jorah wins the melee in the great pit, and his thrown spear kills a Son of the Harpy creeping up behind Daario.',
      it: 'Il cavaliere bandito da Daenerys. Jorah vince la mischia nella grande fossa, e la lancia che scaglia uccide un Figlio dell’Arpia che si avvicina alle spalle di Daario.',
    },
  },
  daaDaenerys50: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen and lover', it: 'Regina e amante' },
    summary: {
      en: 'The queen he serves, whom Drogon carried north out of Meereen. Daario rides out with Jorah to find her.',
      it: 'La regina che serve, che Drogon ha portato a nord, fuori da Meereen. Daario parte con Jorah per ritrovarla.',
    },
  },
  daaJorah50: {
    character: 'jorah-mormont',
    type: { en: 'Companion', it: 'Compagno di viaggio' },
    summary: {
      en: 'Daenerys’s banished knight. Daario and Jorah argue over Jorah’s betrayal, then ride out together to look for the queen.',
      it: 'Il cavaliere bandito da Daenerys. Daario e Jorah discutono del tradimento di Jorah, poi partono insieme a cercare la regina.',
    },
  },
  daaTyrion50: {
    character: 'tyrion-lannister',
    type: { en: 'Queen’s adviser', it: 'Consigliere della regina' },
    summary: {
      en: 'Tyrion Lannister, the queen’s new adviser. Daario will not take Tyrion along, and trusts Tyrion and Grey Worm to hold Meereen with Missandei’s help.',
      it: 'Tyrion Lannister, il nuovo consigliere della regina. Daario non vuole portare Tyrion con sé, e confida che Tyrion e Verme Grigio tengano Meereen con l’aiuto di Missandei.',
    },
  },
  daaGreyWorm50: {
    character: 'grey-worm',
    type: { en: 'Comrade in arms', it: 'Compagno d’armi' },
    summary: {
      en: 'The Unsullied commander, still recovering from his wounds. Daario turns down Grey Worm’s offer to come: the Unsullied need their commander to hold the city.',
      it: 'Il comandante degli Immacolati, ancora convalescente. Daario rifiuta di portare con sé Verme Grigio: gli Immacolati hanno bisogno del loro comandante per tenere la città.',
    },
  },
  greDaenerys41: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen he serves. When the Sons of the Harpy kill one of the Unsullied in a brothel, she orders Grey Worm to find the killers, and has the dead man buried in the Temple of the Graces.',
      it: 'La regina che serve. Quando i Figli dell’Arpia uccidono uno degli Immacolati in un bordello, ordina a Verme Grigio di trovare gli assassini, e fa seppellire il morto nel Tempio delle Grazie.',
    },
  },
  greDaario42: {
    character: 'daario-naharis',
    type: { en: 'Comrade in arms', it: 'Compagno d’armi' },
    summary: {
      en: 'The sellsword captain. Daario shows Grey Worm how the Second Sons act as spies in the city, and together they track down a Son of the Harpy behind a false wall.',
      it: 'Il capitano mercenario. Daario mostra a Verme Grigio come i Secondi Figli facciano da spie in città, e insieme scovano un Figlio dell’Arpia dietro una parete finta.',
    },
  },
  greBarristan44: {
    character: 'barristan-selmy',
    type: { en: 'Rescuer', it: 'Salvatore' },
    summary: {
      en: 'The queen’s old knight, who comes to Grey Worm’s aid when the Sons of the Harpy ambush the Unsullied patrol. Barristan kills seven of the attackers and dies of a wound from the eighth, whom Grey Worm spears before collapsing.',
      it: 'Il vecchio cavaliere della regina, che corre in aiuto di Verme Grigio quando i Figli dell’Arpia tendono un’imboscata alla pattuglia degli Immacolati. Barristan ne uccide sette e muore per la ferita inferta dall’ottavo, che Verme Grigio trafigge con la lancia prima di crollare.',
    },
  },
  greMissandei45: {
    character: 'missandei',
    type: { en: 'Beloved', it: 'Amata' },
    summary: {
      en: 'Daenerys’s interpreter, who watches over him while he lies wounded. When he wakes, Grey Worm tells Missandei he was afraid only of never seeing her again, and she kisses him.',
      it: 'L’interprete di Daenerys, che veglia su di lui mentre è ferito. Quando si sveglia, Verme Grigio confessa a Missandei di aver avuto paura soltanto di non rivederla più, e lei lo bacia.',
    },
  },
  greBarristan45: {
    character: 'barristan-selmy',
    type: { en: 'Rescuer', it: 'Salvatore' },
    summary: {
      en: 'The queen’s old knight, who came to the aid of the Unsullied patrol when the Sons of the Harpy ambushed it. When Missandei tells Grey Worm that Barristan did not survive, Grey Worm feels he has failed the old knight.',
      it: 'Il vecchio cavaliere della regina, accorso in aiuto della pattuglia degli Immacolati assalita dai Figli dell’Arpia. Quando Missandei dice a Verme Grigio che Barristan non è sopravvissuto, Verme Grigio sente di aver deluso il vecchio cavaliere.',
    },
  },
  greDaenerys50: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen he serves. Drogon carried her out of Meereen, and Grey Worm stays behind to keep order in the city with the Unsullied.',
      it: 'La regina che serve. Drogon l’ha portata via da Meereen, e Verme Grigio resta a mantenere l’ordine in città con gli Immacolati.',
    },
  },
  greDaario50: {
    character: 'daario-naharis',
    type: { en: 'Comrade in arms', it: 'Compagno d’armi' },
    summary: {
      en: 'The sellsword captain, who rides out with Jorah to find the queen. Daario turns down Grey Worm’s offer to come: the Unsullied need their commander to hold the city.',
      it: 'Il capitano mercenario, che parte con Jorah per ritrovare la regina. Daario rifiuta di portare con sé Verme Grigio: gli Immacolati hanno bisogno del loro comandante per tenere la città.',
    },
  },
  greTyrion50: {
    character: 'tyrion-lannister',
    type: { en: 'Ally', it: 'Alleato' },
    summary: {
      en: 'Tyrion Lannister, the queen’s adviser, left to hold Meereen with Grey Worm, helped by Missandei, while Daenerys is gone.',
      it: 'Tyrion Lannister, il consigliere della regina, a cui resta il compito di tenere Meereen con Verme Grigio, aiutati da Missandei, mentre Daenerys è lontana.',
    },
  },
  greJorah50: {
    character: 'jorah-mormont',
    type: { en: 'Teacher', it: 'Maestro' },
    summary: {
      en: 'The knight who taught him words of the Common Tongue, banished by Daenerys. Jorah rides out with Daario to find the queen.',
      it: 'Il cavaliere che gli ha insegnato alcune parole della lingua comune, bandito da Daenerys. Jorah parte con Daario per ritrovare la regina.',
    },
  },
  misGreyWorm45: {
    character: 'grey-worm',
    type: { en: 'Beloved', it: 'Amato' },
    summary: {
      en: 'The Unsullied commander, wounded by the Sons of the Harpy. Missandei watches over him, and when he wakes he tells her he was afraid only of never seeing her again. She kisses him.',
      it: 'Il comandante degli Immacolati, ferito dai Figli dell’Arpia. Missandei veglia su di lui, e quando si sveglia lui le confessa di aver avuto paura soltanto di non rivederla più. Lei lo bacia.',
    },
  },
  misDaenerys45: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen she serves. Daenerys asks her whether to reopen the pits. Missandei answers that the queen has sometimes taken advice and sometimes overruled it.',
      it: 'La regina che serve. Daenerys le chiede se riaprire le fosse. Missandei risponde che la regina a volte ha seguito i consigli e a volte li ha respinti.',
    },
  },
  misDaenerys49: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen she serves. Surrounded in the great pit, Daenerys takes Missandei’s hand, then climbs onto Drogon and flies away.',
      it: 'La regina che serve. Accerchiata nella grande fossa, Daenerys prende la mano di Missandei, poi sale su Drogon e vola via.',
    },
  },
  misTyrion49: {
    character: 'tyrion-lannister',
    type: { en: 'Rescuer', it: 'Salvatore' },
    summary: {
      en: 'Tyrion Lannister, the queen’s new adviser, who gets Missandei out of the royal box when the Sons of the Harpy attack.',
      it: 'Tyrion Lannister, il nuovo consigliere della regina, che porta Missandei via dal palco reale quando attaccano i Figli dell’Arpia.',
    },
  },
  misDaario50: {
    character: 'daario-naharis',
    type: { en: 'Sellsword captain', it: 'Capitano mercenario' },
    summary: {
      en: 'The sellsword captain, who rides out with Jorah to find the queen, trusting Tyrion and Grey Worm to hold Meereen with Missandei’s help.',
      it: 'Il capitano mercenario, che parte con Jorah per ritrovare la regina, sicuro che Tyrion e Verme Grigio terranno Meereen con l’aiuto di Missandei.',
    },
  },
  misTyrion50: {
    character: 'tyrion-lannister',
    type: { en: 'Ally', it: 'Alleato' },
    summary: {
      en: 'Tyrion Lannister, the queen’s adviser, who saved Missandei at the great pit. Tyrion is left to hold Meereen with Grey Worm, helped by Missandei, while Daenerys is gone.',
      it: 'Tyrion Lannister, il consigliere della regina, che ha salvato Missandei nella grande fossa. A Tyrion resta il compito di tenere Meereen con Verme Grigio, aiutati da Missandei, mentre Daenerys è lontana.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Stage 6, King's Landing (#1963): the stage-6 snapshots of Olenna and
 * Qyburn, ordered as `season-6.relationships.ts` explains. Facts from the
 * Game of Thrones Wiki's season-6 episode pages and A Wiki of Ice and Fire's
 * Dance chapters 54 and 65.
 */
const kingsLanding6 = {
  // Olenna, the show: "Book of the Stranger" (54), "Blood of My Blood" (56),
  // "The Broken Man" (57) and "The Winds of Winter" (60); the books: Cersei
  // I (326), told from King's Landing. Her alliance with Dorne at 60 is the
  // Dorne and the Reach group's (#1971).
  oleCersei54: {
    character: 'cersei-lannister',
    type: { en: 'Queen mother', it: 'Regina madre' },
    summary: {
      en: 'The queen mother. At the council Olenna reminds her that the queen is the king’s wife. Then Cersei brings word that Margaery is to make the walk of atonement, and Olenna agrees to bring the Tyrell army.',
      it: 'La regina madre. Al concilio Olenna le ricorda che la regina è la moglie del re. Poi Cersei porta la notizia che Margaery dovrà fare la camminata dell’espiazione, e Olenna accetta di far venire l’esercito Tyrell.',
    },
  },
  oleKevan54: {
    character: 'kevan-lannister',
    type: { en: 'Hand of the King', it: 'Primo Cavaliere del re' },
    summary: {
      en: 'The Hand, who leaves the council with her when Cersei and Jaime walk in, then agrees to let the Tyrell army reach the Great Sept.',
      it: 'Il Primo Cavaliere, che esce dal concilio con lei quando entrano Cersei e Jaime, poi accetta di lasciar arrivare l’esercito Tyrell al Grande Tempio di Baelor.',
    },
  },
  oleJaime54: {
    character: 'jaime-lannister',
    type: { en: 'Ally', it: 'Alleato' },
    summary: {
      en: 'The Lord Commander, whose plan sends the Tyrell army against the Faith.',
      it: 'Il Lord Comandante, il cui piano manda l’esercito Tyrell contro la Fede.',
    },
  },
  oleMargaery56: {
    character: 'margaery-tyrell',
    type: { en: 'Granddaughter', it: 'Nipote' },
    summary: {
      en: 'Her granddaughter, spared her walk of atonement. Margaery comes out of the Great Sept beside Tommen and the High Sparrow.',
      it: 'La nipote, a cui viene risparmiata la camminata dell’espiazione. Margaery esce dal Grande Tempio di Baelor accanto a Tommen e all’Alto Passero.',
    },
  },
  oleHighSparrow56: {
    character: 'high-sparrow',
    type: { en: 'High Septon', it: 'Alto Septon' },
    summary: {
      en: 'The High Septon, who beats the Tyrell army without a fight when the king takes the Faith’s side.',
      it: 'L’Alto Septon, che batte l’esercito Tyrell senza combattere quando il re si schiera con la Fede.',
    },
  },
  oleMargaery57: {
    character: 'margaery-tyrell',
    type: { en: 'Granddaughter', it: 'Nipote' },
    summary: {
      en: 'Her granddaughter, who now speaks as a convert. Before Septa Unella, Margaery sends Olenna home to Highgarden, but slips her a drawing of a rose.',
      it: 'La nipote, che ora parla da convertita. Davanti alla septa Unella, Margaery manda Olenna a casa ad Alto Giardino, ma le passa di nascosto il disegno di una rosa.',
    },
  },
  oleCersei57: {
    character: 'cersei-lannister',
    type: { en: 'Queen mother', it: 'Regina madre' },
    summary: {
      en: 'The queen mother, who asks her to stay. Olenna blames Cersei for arming the Faith, refuses, and leaves the city.',
      it: 'La regina madre, che le chiede di restare. Olenna accusa Cersei di aver armato la Fede, rifiuta e lascia la città.',
    },
  },
  oleLoras57: {
    character: 'loras-tyrell',
    type: { en: 'Grandson', it: 'Nipote' },
    summary: {
      en: 'Her grandson, still held by the Faith.',
      it: 'Il nipote, ancora prigioniero della Fede.',
    },
  },
  oleMargaery60: {
    character: 'margaery-tyrell',
    type: { en: 'Granddaughter', it: 'Nipote' },
    summary: {
      en: 'Her granddaughter, killed when the Great Sept burns.',
      it: 'La nipote, morta quando il Grande Tempio di Baelor brucia.',
    },
  },
  oleLoras60: {
    character: 'loras-tyrell',
    type: { en: 'Grandson', it: 'Nipote' },
    summary: {
      en: 'Her grandson, killed with Margaery in the Great Sept.',
      it: 'Il nipote, morto con Margaery nel Grande Tempio di Baelor.',
    },
  },
  oleMace60: {
    character: 'mace-tyrell',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'Her son, killed with his children in the Great Sept.',
      it: 'Il figlio, morto con i figli nel Grande Tempio di Baelor.',
    },
  },
  // Cersei is crowned in "The Winds of Winter" (60) (#2718).
  oleCersei60: {
    character: 'cersei-lannister',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'Cersei, then queen mother, who has the Great Sept burned with Olenna’s family inside, and takes the Iron Throne.',
      it: 'Cersei, allora regina madre, che fa bruciare il Grande Tempio di Baelor con dentro la famiglia di Olenna, e sale sul Trono di Spade.',
    },
  },
  oleMargaery326: {
    character: 'margaery-tyrell',
    type: { en: 'Granddaughter', it: 'Nipote' },
    summary: {
      en: 'Her granddaughter, Tommen’s queen, awaiting her trial. The High Septon admits that the case against her is weak.',
      it: 'La nipote, regina di Tommen, in attesa del processo. L’Alto Septon ammette che le accuse contro di lei sono deboli.',
    },
  },
  oleCersei326: {
    character: 'cersei-lannister',
    type: { en: 'Queen mother', it: 'Regina madre' },
    summary: {
      en: 'The queen mother, no longer regent. She confesses some of her sins to the High Septon and awaits trial for the rest.',
      it: 'La regina madre, non più reggente. Confessa all’Alto Septon alcuni peccati e attende il processo per gli altri.',
    },
  },
  oleMace326: {
    character: 'mace-tyrell',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'Her son, now Hand of the King.',
      it: 'Il figlio, ora Primo Cavaliere del re.',
    },
  },
  oleLoras326: {
    character: 'loras-tyrell',
    type: { en: 'Grandson', it: 'Nipote' },
    summary: {
      en: 'Her grandson, scalded with boiling oil in the storming of Dragonstone and said to be dying.',
      it: 'Il nipote, ustionato dall’olio bollente nell’assalto a Roccia del Drago e dato in fin di vita.',
    },
  },
  // Qyburn, the show: "Oathbreaker" (53), "No One" (58) and "The Winds of
  // Winter" (60); the books: Cersei II (337), which tells Cersei I's (326)
  // request for a white cloak too.
  qybCersei53: {
    character: 'cersei-lannister',
    type: { en: 'Queen he serves', it: 'Regina che serve' },
    summary: {
      en: 'The queen mother, who sets him and Varys’s old little birds to spy on her enemies.',
      it: 'La regina madre, che mette lui e i vecchi uccelletti di Varys a spiare i nemici.',
    },
  },
  qybGregor53: {
    character: 'gregor-clegane',
    type: { en: 'Subject', it: 'Soggetto' },
    summary: {
      en: 'The Mountain, remade by Qyburn’s work into Cersei’s silent guard in the Kingsguard.',
      it: 'La Montagna, trasformata dal lavoro di Qyburn nella guardia silenziosa di Cersei nella Guardia reale.',
    },
  },
  qybCersei58: {
    character: 'cersei-lannister',
    type: { en: 'Queen he serves', it: 'Regina che serve' },
    summary: {
      en: 'The queen mother. When Tommen forbids trial by combat, Qyburn tells her that his little birds have found an old rumour to be more than a rumour.',
      it: 'La regina madre. Quando Tommen abolisce il processo per combattimento, Qyburn le dice che i suoi uccelletti hanno scoperto che una vecchia voce è più di una voce.',
    },
  },
  qybCersei60: {
    character: 'cersei-lannister',
    type: { en: 'Queen he serves', it: 'Regina che serve' },
    summary: {
      en: 'The queen he serves. After the Great Sept burns, Qyburn becomes her Hand and crowns her Queen of the Seven Kingdoms.',
      it: 'La regina che serve. Dopo che il Grande Tempio di Baelor brucia, Qyburn diventa Primo Cavaliere di Cersei e la incorona regina dei Sette Regni.',
    },
  },
  // Pycelle dies in "The Winds of Winter" (60) (#2718).
  qybPycelle60: {
    character: 'pycelle',
    type: { en: 'Rival', it: 'Rivale' },
    summary: {
      en: 'Pycelle, then Grand Maester. On the day of the trial Qyburn has a child bring Pycelle to him, apologises, and lets the little birds stab Pycelle to death.',
      it: 'Pycelle, allora Gran Maestro. Il giorno del processo Qyburn lo fa attirare da un bambino, gli chiede scusa e lascia che gli uccelletti lo uccidano a coltellate.',
    },
  },
  // Tommen dies in "The Winds of Winter" (60) (#2717).
  qybTommen60: {
    character: 'tommen-baratheon',
    type: { en: 'Late king', it: 'Re defunto' },
    summary: {
      en: 'Tommen, then the young king, who steps from a window after the Great Sept burns. Qyburn stands with Cersei over his body.',
      it: 'Tommen, allora giovane re, che si getta da una finestra dopo che il Grande Tempio di Baelor brucia. Qyburn è accanto a Cersei davanti al corpo di Tommen.',
    },
  },
  qybLancel60: {
    character: 'lancel-lannister',
    type: { en: 'Target', it: 'Bersaglio' },
    summary: {
      en: 'A brother of the Faith Militant, whom one of Qyburn’s little birds lures beneath the Great Sept and stabs.',
      it: 'Un confratello del Credo Militante, che uno degli uccelletti di Qyburn attira sotto il Grande Tempio di Baelor e pugnala.',
    },
  },
  qybCersei337: {
    character: 'cersei-lannister',
    type: { en: 'Queen he serves', it: 'Regina che serve' },
    summary: {
      en: 'The queen he serves. He was her last visitor in her cell. After her walk he meets her in the Red Keep’s yard and presents her champion.',
      it: 'La regina che serve. È stato l’ultimo a farle visita in cella. Dopo la camminata la accoglie nel cortile della Fortezza Rossa e le presenta il campione della regina.',
    },
  },
  qybRobertStrong337: {
    character: 'robert-strong',
    type: { en: 'Champion', it: 'Campione' },
    summary: {
      en: 'The champion Qyburn has ready for the queen: a giant knight of the Kingsguard who, Qyburn says, has taken a vow of silence.',
      it: 'Il campione che Qyburn ha pronto per la regina: un cavaliere gigantesco della Guardia reale che, dice Qyburn, ha fatto voto di silenzio.',
    },
  },
  qybKevan337: {
    character: 'kevan-lannister',
    type: { en: 'Lord Regent', it: 'Lord reggente' },
    summary: {
      en: 'Cersei’s uncle, the Lord Regent, whom Cersei asks to bring Qyburn a white cloak for Qyburn’s champion.',
      it: 'Lo zio di Cersei, lord reggente, a cui Cersei chiede di portare a Qyburn un mantello bianco per il campione di Qyburn.',
    },
  },
  // Older stale cards (#2720): the books’ card from qybKevan337.
  qybKevan344: {
    character: 'kevan-lannister',
    type: { en: 'Late Lord Regent', it: 'Defunto lord reggente' },
    summary: {
      en: 'Cersei’s uncle Kevan, then Lord Regent, whom Cersei asked to bring Qyburn a white cloak for Qyburn’s champion.',
      it: 'Lo zio di Cersei, Kevan, allora lord reggente, a cui Cersei ha chiesto di portare a Qyburn un mantello bianco per il campione di Qyburn.',
    },
  },
} satisfies Record<string, Relationship>

// Stage 6, Meereen and the Dothraki (#1968): Daario, Grey Worm and Missandei in
// both media, and the show's Yunkai master.
const meereen6 = {
  daaDaenerys51: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen and lover', it: 'Regina e amante' },
    summary: {
      en: 'The queen he serves, whom Drogon carried north out of Meereen. Riding with Jorah across the Dothraki Sea, Daario found the ring she dropped where a khalasar took her.',
      it: 'La regina che serve, che Drogon ha portato a nord, via da Meereen. Cavalcando con Jorah nel Mare Dothraki, Daario ha trovato l’anello che lei ha lasciato cadere dove l’ha presa un khalasar.',
    },
  },
  daaJorah51: {
    character: 'jorah-mormont',
    type: { en: 'Companion', it: 'Compagno' },
    summary: {
      en: 'Daenerys’s banished knight, who rides with Daario across the Dothraki Sea to find the queen. Daario gets Jorah to admit that he loves her.',
      it: 'Il cavaliere esiliato da Daenerys, che cavalca con Daario nel Mare Dothraki per ritrovare la regina. Daario fa ammettere a Jorah che la ama.',
    },
  },
  daaDaenerys54: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen and lover', it: 'Regina e amante' },
    summary: {
      en: 'The queen he loves. Daario and Jorah crept into Vaes Dothrak to free her; she had them bar the doors of the temple where the khals met, and walked out of the fire unhurt.',
      it: 'La regina che ama. Daario e Jorah sono entrati di nascosto a Vaes Dothrak per liberarla; lei ha fatto sbarrare loro le porte del tempio dove si riunivano i khal, ed è uscita illesa dal fuoco.',
    },
  },
  daaJorah54: {
    character: 'jorah-mormont',
    type: { en: 'Companion', it: 'Compagno' },
    summary: {
      en: 'Daenerys’s banished knight, with whom Daario crept into Vaes Dothrak to free the queen. Daario saw Jorah’s greyscale, and saved Jorah from a Dothraki rider with a hidden dagger.',
      it: 'Il cavaliere esiliato da Daenerys, con cui Daario è entrato di nascosto a Vaes Dothrak per liberare la regina. Daario ha visto il morbo grigio di Jorah, e ha salvato Jorah da un cavaliere dothraki con un pugnale nascosto.',
    },
  },
  daaJorah55: {
    character: 'jorah-mormont',
    type: { en: 'Former companion', it: 'Ex compagno' },
    summary: {
      en: 'Daenerys’s knight, who rode with Daario to Vaes Dothrak. Jorah showed the queen his greyscale and left at her command to find a cure.',
      it: 'Il cavaliere di Daenerys, che ha cavalcato con Daario fino a Vaes Dothrak. Jorah ha mostrato alla regina il suo morbo grigio ed è partito per ordine della regina a cercare una cura.',
    },
  },
  daaDaenerys56: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen and lover', it: 'Regina e amante' },
    summary: {
      en: 'The queen he loves, who leads the Dothraki back toward Meereen. Daario told her it would take a thousand ships to carry her army across the sea, and that she is a conqueror more than a ruler.',
      it: 'La regina che ama, che guida i dothraki verso Meereen. Daario le ha detto che servirebbero mille navi per portare il suo esercito oltre il mare, e che lei è più una conquistatrice che una regnante.',
    },
  },
  daaDaenerys58: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen and lover', it: 'Regina e amante' },
    summary: {
      en: 'The queen he loves, who came back to Meereen on Drogon. Daario told her it would take a thousand ships to carry her army across the sea, and that she is a conqueror more than a ruler.',
      it: 'La regina che ama, tornata a Meereen su Drogon. Daario le ha detto che servirebbero mille navi per portare il suo esercito oltre il mare, e che lei è più una conquistatrice che una regnante.',
    },
  },
  daaDaenerys59: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen and lover', it: 'Regina e amante' },
    summary: {
      en: 'The queen he loves, back in Meereen. Daario, who arrived with her Dothraki, leads them against the Sons of the Harpy at the city gates.',
      it: 'La regina che ama, tornata a Meereen. Daario, arrivato con i dothraki di lei, li guida contro i Figli dell’Arpia alle porte della città.',
    },
  },
  daaTyrion58: {
    character: 'tyrion-lannister',
    type: { en: 'Queen’s adviser', it: 'Consigliere della regina' },
    summary: {
      en: 'Tyrion Lannister, the queen’s adviser. Daario would not take Tyrion along, and trusted Tyrion and Grey Worm to hold Meereen while she was gone.',
      it: 'Tyrion Lannister, il consigliere della regina. Daario non ha voluto portare Tyrion con sé, e ha confidato che Tyrion e Verme Grigio tenessero Meereen mentre lei era lontana.',
    },
  },
  daaTyrion54: {
    character: 'tyrion-lannister',
    type: { en: 'Queen’s adviser', it: 'Consigliere della regina' },
    summary: {
      en: 'Tyrion Lannister, the queen’s adviser. Daario left Tyrion behind to hold Meereen with Grey Worm and Missandei.',
      it: 'Tyrion Lannister, il consigliere della regina. Daario ha lasciato Tyrion a tenere Meereen con Verme Grigio e Missandei.',
    },
  },

  daaDaenerys60: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen and former lover', it: 'Regina ed ex amante' },
    summary: {
      en: 'The queen he loves, who leaves Daario and the Second Sons to keep the peace in Meereen while she sails for Westeros. Daario begs to come, and sees that Tyrion advised her.',
      it: 'La regina che ama, che lascia Daario e i Secondi Figli a mantenere la pace a Meereen mentre lei salpa per Westeros. Daario la supplica di portarlo con sé, e capisce che è stato Tyrion a consigliarla.',
    },
  },
  daaDaenerys73: {
    character: 'daenerys-targaryen',
    type: {
      en: 'Late queen and former lover',
      it: 'Regina defunta ed ex amante',
    },
    summary: {
      en: 'The queen Daario loved. When Daenerys sailed for Westeros, she left him and the Second Sons to keep the peace in Meereen. Daario begged to come, and saw that Tyrion had advised her.',
      it: 'La regina amata da Daario. Quando è salpata per Westeros, Daenerys ha lasciato lui e i Secondi Figli a mantenere la pace a Meereen. Daario l’ha supplicata di portarlo con sé, e ha capito che era stato Tyrion a consigliare la regina.',
    },
  },
  daaTyrion60: {
    character: 'tyrion-lannister',
    type: { en: 'Hand of the Queen', it: 'Primo Cavaliere della regina' },
    summary: {
      en: 'Tyrion Lannister, whom the queen has named her Hand. Daario sees that Tyrion advised her to leave Daario behind.',
      it: 'Tyrion Lannister, che la regina ha nominato suo Primo Cavaliere. Daario capisce che è stato Tyrion a consigliarle di lasciare Daario a Meereen.',
    },
  },
  daaTyrion73: {
    character: 'tyrion-lannister',
    type: {
      en: 'Former Hand of the Queen',
      it: 'Ex Primo Cavaliere della regina',
    },
    summary: {
      en: 'Tyrion Lannister, whom the queen named her Hand. Daario saw that Tyrion had advised her to leave Daario behind.',
      it: 'Tyrion Lannister, che la regina aveva nominato suo Primo Cavaliere. Daario ha capito che era stato Tyrion a consigliare alla regina di lasciare Daario a Meereen.',
    },
  },
  daaGreyWorm60: {
    character: 'grey-worm',
    type: { en: 'Comrade in arms', it: 'Compagno d’armi' },
    summary: {
      en: 'The Unsullied commander, who sails with the queen for Westeros.',
      it: 'Il comandante degli Immacolati, che salpa con la regina per Westeros.',
    },
  },
  greTyrion52: {
    character: 'tyrion-lannister',
    type: { en: 'Ally', it: 'Alleato' },
    summary: {
      en: 'Tyrion Lannister, the queen’s adviser, who holds Meereen with Grey Worm and Missandei while she is gone. Tyrion walked up to the chained dragons alone and freed them.',
      it: 'Tyrion Lannister, il consigliere della regina, che tiene Meereen con Verme Grigio e Missandei mentre lei è lontana. Tyrion si è avvicinato da solo ai draghi incatenati e li ha liberati.',
    },
  },
  greMissandei52: {
    character: 'missandei',
    type: { en: 'Beloved', it: 'Amata' },
    summary: {
      en: 'Daenerys’s interpreter, who kissed him when he woke from his wounds. Missandei and Grey Worm hold Meereen with Tyrion while the queen is gone.',
      it: 'L’interprete di Daenerys, che lo ha baciato quando si è risvegliato dalle ferite. Missandei e Verme Grigio tengono Meereen con Tyrion mentre la regina è lontana.',
    },
  },
  greTyrion54: {
    character: 'tyrion-lannister',
    type: { en: 'Ally', it: 'Alleato' },
    summary: {
      en: 'Tyrion Lannister, the queen’s adviser, who offered the masters seven years to end slavery in their cities. Grey Worm was angered by the offer, but backed Tyrion before the freedmen.',
      it: 'Tyrion Lannister, il consigliere della regina, che ha offerto ai padroni sette anni per mettere fine alla schiavitù nelle loro città. L’offerta ha fatto infuriare Verme Grigio, che però ha sostenuto Tyrion davanti ai liberti.',
    },
  },
  greGrazdan54: {
    character: 'grazdan-mo-eraz',
    type: { en: 'Master of Yunkai', it: 'Padrone di Yunkai' },
    summary: {
      en: 'A master of Yunkai, one of the three envoys who came to Meereen to hear Tyrion’s offer. Grey Worm warns that the masters will never leave the city in peace.',
      it: 'Un padrone di Yunkai, uno dei tre inviati venuti a Meereen ad ascoltare l’offerta di Tyrion. Verme Grigio avverte che i padroni non lasceranno mai in pace la città.',
    },
  },
  greTyrion58: {
    character: 'tyrion-lannister',
    type: { en: 'Ally', it: 'Alleato' },
    summary: {
      en: 'Tyrion Lannister, the queen’s adviser, who got Grey Worm to drink and tell a joke. When the masters’ fleet bombarded the city, Tyrion admitted his diplomacy had failed.',
      it: 'Tyrion Lannister, il consigliere della regina, che ha convinto Verme Grigio a bere e a raccontare una barzelletta. Quando la flotta dei padroni ha bombardato la città, Tyrion ha ammesso che la sua diplomazia era fallita.',
    },
  },
  greDaenerys58: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen he serves, who comes back to Meereen on Drogon as the masters’ fleet bombards the city.',
      it: 'La regina che serve, che torna a Meereen su Drogon mentre la flotta dei padroni bombarda la città.',
    },
  },
  greJorah58: {
    character: 'jorah-mormont',
    type: { en: 'Teacher', it: 'Maestro' },
    summary: {
      en: 'The knight who taught him words of the Common Tongue. Jorah, once banished, found the queen with Daario, then left at her command to find a cure for his greyscale.',
      it: 'Il cavaliere che gli ha insegnato parole della lingua comune. Jorah, un tempo esiliato, ha ritrovato la regina con Daario, poi è partito per ordine della regina a cercare una cura per il suo morbo grigio.',
    },
  },
  greJorah54: {
    character: 'jorah-mormont',
    type: { en: 'Teacher', it: 'Maestro' },
    summary: {
      en: 'The knight who taught him words of the Common Tongue, banished by Daenerys. Jorah rode out with Daario to find the queen.',
      it: 'Il cavaliere che gli ha insegnato alcune parole della lingua comune, bandito da Daenerys. Jorah è partito con Daario per ritrovare la regina.',
    },
  },

  greMissandei58: {
    character: 'missandei',
    type: { en: 'Beloved', it: 'Amata' },
    summary: {
      en: 'Daenerys’s interpreter, who kissed him when he woke from his wounds, and who held Meereen with him and Tyrion while the queen was gone.',
      it: 'L’interprete di Daenerys, che lo ha baciato quando si è risvegliato dalle ferite, e che ha tenuto Meereen con lui e Tyrion mentre la regina era lontana.',
    },
  },
  misGreyWorm58: {
    character: 'grey-worm',
    type: { en: 'Beloved', it: 'Amato' },
    summary: {
      en: 'The Unsullied commander, whom she kissed when he woke from his wounds, and who held Meereen with her and Tyrion while the queen was gone.',
      it: 'Il comandante degli Immacolati, che lei ha baciato quando si è risvegliato dalle ferite, e che ha tenuto Meereen con lei e Tyrion mentre la regina era lontana.',
    },
  },
  greDaenerys59: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen he serves. When the masters demanded Grey Worm and Missandei back to be sold, she burned some of their ships, and Grey Worm cut the throats of two of the masters.',
      it: 'La regina che serve. Quando i padroni hanno preteso di riavere Verme Grigio e Missandei per venderli, lei ha bruciato alcune delle loro navi, e Verme Grigio ha tagliato la gola a due dei padroni.',
    },
  },
  greGrazdan59: {
    character: 'grazdan-mo-eraz',
    type: { en: 'Slain slaver', it: 'Schiavista ucciso' },
    summary: {
      en: 'The master of Yunkai, back with the slavers’ fleet, who wanted Grey Worm back to sell. After the battle Grey Worm cut his throat.',
      it: 'Il padrone di Yunkai, tornato con la flotta degli schiavisti, che voleva riavere Verme Grigio per venderlo. Dopo la battaglia Verme Grigio gli ha tagliato la gola.',
    },
  },
  greDaario59: {
    character: 'daario-naharis',
    type: { en: 'Comrade in arms', it: 'Compagno d’armi' },
    summary: {
      en: 'The sellsword captain, who found the queen with Jorah and led her Dothraki against the Sons of the Harpy in Meereen.',
      it: 'Il capitano mercenario, che ha ritrovato la regina con Jorah e ha guidato i dothraki di lei contro i Figli dell’Arpia a Meereen.',
    },
  },
  greDaenerys60: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen he serves, who sails for Westeros with Grey Worm and the Unsullied.',
      it: 'La regina che serve, che salpa per Westeros con Verme Grigio e gli Immacolati.',
    },
  },
  greTyrion60: {
    character: 'tyrion-lannister',
    type: { en: 'Hand of the Queen', it: 'Primo Cavaliere della regina' },
    summary: {
      en: 'Tyrion Lannister, who ruled Meereen with Grey Worm while the queen was gone, and whom she has named her Hand.',
      it: 'Tyrion Lannister, che ha governato Meereen con Verme Grigio mentre la regina era lontana, e che lei ha nominato suo Primo Cavaliere.',
    },
  },
  greDaario60: {
    character: 'daario-naharis',
    type: { en: 'Comrade in arms', it: 'Compagno d’armi' },
    summary: {
      en: 'The sellsword captain, whom the queen leaves in Meereen with the Second Sons to keep the peace.',
      it: 'Il capitano mercenario, che la regina lascia a Meereen con i Secondi Figli a mantenere la pace.',
    },
  },
  misTyrion52: {
    character: 'tyrion-lannister',
    type: { en: 'Ally', it: 'Alleato' },
    summary: {
      en: 'Tyrion Lannister, the queen’s adviser, who holds Meereen with Missandei and Grey Worm while she is gone. Tyrion walked up to the chained dragons alone and freed them.',
      it: 'Tyrion Lannister, il consigliere della regina, che tiene Meereen con Missandei e Verme Grigio mentre lei è lontana. Tyrion si è avvicinato da solo ai draghi incatenati e li ha liberati.',
    },
  },
  misGreyWorm52: {
    character: 'grey-worm',
    type: { en: 'Beloved', it: 'Amato' },
    summary: {
      en: 'The Unsullied commander, whom she kissed when he woke from his wounds. Grey Worm and Missandei hold Meereen with Tyrion while the queen is gone.',
      it: 'Il comandante degli Immacolati, che lei ha baciato quando si è risvegliato dalle ferite. Verme Grigio e Missandei tengono Meereen con Tyrion mentre la regina è lontana.',
    },
  },
  misTyrion54: {
    character: 'tyrion-lannister',
    type: { en: 'Ally', it: 'Alleato' },
    summary: {
      en: 'Tyrion Lannister, the queen’s adviser, who offered the masters seven years to end slavery in their cities. Missandei told Tyrion that he does not know what slavery is, but backed his offer before the freedmen.',
      it: 'Tyrion Lannister, il consigliere della regina, che ha offerto ai padroni sette anni per mettere fine alla schiavitù nelle loro città. Missandei ha detto a Tyrion che non sa che cosa sia la schiavitù, ma ha sostenuto l’offerta di Tyrion davanti ai liberti.',
    },
  },
  misGrazdan54: {
    character: 'grazdan-mo-eraz',
    type: { en: 'Master of Yunkai', it: 'Padrone di Yunkai' },
    summary: {
      en: 'A master of Yunkai, one of the three envoys who came to Meereen to hear Tyrion’s offer. Missandei warns Tyrion that the masters will use him.',
      it: 'Un padrone di Yunkai, uno dei tre inviati venuti a Meereen ad ascoltare l’offerta di Tyrion. Missandei avverte Tyrion che i padroni lo useranno.',
    },
  },
  misTyrion58: {
    character: 'tyrion-lannister',
    type: { en: 'Ally', it: 'Alleato' },
    summary: {
      en: 'Tyrion Lannister, the queen’s adviser, with whom she shared wine and a joke. When the masters’ fleet bombarded the city, Tyrion admitted his diplomacy had failed.',
      it: 'Tyrion Lannister, il consigliere della regina, con cui lei ha diviso il vino e una barzelletta. Quando la flotta dei padroni ha bombardato la città, Tyrion ha ammesso che la sua diplomazia era fallita.',
    },
  },
  misDaenerys58: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen she serves, who comes back to Meereen on Drogon as the masters’ fleet bombards the city.',
      it: 'La regina che serve, che torna a Meereen su Drogon mentre la flotta dei padroni bombarda la città.',
    },
  },
  misDaenerys59: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen she serves. When the masters demanded Missandei and Grey Worm back to be sold, the queen burned some of their ships.',
      it: 'La regina che serve. Quando i padroni hanno preteso di riavere Missandei e Verme Grigio per venderli, la regina ha bruciato alcune delle loro navi.',
    },
  },
  misGrazdan59: {
    character: 'grazdan-mo-eraz',
    type: { en: 'Slain slaver', it: 'Schiavista ucciso' },
    summary: {
      en: 'The master of Yunkai, back with the slavers’ fleet, who wanted Missandei back as a slave. After the battle Grey Worm cut his throat.',
      it: 'Il padrone di Yunkai, tornato con la flotta degli schiavisti, che voleva riavere Missandei come schiava. Dopo la battaglia Verme Grigio gli ha tagliato la gola.',
    },
  },
  misGreyWorm59: {
    character: 'grey-worm',
    type: { en: 'Beloved', it: 'Amato' },
    summary: {
      en: 'The Unsullied commander, whom she kissed when he woke from his wounds. After the battle Grey Worm cut the throats of two of the masters.',
      it: 'Il comandante degli Immacolati, che lei ha baciato quando si è risvegliato dalle ferite. Dopo la battaglia Verme Grigio ha tagliato la gola a due dei padroni.',
    },
  },
  misDaario59: {
    character: 'daario-naharis',
    type: { en: 'Sellsword captain', it: 'Capitano mercenario' },
    summary: {
      en: 'The sellsword captain, who found the queen with Jorah and led her Dothraki against the Sons of the Harpy in Meereen.',
      it: 'Il capitano mercenario, che ha ritrovato la regina con Jorah e ha guidato i dothraki di lei contro i Figli dell’Arpia a Meereen.',
    },
  },
  misDaenerys60: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen she serves, beside whom Missandei stands on the deck of the flagship as the fleet sails for Westeros.',
      it: 'La regina che serve, accanto a cui Missandei sta sul ponte della nave ammiraglia mentre la flotta salpa per Westeros.',
    },
  },
  misTyrion60: {
    character: 'tyrion-lannister',
    type: { en: 'Hand of the Queen', it: 'Primo Cavaliere della regina' },
    summary: {
      en: 'Tyrion Lannister, who ruled Meereen with Missandei’s help while the queen was gone, and whom the queen has named her Hand.',
      it: 'Tyrion Lannister, che ha governato Meereen con l’aiuto di Missandei mentre la regina era lontana, e che la regina ha nominato suo Primo Cavaliere.',
    },
  },
  misDaario60: {
    character: 'daario-naharis',
    type: { en: 'Sellsword captain', it: 'Capitano mercenario' },
    summary: {
      en: 'The sellsword captain, whom the queen leaves in Meereen with the Second Sons to keep the peace.',
      it: 'Il capitano mercenario, che la regina lascia a Meereen con i Secondi Figli a mantenere la pace.',
    },
  },
  graTyrion54: {
    character: 'tyrion-lannister',
    type: { en: 'Queen’s adviser', it: 'Consigliere della regina' },
    summary: {
      en: 'The queen’s adviser in Meereen, who offered him and the other masters seven years to end slavery, with payment for their losses, if their cities stop funding the Sons of the Harpy.',
      it: 'Il consigliere della regina a Meereen, che a lui e agli altri padroni ha offerto sette anni per mettere fine alla schiavitù, con un compenso per le perdite, se le loro città smettono di finanziare i Figli dell’Arpia.',
    },
  },
  graTyrion73: {
    character: 'tyrion-lannister',
    type: { en: 'Queen’s former adviser', it: 'Ex consigliere della regina' },
    summary: {
      en: 'Tyrion, then the queen’s adviser in Meereen, who offered him and the other masters seven years to end slavery, with payment for their losses, if their cities stop funding the Sons of the Harpy.',
      it: 'Tyrion, allora consigliere della regina a Meereen, che a lui e agli altri padroni ha offerto sette anni per mettere fine alla schiavitù, con un compenso per le perdite, se le loro città smettono di finanziare i Figli dell’Arpia.',
    },
  },
  graDaenerys54: {
    character: 'daenerys-targaryen',
    type: { en: 'Invader', it: 'Invasora' },
    summary: {
      en: 'The queen who took Yunkai and Meereen from the masters. Outside Yunkai he offered her gold to spare the city, and her dragons drove him off.',
      it: 'La regina che ha tolto Yunkai e Meereen ai padroni. Fuori Yunkai lui le ha offerto dell’oro perché risparmiasse la città, e i draghi di lei lo hanno scacciato.',
    },
  },
  graDaenerys59: {
    character: 'daenerys-targaryen',
    type: { en: 'Enemy', it: 'Nemica' },
    summary: {
      en: 'The dragon queen, back in Meereen. When he offered to let her leave if she gave up her Unsullied, her interpreter and her dragons, she rode Drogon against the masters’ fleet. After the battle Grey Worm cut his throat.',
      it: 'La regina dei draghi, tornata a Meereen. Quando lui le ha offerto di lasciarla andare se rinunciava agli Immacolati, alla sua interprete e ai draghi, lei ha cavalcato Drogon contro la flotta dei padroni. Dopo la battaglia Verme Grigio gli ha tagliato la gola.',
    },
  },
  graDaenerys73: {
    character: 'daenerys-targaryen',
    type: { en: 'Enemy', it: 'Nemica' },
    summary: {
      en: 'Daenerys, then the dragon queen, back in Meereen. When he offered to let her leave if she gave up her Unsullied, her interpreter and her dragons, she rode Drogon against the masters’ fleet. After the battle Grey Worm cut his throat.',
      it: 'Daenerys, allora regina dei draghi, tornata a Meereen. Quando lui le ha offerto di lasciarla andare se rinunciava agli Immacolati, alla sua interprete e ai draghi, lei ha cavalcato Drogon contro la flotta dei padroni. Dopo la battaglia Verme Grigio gli ha tagliato la gola.',
    },
  },
  graGreyWorm59: {
    character: 'grey-worm',
    type: { en: 'Killer', it: 'Uccisore' },
    summary: {
      en: 'The commander of the Unsullied, whom the masters wanted back to sell. After the battle Grey Worm cut his throat.',
      it: 'Il comandante degli Immacolati, che i padroni volevano riavere per venderlo. Dopo la battaglia Verme Grigio gli ha tagliato la gola.',
    },
  },
  // The books.
  graBDaenerys272: {
    character: 'daenerys-targaryen',
    type: { en: 'Invader', it: 'Invasora' },
    summary: {
      en: 'The queen who went on to take Meereen. Outside Yunkai he brought her gold to spare the city and threatened to sell her as a bedslave; she sent him back with his gold and a warning that she would attack in three days.',
      it: 'La regina che poi ha preso Meereen. Fuori Yunkai lui le ha portato oro perché risparmiasse la città e ha minacciato di venderla come schiava di letto; lei lo ha rimandato indietro con il suo oro e con l’avvertimento che avrebbe attaccato fra tre giorni.',
    },
  },
  daaBDaenerys295: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen he serves, to whom he came back from Lhazar with his company. His savage advice angered her, and she will not see Daario alone.',
      it: 'La regina che serve, presso cui è tornato da Lhazar con la sua compagnia. I consigli brutali di Daario l’hanno irritata, e lei non vuole vederlo da sola.',
    },
  },
  daaBDaenerys308: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen and lover', it: 'Regina e amante' },
    summary: {
      en: 'The queen he serves, who took him to her bed when he came back with sellswords who left Yunkai for him.',
      it: 'La regina che serve, che lo ha portato nel proprio letto quando lui è tornato con dei mercenari che avevano lasciato Yunkai per lui.',
    },
  },
  daaBDaenerys315: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen and lover', it: 'Regina e amante' },
    summary: {
      en: 'The queen he loves, who married Hizdahr for the peace of Meereen. Daario asked her to marry him instead, knowing she would not.',
      it: 'La regina che ama, che ha sposato Hizdahr per la pace di Meereen. Daario le ha chiesto di sposare lui, sapendo che non lo avrebbe fatto.',
    },
  },
  daaBQuentyn315: {
    character: 'quentyn-martell',
    type: { en: 'Dornish prince', it: 'Principe dorniano' },
    summary: {
      en: 'One of three Dornishmen who left the Windblown and came over to Daario, who brought them to the queen. Quentyn is a prince of Dorne.',
      it: 'Uno dei tre dorniani che hanno lasciato la Compagnia del Vento e sono passati con Daario, che li ha portati dalla regina. Quentyn è un principe di Dorne.',
    },
  },
  daaBQuentyn342: {
    character: 'quentyn-martell',
    type: { en: 'Late prince', it: 'Principe defunto' },
    summary: {
      en: 'One of three Dornishmen who left the Windblown and came over to Daario, who brought them to the queen. Quentyn was a prince of Dorne; Rhaegal burned him, and he died three days later.',
      it: 'Uno dei tre dorniani che hanno lasciato la Compagnia del Vento e sono passati con Daario, che li ha portati dalla regina. Quentyn era un principe di Dorne; Rhaegal lo ha bruciato, ed è morto tre giorni dopo.',
    },
  },
  daaBHizdahr315: {
    character: 'hizdahr-zo-loraq',
    type: { en: 'Rival', it: 'Rivale' },
    summary: {
      en: 'The nobleman the queen married for the peace of Meereen.',
      it: 'Il nobile che la regina ha sposato per la pace di Meereen.',
    },
  },
  daaBDaenerys322: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen and lover', it: 'Regina e amante' },
    summary: {
      en: 'The queen he loves, who gave him to the Yunkai’i as a hostage for the peace.',
      it: 'La regina che ama, che lo ha consegnato a Yunkai come ostaggio per la pace.',
    },
  },
  greBDaenerys302: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen who freed the Unsullied. He brought her word that Astapor has fallen and its sick survivors are fleeing toward Meereen.',
      it: 'La regina che ha liberato gli Immacolati. Lui le ha portato la notizia che Astapor è caduta e che i superstiti malati fuggono verso Meereen.',
    },
  },
  greBDaenerys308: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen who freed the Unsullied, who sent him with fifty men to wash and feed the sick Astapori outside the walls and burn their dead.',
      it: 'La regina che ha liberato gli Immacolati, e che lo ha mandato con cinquanta uomini a lavare e nutrire gli astapori malati fuori dalle mura e a bruciarne i morti.',
    },
  },
  greBDaenerys342: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen who freed the Unsullied, missing since she flew from the great pit on Drogon’s back.',
      it: 'La regina che ha liberato gli Immacolati, scomparsa da quando è volata via dalla grande fossa in groppa a Drogon.',
    },
  },
  greBBarristan342: {
    character: 'barristan-selmy',
    type: { en: 'Hand of the Queen', it: 'Primo Cavaliere della regina' },
    summary: {
      en: 'The old knight who leads the council ruling Meereen in the queen’s absence. With Grey Worm and the council, Barristan plans battle against the Yunkai’i.',
      it: 'Il vecchio cavaliere che guida il consiglio che governa Meereen in assenza della regina. Con Verme Grigio e il consiglio, Barristan prepara la battaglia contro Yunkai.',
    },
  },
  misBDaenerys283: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen she serves, who offered to send her home to Naath when the Sons of the Harpy killed one of Missandei’s brothers. Missandei feels safer with the queen.',
      it: 'La regina che serve, che si è offerta di rimandarla a casa, a Naath, quando i Figli dell’Arpia hanno ucciso uno dei fratelli di Missandei. Missandei si sente più al sicuro con la regina.',
    },
  },
  misBDaenerys322: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen she serves, whom Missandei comforted on the night of the peace feast with talk of Naath.',
      it: 'La regina che serve, che Missandei ha consolato la notte del banchetto per la pace parlandole di Naath.',
    },
  },
  misBDaenerys327: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen she serves, carried off from the great pit on Drogon’s back. Missandei is sure the queen would not leave them behind.',
      it: 'La regina che serve, portata via dalla grande fossa in groppa a Drogon. Missandei è sicura che la regina non li abbandonerebbe.',
    },
  },
  misBBarristan327: {
    character: 'barristan-selmy',
    type: { en: 'Protector', it: 'Protettore' },
    summary: {
      en: 'The old knight of the queen’s guard, to whom Missandei brings Skahaz’s request for a secret meeting.',
      it: 'Il vecchio cavaliere della guardia della regina, a cui Missandei porta la richiesta di Skahaz di un incontro segreto.',
    },
  },
  misBBarristan342: {
    character: 'barristan-selmy',
    type: { en: 'Hand of the Queen', it: 'Primo Cavaliere della regina' },
    summary: {
      en: 'The old knight who rules Meereen as the queen’s Hand until she returns. Missandei was the only one who would help Barristan tend the dying Quentyn.',
      it: 'Il vecchio cavaliere che governa Meereen come Primo Cavaliere della regina finché lei non torna. Missandei è stata l’unica disposta ad aiutare Barristan a curare Quentyn morente.',
    },
  },
  misBQuentyn342: {
    character: 'quentyn-martell',
    type: { en: 'Late prince', it: 'Principe defunto' },
    summary: {
      en: 'The prince of Dorne, burned when he tried to tame the queen’s dragons. Missandei helped Barristan tend Quentyn for the three days he took to die.',
      it: 'Il principe di Dorne, bruciato quando ha cercato di domare i draghi della regina. Missandei ha aiutato Barristan a curare Quentyn nei tre giorni che ci ha messo a morire.',
    },
  },
} satisfies Record<string, Relationship>

const riverlands6 = {
  // Walder Rivers, the books: the embassy told in the past from Catelyn VII
  // (195). The ghost of High Heart, the books: the wedding past at 268.
  wriWalder195: {
    character: 'walder-frey',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'His father, the lord of the Twins, whose terms he and Lothar brought to Riverrun.',
      it: 'Suo padre, il signore delle Torri Gemelle, di cui lui e Lothar hanno portato le condizioni a Delta delle Acque.',
    },
  },
  wriLothar195: {
    character: 'lothar-frey',
    type: { en: 'Half-brother', it: 'Fratellastro' },
    summary: {
      en: 'His father’s son, who spoke for Lord Walder at Riverrun.',
      it: 'Il figlio di suo padre, che ha parlato per lord Walder a Delta delle Acque.',
    },
  },
  ghoArya268: {
    character: 'arya-stark',
    type: { en: 'Girl she sent away', it: 'Ragazza che ha scacciato' },
    summary: {
      en: 'A girl among the outlaws who frightened her. She bade the girl leave, then told Beric to seek the girl’s mother at the Twins, where a wedding was to be held.',
      it: 'Una ragazza tra i fuorilegge che la spaventava. Le ha ordinato di andarsene, poi ha detto a Beric di cercare la madre di lei alle Torri Gemelle, dove ci sarebbe stato un matrimonio.',
    },
  },

  lotWalder60: {
    character: 'walder-frey',
    type: { en: 'Late father', it: 'Padre defunto' },
    summary: {
      en: 'His father, who blamed Lothar and Walder Rivers for losing Riverrun. Arya Stark served Lord Walder a pie made from the two sons, then cut Lord Walder’s throat.',
      it: 'Suo padre, che ha accusato Lothar e Walder Rivers di aver perso Delta delle Acque. Arya Stark ha servito a lord Walder un pasticcio fatto con i due figli, poi gli ha tagliato la gola.',
    },
  },
  lotRivers60: {
    character: 'walder-rivers',
    type: { en: 'Late brother', it: 'Fratello defunto' },
    summary: {
      en: 'Lord Walder’s bastard son, who shared the blame for losing Riverrun with Lothar. Arya Stark killed them both.',
      it: 'Il figlio bastardo di lord Walder, che con Lothar ha avuto la colpa della perdita di Delta delle Acque. Arya Stark li ha uccisi entrambi.',
    },
  },
  lotArya60: {
    character: 'arya-stark',
    type: { en: 'Killer', it: 'Assassina' },
    summary: {
      en: 'Arya Stark, disguised as a serving girl at the Twins, who killed Lothar and baked him into a pie for Lord Walder.',
      it: 'Arya Stark, travestita da serva alle Torri Gemelle, che ha ucciso Lothar e lo ha cotto in un pasticcio per lord Walder.',
    },
  },
  wriWalder60: {
    character: 'walder-frey',
    type: { en: 'Late father', it: 'Padre defunto' },
    summary: {
      en: 'His father, who blamed Walder Rivers and Lothar for losing Riverrun. Arya Stark served Lord Walder a pie made from the two sons, then cut Lord Walder’s throat.',
      it: 'Suo padre, che ha accusato Walder Rivers e Lothar di aver perso Delta delle Acque. Arya Stark ha servito a lord Walder un pasticcio fatto con i due figli, poi gli ha tagliato la gola.',
    },
  },
  wriLothar60: {
    character: 'lothar-frey',
    type: { en: 'Late brother', it: 'Fratello defunto' },
    summary: {
      en: 'Lord Walder’s son, who shared the blame for losing Riverrun with Walder Rivers. Arya Stark killed them both.',
      it: 'Il figlio di lord Walder, che con Walder Rivers ha avuto la colpa della perdita di Delta delle Acque. Arya Stark li ha uccisi entrambi.',
    },
  },
  wriArya60: {
    character: 'arya-stark',
    type: { en: 'Killer', it: 'Assassina' },
    summary: {
      en: 'Arya Stark, disguised as a serving girl at the Twins, who killed Walder Rivers and baked him into a pie for Lord Walder.',
      it: 'Arya Stark, travestita da serva alle Torri Gemelle, che ha ucciso Walder Rivers e lo ha cotto in un pasticcio per lord Walder.',
    },
  },
  rosEdmure60: {
    character: 'edmure-tully',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'The lord she married at the Twins, the father of her son. After yielding Riverrun, Edmure is back in the dungeons of the Twins.',
      it: 'Il lord che ha sposato alle Torri Gemelle, padre di suo figlio. Dopo aver ceduto Delta delle Acque, Edmure è di nuovo nelle segrete delle Torri Gemelle.',
    },
  },
  rosEdmure73: {
    character: 'edmure-tully',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'The lord she married at the Twins, the father of her son. After yielding Riverrun, Edmure went back to the dungeons of the Twins, and was later freed.',
      it: 'Il lord che ha sposato alle Torri Gemelle, padre di suo figlio. Dopo aver ceduto Delta delle Acque, Edmure è tornato nelle segrete delle Torri Gemelle, e in seguito è stato liberato.',
    },
  },
  rosWalder60: {
    character: 'walder-frey',
    type: { en: 'Late father', it: 'Padre defunto' },
    summary: {
      en: 'Her father, who gave her to Edmure. Arya Stark cut Walder’s throat in the hall of the Twins.',
      it: 'Suo padre, che l’ha data in sposa a Edmure. Arya Stark ha tagliato la gola a Walder nella sala delle Torri Gemelle.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Stage 6 (#1964), the Wall: Tormund in both media, and the books' Val and
 * Mance at Castle Black. Ordering numbers as in `wall6` of
 * season-1.relationships.ts.
 */
const wall6 = {
  // Tormund, the show.
  toEdd52: {
    character: 'eddison-tollett',
    type: { en: 'Crow', it: 'Corvo' },
    summary: {
      en: 'The crow who comes for Tormund’s people when the mutineers kill Jon. Edd and the free folk take Castle Black almost without bloodshed.',
      it: 'Il corvo che viene a chiamare la gente di Tormund quando gli ammutinati uccidono Jon. Edd e il popolo libero prendono Castello Nero quasi senza spargimento di sangue.',
    },
  },
  toAlliser52: {
    character: 'alliser-thorne',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'The knight he once wounded, who led the mutiny. Tormund’s wildlings take him and send him to the ice cells.',
      it: 'Il cavaliere che un tempo ha ferito, a capo dell’ammutinamento. I bruti di Tormund lo catturano e lo mandano nelle celle di ghiaccio.',
    },
  },
  toJon52: {
    character: 'jon-snow',
    type: { en: 'Ally', it: 'Alleato' },
    summary: {
      en: 'The crow who brought the free folk through the Wall. Seeing Jon’s body on the table, Tormund had his men gather wood for a pyre.',
      it: 'Il corvo che ha fatto passare il popolo libero oltre la Barriera. Alla vista del corpo di Jon sul tavolo, Tormund ha mandato i suoi uomini a raccogliere legna per una pira.',
    },
  },
  toOlly52: {
    character: 'olly',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'The boy who rushes Tormund with a sword. Tormund disarms him with ease.',
      it: 'Il ragazzo che si scaglia contro Tormund con una spada. Tormund lo disarma senza fatica.',
    },
  },
  toJon53: {
    character: 'jon-snow',
    type: { en: 'Ally', it: 'Alleato' },
    summary: {
      en: 'The crow, alive again. Tormund jokes with Jon in the yard and hugs him hard.',
      it: 'Il corvo, di nuovo vivo. Tormund scherza con Jon nel cortile e lo stringe in un forte abbraccio.',
    },
  },
  toAlliser53: {
    character: 'alliser-thorne',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'The knight he once wounded, hanged by Jon for the mutiny.',
      it: 'Il cavaliere che un tempo ha ferito, impiccato da Jon per l’ammutinamento.',
    },
  },
  toOlly53: {
    character: 'olly',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'The boy who rushed Tormund with a sword, hanged by Jon with the mutineers.',
      it: 'Il ragazzo che si è scagliato contro Tormund con una spada, impiccato da Jon con gli ammutinati.',
    },
  },
  toJon54: {
    character: 'jon-snow',
    type: { en: 'Ally', it: 'Alleato' },
    summary: {
      en: 'Jon, who means to fight Ramsay. Tormund can give him some two thousand fighters, far fewer than Ramsay has.',
      it: 'Jon, che vuole combattere Ramsay. Tormund può dargli circa duemila combattenti, molti meno di quelli di Ramsay.',
    },
  },
  toJon57: {
    character: 'jon-snow',
    type: { en: 'Ally', it: 'Alleato' },
    summary: {
      en: 'Jon, whom Tormund helps win over the free folk’s elders. When the free folk say they will do a thing, Tormund tells him, they do it.',
      it: 'Jon, che Tormund aiuta a convincere gli anziani del popolo libero. Quando il popolo libero dice che farà una cosa, gli spiega Tormund, la fa.',
    },
  },
  toSmalljon59: {
    character: 'smalljon-umber',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'Smalljon Umber, then lord of Last Hearth, who fought for Ramsay. Tormund tears out his throat with his teeth and stabs him to death.',
      it: 'Smalljon Umber, allora lord di Ultimo Focolare, che combatteva per Ramsay. Tormund gli strappa la gola a morsi e lo finisce a pugnalate.',
    },
  },
  toDavos59: {
    character: 'davos-seaworth',
    type: { en: 'Ally', it: 'Alleato' },
    summary: {
      en: 'Stannis’s former Hand. The night before the battle, he and Tormund agree they may each have served the wrong king.',
      it: 'L’ex Primo Cavaliere di Stannis. La notte prima della battaglia, lui e Tormund ammettono di aver forse servito il re sbagliato.',
    },
  },
  toJon59: {
    character: 'jon-snow',
    type: { en: 'Ally', it: 'Alleato' },
    summary: {
      en: 'Jon, beside whom Tormund fights. When the knights of the Vale break Ramsay’s army, Jon and Tormund chase Ramsay into Winterfell.',
      it: 'Jon, accanto al quale Tormund combatte. Quando i cavalieri della Valle spezzano l’esercito di Ramsay, Jon e Tormund inseguono Ramsay fino a Grande Inverno.',
    },
  },
  toYohn60: {
    character: 'yohn-royce',
    type: { en: 'Lord of the Vale', it: 'Lord della Valle' },
    summary: {
      en: 'A lord of the Vale, who calls the free folk invaders. Tormund answers that they were invited.',
      it: 'Un lord della Valle, che chiama invasori i bruti. Tormund risponde che sono stati invitati.',
    },
  },
  toJon60: {
    character: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    summary: {
      en: 'Jon, hailed King in the North in Winterfell’s hall.',
      it: 'Jon, acclamato Re del Nord nella sala di Grande Inverno.',
    },
  },
  // Tormund, the books.
  toJon325: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The Lord Commander, whose terms Tormund accepts. Tormund’s people may pass the Wall for a hundred boys as hostages and all their valuables.',
      it: 'Il Lord Comandante, di cui Tormund accetta le condizioni. La gente di Tormund potrà passare la Barriera in cambio di cento ragazzi come ostaggi e di tutti gli oggetti di valore.',
    },
  },
  toVal325: {
    character: 'val',
    type: { en: 'Envoy', it: 'Messaggera' },
    summary: {
      en: 'Dalla’s sister, who found him in the haunted forest and brought him Jon’s offer.',
      it: 'La sorella di Dalla, che lo ha trovato nella Foresta Stregata e gli ha portato l’offerta di Jon.',
    },
  },
  toJon330: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The Lord Commander. Tormund leads three thousand of his people through the gate and gives his own son as a hostage, whom Jon takes as a squire. Tormund says the horn Melisandre burned was not the Horn of Joramun.',
      it: 'Il Lord Comandante. Tormund guida tremila dei suoi attraverso la porta e consegna come ostaggio il proprio figlio, che Jon prende come scudiero. Tormund dice che il corno bruciato da Melisandre non era il Corno di Joramun.',
    },
  },
  toJon341: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The Lord Commander, who plans the rescue at Hardhome with Tormund. After Ramsay’s letter Jon means to ride to Winterfell, and to put Tormund in command at Hardhome.',
      it: 'Il Lord Comandante, che prepara con Tormund i soccorsi ad Aspra Dimora. Dopo la lettera di Ramsay, Jon vuole andare a Grande Inverno e affidare a Tormund il comando ad Aspra Dimora.',
    },
  },
  toGerrick341: {
    character: 'gerrick-kingsblood',
    type: { en: 'Wildling', it: 'Bruto' },
    summary: {
      en: 'A wildling whom the queen hails as King of the Wildlings, of Raymun Redbeard’s line. Tormund says Gerrick comes from Raymun’s younger brother.',
      it: 'Un bruto che la regina proclama Re dei bruti, della stirpe di Raymun Barbarossa. Tormund dice che Gerrick discende dal fratello minore di Raymun.',
    },
  },
  // Val, the books.
  vaJon311: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The Lord Commander, who sends her into the haunted forest to find Tormund and offer his people shelter. Jon tells her the Wall killed Jarl, not Jon. She promises to be back by the full moon.',
      it: 'Il Lord Comandante, che la manda nella Foresta Stregata a cercare Tormund e a offrire riparo alla sua gente. Jon le dice che a uccidere Jarl è stata la Barriera, non lui. Lei promette di tornare entro la luna piena.',
    },
  },
  vaGilly311: {
    character: 'gilly',
    type: { en: 'Craster’s daughter', it: 'Figlia di Craster' },
    summary: {
      en: 'Craster’s daughter, who left her own son at Castle Black. Val calls the boy Monster, and warns Jon to keep him away from Melisandre.',
      it: 'La figlia di Craster, che ha lasciato il proprio figlio a Castello Nero. Val chiama il bambino Mostro, e avverte Jon di tenerlo lontano da Melisandre.',
    },
  },
  vaTormund311: {
    character: 'tormund',
    type: {
      en: 'Chief she was sent to find',
      it: 'Capo che è stata mandata a cercare',
    },
    summary: {
      en: 'The wildling chief she was sent to find beyond the Wall.',
      it: 'Il capo dei bruti che è stata mandata a cercare oltre la Barriera.',
    },
  },
  vaMance311: {
    character: 'mance-rayder',
    type: { en: 'Sister’s husband', it: 'Marito della sorella' },
    summary: {
      en: 'Her sister’s husband. Melisandre spared him from the fire and sent him south in disguise.',
      it: 'Il marito di sua sorella. Melisandre lo ha risparmiato dal fuoco e lo ha mandato a sud sotto mentite spoglie.',
    },
  },
  vaJon325: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The Lord Commander, with whom she goes to tell the queen of his bargain with Tormund.',
      it: 'Il Lord Comandante, con cui va a riferire alla regina l’accordo con Tormund.',
    },
  },
  vaSelyse325: {
    character: 'selyse-baratheon',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The southern queen, who expects the free folk to kneel. Val tells her that they do not.',
      it: 'La regina del sud, che si aspetta che il popolo libero si inginocchi. Val le dice che non lo fa.',
    },
  },
  vaShireen325: {
    character: 'shireen-baratheon',
    type: { en: 'Princess', it: 'Principessa' },
    summary: {
      en: 'The queen’s daughter, whose greyscale Val calls death. Val wants the baby kept away from Shireen.',
      it: 'La figlia della regina, il cui morbo grigio Val chiama morte. Val vuole che il bambino sia tenuto lontano da Shireen.',
    },
  },
  vaTormund325: {
    character: 'tormund',
    type: { en: 'Wildling chief', it: 'Capo dei bruti' },
    summary: {
      en: 'The wildling chief she brought back to the Wall with his people.',
      it: 'Il capo dei bruti che ha riportato alla Barriera con la sua gente.',
    },
  },
  // Mance Rayder, the books.
  maMelisandre303: {
    character: 'melisandre',
    type: { en: 'Priestess', it: 'Sacerdotessa' },
    summary: {
      en: 'The red priestess, who spared him from the fire and gave his face to the Lord of Bones, burned in his place. She wants him to bring Jon the girl she saw in her flames.',
      it: 'La sacerdotessa rossa, che lo ha risparmiato dal fuoco e ha dato il suo volto al Lord delle Ossa, bruciato al suo posto. Vuole che lui porti a Jon la ragazza vista nelle fiamme.',
    },
  },
  maLordOfBones303: {
    character: 'lord-of-bones',
    type: { en: 'Raider', it: 'Razziatore' },
    summary: {
      en: 'The raider burned in the cage in his place, wearing his face.',
      it: 'Il razziatore bruciato nella gabbia al suo posto, con il suo volto.',
    },
  },
  maJon303: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The Lord Commander, who thought Mance burned and had the burning ended with arrows. Melisandre shows Jon that the man burned was the Lord of Bones.',
      it: 'Il Lord Comandante, che credeva Mance bruciato e ha fatto porre fine al rogo con le frecce. Melisandre mostra a Jon che l’uomo bruciato era il Lord delle Ossa.',
    },
  },
  maRamsay341: {
    character: 'ramsay-snow',
    type: { en: 'Letter writer', it: 'Autore della lettera' },
    summary: {
      en: 'Ramsay Bolton, whose letter to Jon claims that he holds Mance in a cage and has flayed his spearwives.',
      it: 'Ramsay Bolton, la cui lettera a Jon sostiene di tenere Mance in gabbia e di aver scuoiato le sue mogli di lancia.',
    },
  },
  toMance325: {
    character: 'mance-rayder',
    type: { en: 'Former King-Beyond-the-Wall', it: 'Ex Re oltre la Barriera' },
    summary: {
      en: 'The former King-Beyond-the-Wall, taken when Stannis’s knights broke the free folk. Tormund believes Mance burned at Castle Black.',
      it: 'L’ex Re oltre la Barriera, catturato quando i cavalieri di Stannis hanno spezzato il popolo libero. Tormund crede che Mance sia bruciato a Castello Nero.',
    },
  },
  toMance341: {
    character: 'mance-rayder',
    type: { en: 'Former King-Beyond-the-Wall', it: 'Ex Re oltre la Barriera' },
    summary: {
      en: 'The former King-Beyond-the-Wall, taken when Stannis’s knights broke the free folk. Ramsay Bolton’s letter to Jon claims to hold Mance in a cage.',
      it: 'L’ex Re oltre la Barriera, catturato quando i cavalieri di Stannis hanno spezzato il popolo libero. La lettera di Ramsay Bolton a Jon sostiene di tenere Mance in gabbia.',
    },
  },
  toStannis325: {
    character: 'stannis-baratheon',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'The king whose knights broke Tormund’s spearmen beneath the Wall. Stannis has since marched south against the Boltons.',
      it: 'Il re i cui cavalieri hanno spezzato i lancieri di Tormund sotto la Barriera. Da allora Stannis è partito verso sud contro i Bolton.',
    },
  },
  toStannis341: {
    character: 'stannis-baratheon',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'The king whose knights broke Tormund’s spearmen beneath the Wall. Ramsay Bolton’s letter to Jon claims Stannis died in battle.',
      it: 'Il re i cui cavalieri hanno spezzato i lancieri di Tormund sotto la Barriera. La lettera di Ramsay Bolton a Jon sostiene che Stannis è morto in battaglia.',
    },
  },
  maVal303: {
    character: 'val',
    type: { en: 'Wife’s sister', it: 'Sorella della moglie' },
    summary: {
      en: 'His wife’s sister, taken captive with the free folk beneath the Wall.',
      it: 'La sorella di sua moglie, fatta prigioniera con il popolo libero sotto la Barriera.',
    },
  },
  maVal341: {
    character: 'val',
    type: { en: 'Wife’s sister', it: 'Sorella della moglie' },
    summary: {
      en: 'His wife’s sister. Jon freed her to find Tormund, and she came back with the free folk.',
      it: 'La sorella di sua moglie. Jon l’ha liberata perché cercasse Tormund, e lei è tornata con il popolo libero.',
    },
  },
  maMelisandre341: {
    character: 'melisandre',
    type: { en: 'Priestess', it: 'Sacerdotessa' },
    summary: {
      en: 'The red priestess, who spared him from the fire and sent him south with six spearwives to find a girl she saw in her flames.',
      it: 'La sacerdotessa rossa, che lo ha risparmiato dal fuoco e lo ha mandato a sud con sei mogli di lancia a cercare una ragazza vista nelle fiamme.',
    },
  },
  maJon341: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The Lord Commander, who sent him south on Melisandre’s word. Ramsay Bolton’s letter to Jon claims Mance is caged at Winterfell.',
      it: 'Il Lord Comandante, che lo ha mandato a sud sulla parola di Melisandre. La lettera di Ramsay Bolton a Jon sostiene che Mance è in gabbia a Grande Inverno.',
    },
  },
  toMance272: {
    character: 'mance-rayder',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The King-Beyond-the-Wall, taken when Stannis’s knights broke the free folk.',
      it: 'Il Re oltre la Barriera, catturato quando i cavalieri di Stannis hanno spezzato il popolo libero.',
    },
  },
  toMance272B303: {
    character: 'mance-rayder',
    type: { en: 'Former King-Beyond-the-Wall', it: 'Ex Re oltre la Barriera' },
    summary: {
      en: 'The former King-Beyond-the-Wall, taken when Stannis’s knights broke the free folk.',
      it: 'L’ex Re oltre la Barriera, catturato quando i cavalieri di Stannis hanno spezzato il popolo libero.',
    },
  },
  toStannis272: {
    character: 'stannis-baratheon',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'The king whose knights broke Tormund’s spearmen beneath the Wall.',
      it: 'Il re i cui cavalieri hanno spezzato i lancieri di Tormund sotto la Barriera.',
    },
  },
  vaMance272: {
    character: 'mance-rayder',
    type: { en: 'Sister’s husband', it: 'Marito della sorella' },
    summary: {
      en: 'Her sister’s husband, a captive at Castle Black.',
      it: 'Il marito di sua sorella, tenuto prigioniero a Castello Nero.',
    },
  },
  vaMance282: {
    character: 'mance-rayder',
    type: { en: 'Sister’s husband', it: 'Marito della sorella' },
    summary: {
      en: 'Her sister’s husband, burned in a cage before the free folk.',
      it: 'Il marito di sua sorella, bruciato in una gabbia davanti al popolo libero.',
    },
  },
  vaMance303: {
    character: 'mance-rayder',
    type: { en: 'Sister’s husband', it: 'Marito della sorella' },
    summary: {
      en: 'Her sister’s husband. Melisandre spared him from the fire, and another man burned in his place.',
      it: 'Il marito di sua sorella. Melisandre lo ha risparmiato dal fuoco, e al suo posto è bruciato un altro uomo.',
    },
  },
  vaJon272: {
    character: 'jon-snow',
    type: { en: 'Crow', it: 'Corvo' },
    summary: {
      en: 'The crow who told her she might not bring her sister’s son to Mance. Jon is now Lord Commander.',
      it: 'Il corvo che le ha detto che non poteva portare da Mance il figlio di sua sorella. Ora Jon è Lord Comandante.',
    },
  },
  toMance51: {
    character: 'mance-rayder',
    type: { en: 'Late king', it: 'Re defunto' },
    summary: {
      en: 'The late King-Beyond-the-Wall. Stannis had Mance burned for refusing to kneel, and an arrow from Jon ended it.',
      it: 'Il defunto Re oltre la Barriera. Stannis ha fatto bruciare Mance perché rifiutava di inginocchiarsi, e una freccia di Jon ha posto fine a tutto.',
    },
  },
  toMance282: {
    character: 'mance-rayder',
    type: { en: 'Late king', it: 'Re defunto' },
    summary: {
      en: 'The King-Beyond-the-Wall, taken when Stannis’s knights broke the free folk, and burned in a cage at Castle Black.',
      it: 'Il Re oltre la Barriera, catturato quando i cavalieri di Stannis hanno spezzato il popolo libero, e bruciato in una gabbia a Castello Nero.',
    },
  },
  toJon272: {
    character: 'jon-snow',
    type: { en: 'Crow', it: 'Corvo' },
    summary: {
      en: 'The crow who came to parley for the Watch. Tormund greeted him almost as a friend, took him to Mance and defended Jon’s right to speak. Jon is now Lord Commander.',
      it: 'Il corvo venuto a trattare per i Guardiani della notte. Tormund lo ha accolto quasi come un amico, lo ha portato da Mance e ha difeso il diritto di Jon a parlare. Ora Jon è Lord Comandante.',
    },
  },
  maJon272: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The crow once sent to treat with him. Mance showed Jon the Horn of Winter and offered it for passage south of the Wall, and during the parley Stannis’s knights attacked. Jon is now Lord Commander.',
      it: 'Il corvo un tempo mandato a trattare con lui. Mance ha mostrato a Jon il Corno dell’Inverno e glielo ha offerto in cambio del passaggio a sud della Barriera, e durante il colloquio i cavalieri di Stannis hanno attaccato. Ora Jon è Lord Comandante.',
    },
  },
  maVal272: {
    character: 'val',
    type: { en: 'Wife’s sister', it: 'Sorella della moglie' },
    summary: {
      en: 'His wife’s sister, held at Castle Black. Jon would not let her bring the baby to Mance.',
      it: 'La sorella di sua moglie, tenuta a Castello Nero. Jon non le ha permesso di portare il bambino da Mance.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Stage 6, Dorne and the Reach (#1971): Ellaria's stage-6 snapshots and
 * Olenna's card on her at the alliance. The show: "The Red Woman" (51),
 * her coup, and "The Winds of Winter" (60), the Water Gardens (Game of
 * Thrones Wiki, the episode pages and Ellaria Sand). The books: the Mountain
 * is dead from stage 5 (243), so his card changes at the stage's first
 * chapter (272), and The Watcher (310), the feast for Ser Balon (A Wiki of
 * Ice and Fire, Chapter 38 and Ellaria Sand).
 */
const dorne6 = {
  ellDoran51: {
    character: 'doran-martell',
    type: { en: 'Prince she kills', it: 'Principe che uccide' },
    summary: {
      en: 'Oberyn’s brother, who let the Lannisters go unpunished. In the Water Gardens, as word of Myrcella’s death arrives, Ellaria stabs Doran and leaves him to bleed to death. Doran begs her to spare his son, and Ellaria refuses.',
      it: 'Il fratello di Oberyn, che ha lasciato impuniti i Lannister. Nei Giardini dell’Acqua, mentre arriva la notizia della morte di Myrcella, Ellaria pugnala Doran e lo lascia morire dissanguato. Doran la supplica di risparmiare il figlio, ed Ellaria rifiuta.',
    },
  },
  ellTrystane51: {
    character: 'trystane-martell',
    type: { en: 'Doran’s son', it: 'Figlio di Doran' },
    summary: {
      en: 'Prince Doran’s son. Ellaria sends Obara and another Sand Snake to Trystane’s ship, where Obara kills Trystane with a spear.',
      it: 'Il figlio del principe Doran. Ellaria manda Obara e un’altra Serpe delle Sabbie sulla nave di Trystane, dove Obara uccide Trystane con la lancia.',
    },
  },
  ellObara51: {
    character: 'obara-sand',
    type: { en: 'Oberyn’s daughter', it: 'Figlia di Oberyn' },
    summary: {
      en: 'Oberyn’s eldest daughter, whom Ellaria sends to kill Trystane. Obara drives a spear through the back of Trystane’s head.',
      it: 'La figlia maggiore di Oberyn, che Ellaria manda a uccidere Trystane. Obara trafigge Trystane alla nuca con la lancia.',
    },
  },
  ellOlenna60: {
    character: 'olenna-tyrell',
    type: { en: 'Ally', it: 'Alleata' },
    summary: {
      en: 'Olenna Tyrell, whose son and grandchildren died in the Great Sept. In the Water Gardens Ellaria offers Olenna justice and vengeance against Cersei, who has made war on them both.',
      it: 'Olenna Tyrell, il cui figlio e i cui nipoti sono morti nel Grande Tempio di Baelor. Nei Giardini dell’Acqua Ellaria offre a Olenna giustizia e vendetta contro Cersei, che ha mosso guerra a entrambe.',
    },
  },
  ellVarys60: {
    character: 'varys',
    type: { en: 'Ally', it: 'Alleato' },
    summary: {
      en: 'The former master of whisperers. In the Water Gardens Varys steps out as Ellaria makes her offer to Olenna, and names its aim: fire and blood.',
      it: 'L’ex maestro dei sussurri. Nei Giardini dell’Acqua Varys si fa avanti mentre Ellaria fa la propria offerta a Olenna, e ne dice lo scopo: fuoco e sangue.',
    },
  },
  ellGregor272: {
    character: 'gregor-clegane',
    type: { en: 'Oberyn’s killer', it: 'Uccisore di Oberyn' },
    summary: {
      en: 'The Mountain, who killed Oberyn with his bare hands before her eyes. The Mountain has since died too.',
      it: 'La Montagna, che ha ucciso Oberyn a mani nude sotto gli occhi di Ellaria. In seguito anche la Montagna è morta.',
    },
  },
  ellDoran310: {
    character: 'doran-martell',
    type: { en: 'Prince of Dorne', it: 'Principe di Dorne' },
    summary: {
      en: 'Oberyn’s brother, who feasts Ser Balon at Sunspear. In Doran’s solar Ellaria begs that the Mountain’s death be an end to vengeance, and Doran sends her to her daughters, promising they will come to no harm.',
      it: 'Il fratello di Oberyn, che accoglie ser Balon con un banchetto a Lancia del Sole. Nelle stanze di Doran Ellaria chiede che la morte della Montagna metta fine alla vendetta, e Doran la manda dalle figlie, promettendo che non verrà fatto loro alcun male.',
    },
  },
  ellObara310: {
    character: 'obara-sand',
    type: { en: 'Oberyn’s daughter', it: 'Figlia di Oberyn' },
    summary: {
      en: 'Oberyn’s eldest daughter, freed from the Spear Tower, who calls the Mountain’s death a start. Ellaria fears where such vengeance will lead her own daughters.',
      it: 'La figlia maggiore di Oberyn, liberata dalla torre, che chiama la morte della Montagna un inizio. Ellaria teme dove una simile vendetta porterà le proprie figlie.',
    },
  },
  ellGregor310: {
    character: 'gregor-clegane',
    type: { en: 'Oberyn’s killer', it: 'Uccisore di Oberyn' },
    summary: {
      en: 'The Mountain, who killed Oberyn before her eyes and has since died. At Sunspear Ellaria murmurs a prayer as the Mountain’s skull is unveiled.',
      it: 'La Montagna, che ha ucciso Oberyn sotto gli occhi di Ellaria ed è morta in seguito. A Lancia del Sole Ellaria mormora una preghiera quando viene scoperto il teschio della Montagna.',
    },
  },
  oleEllaria60: {
    character: 'ellaria-sand',
    type: { en: 'Ally', it: 'Alleata' },
    summary: {
      en: 'Ellaria Sand, who killed Prince Doran and took Dorne. In the Water Gardens Ellaria offers Olenna justice and vengeance against Cersei, and Varys steps out to name its aim: fire and blood.',
      it: 'Ellaria Sand, che ha ucciso il principe Doran e ha preso Dorne. Nei Giardini dell’Acqua Ellaria offre a Olenna giustizia e vendetta contro Cersei, e Varys si fa avanti a dirne lo scopo: fuoco e sangue.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Stage 7, the war in the south (#2618): Olenna's season-7 snapshots, the
 * show's alone. "Stormborn" (62): she sits at Daenerys's council on
 * Dragonstone, balks with Ellaria at spending her own soldiers on Tyrion's
 * siege of King's Landing, then counsels Daenerys alone. "The Queen's
 * Justice" (63): Jaime's army takes Highgarden, and Olenna drinks the poison
 * Jaime gives her and owns to Joffrey's death; she keeps these cards. Every
 * fact is from the Game of Thrones Wiki's pages of both episodes and of
 * Olenna Tyrell, read through its API; chapter 344 only orders each entry.
 * The inventory is docs/content-provenance/game-of-thrones-season-7-south.md.
 */
const south7 = {
  oleDaenerys62: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen she backs', it: 'Regina che sostiene' },
    summary: {
      en: 'The Targaryen queen, whose council Olenna joins on Dragonstone. Olenna warns her that she must be feared as well as loved. Afterwards, alone with her, Olenna doubts that any peace will last, and tells her that the lords are sheep, and she is a dragon.',
      it: 'La regina Targaryen, al cui consiglio Olenna siede a Roccia del Drago. Olenna l’avverte che deve farsi temere oltre che amare. Poi, da sola con lei, Olenna dubita che una pace possa durare, e le dice che i lord sono pecore, e lei è un drago.',
    },
  },
  oleDaenerys73: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen she backed', it: 'Regina che sosteneva' },
    summary: {
      en: 'Daenerys Targaryen, whose council Olenna joins on Dragonstone. Olenna warns her that she must be feared as well as loved. Afterwards, alone with her, Olenna doubts that any peace will last, and tells her that the lords are sheep, and she is a dragon.',
      it: 'Daenerys Targaryen, al cui consiglio Olenna siede a Roccia del Drago. Olenna l’avverte che deve farsi temere oltre che amare. Poi, da sola con lei, Olenna dubita che una pace possa durare, e le dice che i lord sono pecore, e lei è un drago.',
    },
  },
  oleTyrion62: {
    character: 'tyrion-lannister',
    type: { en: 'Hand of the Queen', it: 'Primo Cavaliere della regina' },
    summary: {
      en: 'Daenerys’s Hand, whose plan sends the Unsullied to Casterly Rock and the Dornish, on Yara’s ships, to besiege King’s Landing. Olenna balks at spending her own soldiers, then agrees. She tells Daenerys she has outlived many clever men by not listening to them.',
      it: 'Il Primo Cavaliere di Daenerys, il cui piano manda gli Immacolati a Castel Granito e i dorniani, sulle navi di Yara, ad assediare Approdo del Re. Olenna non vuole sacrificare i propri soldati, poi accetta. A Daenerys dice di essere sopravvissuta a molti uomini intelligenti non dando loro ascolto.',
    },
  },
  oleEllaria62: {
    character: 'ellaria-sand',
    type: { en: 'Ally', it: 'Alleata' },
    summary: {
      en: 'Ellaria Sand, who attends Daenerys’s council with her and wants King’s Landing attacked at once. Neither of them wants her own soldiers spent on Tyrion’s siege.',
      it: 'Ellaria Sand, che partecipa con lei al consiglio di Daenerys e vuole attaccare subito Approdo del Re. Nessuna delle due vuole sacrificare i propri soldati nell’assedio di Tyrion.',
    },
  },
  oleCersei62: {
    character: 'cersei-lannister',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen, who had the Great Sept burned with Olenna’s family inside and took the Iron Throne. At Daenerys’s council Olenna recalls how Margaery died there.',
      it: 'La regina, che ha fatto bruciare il Grande Tempio di Baelor con dentro la famiglia di Olenna ed è salita sul Trono di Spade. Al consiglio di Daenerys Olenna ricorda come vi è morta Margaery.',
    },
  },
  oleJaime63: {
    character: 'jaime-lannister',
    type: { en: 'Enemy commander', it: 'Comandante nemico' },
    summary: {
      en: 'Cersei’s brother, who leads the army that takes Highgarden. He tells Olenna that Casterly Rock was a trap, then pours poison into her wine and promises it will not hurt. She drinks it, then tells him the truth about Joffrey’s death, for Cersei to hear.',
      it: 'Il fratello di Cersei, a capo dell’esercito che prende Alto Giardino. Le spiega che Castel Granito era una trappola, poi le versa del veleno nel vino e le promette che non soffrirà. Lei lo beve, poi gli rivela la verità sulla morte di Joffrey, perché la sappia anche Cersei.',
    },
  },
  oleJoffrey63: {
    character: 'joffrey-baratheon',
    type: { en: 'Granddaughter’s husband', it: 'Marito della nipote' },
    summary: {
      en: 'The king Margaery married, who choked at the wedding feast. After drinking Jaime’s poison, Olenna tells him that she poisoned Joffrey, and that she had never seen that poison work before.',
      it: 'Il re che Margaery aveva sposato, morto soffocato al banchetto di nozze. Dopo aver bevuto il veleno di Jaime, Olenna gli confessa di aver avvelenato Joffrey, e di non aver mai visto prima quel veleno all’opera.',
    },
  },
  oleCersei63: {
    character: 'cersei-lannister',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen whose army takes Highgarden. Jaime says that Cersei wanted Olenna whipped and beheaded, or flayed alive, and that he talked her out of it. Olenna calls Cersei a monster, and warns Jaime that she will be the end of him.',
      it: 'La regina il cui esercito prende Alto Giardino. Jaime racconta che Cersei voleva Olenna frustata e decapitata, o scorticata viva, e che lui l’ha dissuasa. Olenna chiama Cersei un mostro, e avverte Jaime che sarà la sua fine.',
    },
  },
  oleCersei72: {
    character: 'cersei-lannister',
    type: { en: 'Late queen', it: 'Regina defunta' },
    summary: {
      en: 'Cersei, whose army took Highgarden. Jaime said that Cersei had wanted Olenna whipped and beheaded, or flayed alive, and that he had talked Cersei out of it. Olenna called Cersei a monster, and warned Jaime that Cersei would be the end of him.',
      it: 'Cersei, il cui esercito ha preso Alto Giardino. Jaime ha raccontato che Cersei voleva Olenna frustata e decapitata, o scorticata viva, e che lui aveva dissuaso Cersei. Olenna ha chiamato Cersei un mostro, e ha avvertito Jaime che Cersei sarebbe stata la sua fine.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Stage 7, Dragonstone (#2613): the season-7 snapshots of Missandei and Grey Worm,
 * returning characters of the Dragonstone group. The show only, from
 * "Stormborn" (62) to "The Dragon and the Wolf" (67); chapter 344, the books'
 * last, only orders each entry. Every fact is from the Game of Thrones
 * Wiki's pages of episodes 61 to 67 (their synopses); the inventory is
 * docs/content-provenance/game-of-thrones-season-7-dragonstone.md.
 */
const dragonstone7 = {
  misGreyWorm62: {
    character: 'grey-worm',
    type: { en: 'Beloved', it: 'Amato' },
    summary: {
      en: 'The Unsullied commander. Before he sails for Casterly Rock he tells her that she is his one weakness, and they spend the night together.',
      it: 'Il comandante degli Immacolati. Prima di salpare per Castel Granito le dice che lei è la sua unica debolezza, e passano la notte insieme.',
    },
  },
  misDaenerys62: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen she serves. When Melisandre speaks of the prince who was promised, Missandei explains that in High Valyrian the word means a prince or a princess.',
      it: 'La regina che serve. Quando Melisandre parla del principe promesso, Missandei spiega che in alto valyriano la parola vuol dire principe o principessa.',
    },
  },
  misDaenerys71: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen she served', it: 'Regina che serviva' },
    summary: {
      en: 'The queen she served. When Melisandre speaks of the prince who was promised, Missandei explains that in High Valyrian the word means a prince or a princess.',
      it: 'La regina che serviva. Quando Melisandre parla del principe promesso, Missandei spiega che in alto valyriano la parola vuol dire principe o principessa.',
    },
  },
  misGreyWorm64: {
    character: 'grey-worm',
    type: { en: 'Beloved', it: 'Amato' },
    summary: {
      en: 'The Unsullied commander, who sailed for Casterly Rock. Before any news of him came she worried, and she smiled when the queen asked what had passed between them.',
      it: 'Il comandante degli Immacolati, salpato per Castel Granito. Prima che arrivassero notizie era in pensiero per lui, e ha sorriso quando la regina le ha chiesto che cosa fosse successo tra loro.',
    },
  },
  misJon64: {
    character: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    summary: {
      en: 'The King in the North, whom she meets on Dragonstone. She asks him why he is called Snow, and he tells her he is a bastard.',
      it: 'Il Re del Nord, che incontra a Roccia del Drago. Gli chiede perché si chiama Snow, e lui le dice di essere un bastardo.',
    },
  },
  misJon68: {
    character: 'jon-snow',
    type: { en: 'Acquaintance', it: 'Conoscente' },
    summary: {
      en: 'Jon Snow, whom she meets on Dragonstone. She asks him why he is called Snow, and he tells her he is a bastard.',
      it: 'Jon Snow, che Missandei incontra a Roccia del Drago. Gli chiede perché si chiama Snow, e lui le dice di essere un bastardo.',
    },
  },
  misDavos64: {
    character: 'davos-seaworth',
    type: { en: 'Jon’s adviser', it: 'Consigliere di Jon' },
    summary: {
      en: 'Jon’s adviser. She tells him that slavers took her from Naath; when he asks if she has only changed masters, she answers that she serves Daenerys by choice.',
      it: 'Il consigliere di Jon. Gli racconta che i mercanti di schiavi l’hanno portata via da Naath; quando lui le chiede se ha solo cambiato padrone, risponde che serve Daenerys per scelta.',
    },
  },
  misDavos71: {
    character: 'davos-seaworth',
    type: { en: 'Acquaintance', it: 'Conoscente' },
    summary: {
      en: 'Davos Seaworth, then Jon’s adviser. Missandei tells Davos that slavers took her from Naath; when he asks if she has only changed masters, she answers that she serves Daenerys by choice.',
      it: 'Davos Seaworth, allora consigliere di Jon. Missandei racconta a Davos che i mercanti di schiavi l’hanno portata via da Naath; quando lui le chiede se ha solo cambiato padrone, lei risponde che serve Daenerys per scelta.',
    },
  },
  greMissandei62: {
    character: 'missandei',
    type: { en: 'Beloved', it: 'Amata' },
    summary: {
      en: 'Daenerys’s interpreter. Before he sails for Casterly Rock he tells her that she is his one weakness, and they spend the night together.',
      it: 'L’interprete di Daenerys. Prima di salpare per Castel Granito le dice che lei è la sua unica debolezza, e passano la notte insieme.',
    },
  },
  greTyrion62: {
    character: 'tyrion-lannister',
    type: { en: 'Hand of the Queen', it: 'Primo Cavaliere della regina' },
    summary: {
      en: 'The queen’s Hand, whose plan sends Grey Worm and the Unsullied to take Casterly Rock.',
      it: 'Il Primo Cavaliere della regina, il cui piano manda Verme Grigio e gli Immacolati a prendere Castel Granito.',
    },
  },
  greDaenerys62: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen he serves, who has landed on Dragonstone. She accepts Tyrion’s plan to send Grey Worm and the Unsullied to Casterly Rock.',
      it: 'La regina che serve, sbarcata a Roccia del Drago. Accetta il piano di Tyrion di mandare Verme Grigio e gli Immacolati a Castel Granito.',
    },
  },
  greTyrion63: {
    character: 'tyrion-lannister',
    type: { en: 'Hand of the Queen', it: 'Primo Cavaliere della regina' },
    summary: {
      en: 'The queen’s Hand. Through a tunnel Tyrion built, the Unsullied take Casterly Rock, but the castle was left almost empty.',
      it: 'Il Primo Cavaliere della regina. Da un passaggio costruito da Tyrion, gli Immacolati prendono Castel Granito, ma il castello era stato lasciato quasi vuoto.',
    },
  },
  greEuron63: {
    character: 'euron-greyjoy',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'The ironborn whose fleet comes up behind the Unsullied at Casterly Rock and burns their ships.',
      it: 'L’uomo di ferro la cui flotta sorprende alle spalle gli Immacolati a Castel Granito e dà fuoco alle loro navi.',
    },
  },
  misTyrion71: {
    character: 'tyrion-lannister',
    type: { en: 'Ally', it: 'Alleato' },
    summary: {
      en: 'Tyrion Lannister, who ruled Meereen with Missandei’s help while the queen was gone, and whom the queen named her Hand.',
      it: 'Tyrion Lannister, che ha governato Meereen con l’aiuto di Missandei mentre la regina era lontana, e che la regina ha nominato suo Primo Cavaliere.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Stage 7, King's Landing (#2614): the season-7 snapshots of Qyburn and
 * Ellaria, the show's alone. "Stormborn" (62): Qyburn's scorpion, and
 * Ellaria at Daenerys's council and taken at sea by Euron. "The Queen's
 * Justice" (63): Ellaria and her daughter in Cersei's cell, where Ellaria's
 * page ends. "The Dragon and the Wolf" (67): Qyburn at the Dragonpit. Every
 * fact is from the Game of Thrones Wiki's pages of those episodes and of
 * Qyburn and Ellaria Sand, read through its API; chapter 344 only orders each
 * entry. The inventory is
 * docs/content-provenance/game-of-thrones-season-7-kings-landing.md.
 */
const kingsLanding7 = {
  qybCersei62: {
    character: 'cersei-lannister',
    type: { en: 'Queen he serves', it: 'Regina che serve' },
    summary: {
      en: 'The queen he serves as Hand. When the lords of the Reach raised Daenerys’s dragons, Qyburn said he was working on a solution, and beneath the Red Keep he showed Cersei his scorpion: its bolt pierced the skull of the dragon Balerion.',
      it: 'La regina che serve come Primo Cavaliere. Quando i lord dell’Altopiano hanno citato i draghi di Daenerys, Qyburn ha detto di essere al lavoro su una soluzione, e sotto la Fortezza Rossa ha mostrato a Cersei il suo scorpione: il dardo ha trapassato il teschio del drago Balerion.',
    },
  },
  qybDaenerys62: {
    character: 'daenerys-targaryen',
    type: { en: 'Enemy queen', it: 'Regina nemica' },
    summary: {
      en: 'The Targaryen queen and her dragons. Qyburn’s spies told him that one of them was wounded by a spear in Meereen, proof that the dragons can be hurt, and he readied a scorpion against them.',
      it: 'La regina Targaryen e i suoi draghi. Le spie di Qyburn gli hanno riferito che uno di loro è stato ferito da una lancia a Meereen, prova che i draghi si possono ferire, e lui ha preparato uno scorpione contro di loro.',
    },
  },
  qybDaenerys72: {
    character: 'daenerys-targaryen',
    type: { en: 'Enemy', it: 'Nemica' },
    summary: {
      en: 'Daenerys Targaryen and her dragons. Qyburn’s spies told him that one of them was wounded by a spear in Meereen, proof that the dragons can be hurt, and he readied a scorpion against them.',
      it: 'Daenerys Targaryen e i suoi draghi. Le spie di Qyburn gli hanno riferito che uno di loro è stato ferito da una lancia a Meereen, prova che i draghi si possono ferire, e lui ha preparato uno scorpione contro di loro.',
    },
  },
  qybEllaria63: {
    character: 'ellaria-sand',
    type: { en: 'Prisoner', it: 'Prigioniera' },
    summary: {
      en: 'Myrcella’s poisoner, brought to King’s Landing in chains by Euron. Qyburn worked out the poison she used. In the cell, after Cersei kissed Tyene with it, Qyburn gagged the girl again and confirmed that she would die, though not when.',
      it: 'L’avvelenatrice di Myrcella, portata in catene ad Approdo del Re da Euron. Qyburn ha scoperto quale veleno Ellaria aveva usato. Nella cella, dopo che Cersei ha baciato Tyene con quel veleno, Qyburn ha imbavagliato di nuovo la ragazza e ha confermato che sarebbe morta, senza poter dire quando.',
    },
  },
  qybCersei67: {
    character: 'cersei-lannister',
    type: { en: 'Queen he serves', it: 'Regina che serve' },
    summary: {
      en: 'The queen he serves as Hand. Qyburn helped her arrange the meeting at the Dragonpit, told her when Daenerys’s party arrived, and went there with her.',
      it: 'La regina che serve come Primo Cavaliere. Qyburn l’ha aiutata a organizzare l’incontro alla Fossa del Drago, le ha annunciato l’arrivo della delegazione di Daenerys, e l’ha accompagnata lì.',
    },
  },
  qybJon67: {
    character: 'jon-snow',
    type: { en: 'Daenerys’s ally', it: 'Alleato di Daenerys' },
    summary: {
      en: 'Jon Snow, whose party brought a wight to the Dragonpit. Qyburn examined its severed hand with fascination, then Jon took it and showed how fire and dragonglass destroy the dead.',
      it: 'Jon Snow. La sua delegazione ha portato un non morto alla Fossa del Drago. Qyburn ne ha esaminato affascinato la mano mozzata, poi Jon l’ha presa e ha mostrato come il fuoco e il vetro di drago distruggono i morti.',
    },
  },
  qybJon72: {
    character: 'jon-snow',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'Jon Snow, whose party brought a wight to the Dragonpit. Qyburn examined its severed hand with fascination, then Jon took it and showed how fire and dragonglass destroy the dead.',
      it: 'Jon Snow. La sua delegazione ha portato un non morto alla Fossa del Drago. Qyburn ne ha esaminato affascinato la mano mozzata, poi Jon l’ha presa e ha mostrato come il fuoco e il vetro di drago distruggono i morti.',
    },
  },
  qybGregor62: {
    character: 'gregor-clegane',
    type: { en: 'Subject', it: 'Soggetto' },
    summary: {
      en: 'The Mountain, remade by Qyburn’s work into Cersei’s silent guard in her Queensguard.',
      it: 'La Montagna, trasformata dal lavoro di Qyburn nella guardia silenziosa di Cersei nella Guardia della regina.',
    },
  },
  ellDaenerys62: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen she backs', it: 'Regina che sostiene' },
    summary: {
      en: 'The Targaryen queen. At her council on Dragonstone Ellaria urged an attack on King’s Landing, but Daenerys would not lay waste to the city, and told Ellaria to respect her Hand.',
      it: 'La regina Targaryen. Al suo consiglio a Roccia del Drago Ellaria ha chiesto di attaccare Approdo del Re, ma Daenerys non ha voluto devastare la città, e le ha detto di rispettare il suo Primo Cavaliere.',
    },
  },
  ellTyrion62: {
    character: 'tyrion-lannister',
    type: { en: 'Hand of the Queen', it: 'Primo Cavaliere della regina' },
    summary: {
      en: 'Daenerys’s Hand. When Ellaria mocked his lack of stomach for war, Tyrion answered that her one deed had been to poison his niece Myrcella. She did not deny it, and said she regretted that Oberyn died fighting for him.',
      it: 'Il Primo Cavaliere di Daenerys. Quando Ellaria lo ha deriso per la sua poca voglia di combattere, Tyrion le ha risposto che l’unica impresa di Ellaria era stata avvelenare Myrcella, la nipote di lui. Lei non lo ha negato, e ha detto di rimpiangere che Oberyn sia morto combattendo per lui.',
    },
  },
  ellYara62: {
    character: 'asha-greyjoy',
    type: { en: 'Ally', it: 'Alleata' },
    summary: {
      en: 'Yara Greyjoy, whose fleet was to carry Ellaria home to Dorne. The two drank and flirted aboard Yara’s ship until Euron’s fleet attacked, and both were taken.',
      it: 'Yara Greyjoy, la cui flotta doveva riportare Ellaria a Dorne. Le due hanno bevuto e flirtato sulla nave di Yara finché la flotta di Euron non le ha attaccate, e sono state catturate entrambe.',
    },
  },
  ellEuron62: {
    character: 'euron-greyjoy',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'Yara’s uncle. His fleet fell on theirs by night, and Euron killed Obara and one of her sisters. When his men overpowered Ellaria below decks, she asked for a quick death, but they took her prisoner.',
      it: 'Lo zio di Yara. Di notte la sua flotta ha attaccato la loro, ed Euron ha ucciso Obara e una delle sorelle di lei. Quando i suoi uomini hanno sopraffatto Ellaria sottocoperta, lei ha chiesto una morte rapida, ma l’hanno fatta prigioniera.',
    },
  },
  ellObara62: {
    character: 'obara-sand',
    type: { en: 'Oberyn’s daughter', it: 'Figlia di Oberyn' },
    summary: {
      en: 'Oberyn’s eldest daughter, sailing with Ellaria on Yara’s fleet. When Euron’s men boarded, Obara fought Euron, and he killed her with her own spear.',
      it: 'La figlia maggiore di Oberyn, in viaggio con Ellaria sulla flotta di Yara. Quando gli uomini di Euron sono saliti a bordo, Obara ha affrontato Euron, e lui l’ha uccisa con la sua stessa lancia.',
    },
  },
  ellCersei63: {
    character: 'cersei-lannister',
    type: { en: 'Enemy', it: 'Nemica' },
    summary: {
      en: 'The queen, whose daughter Myrcella Ellaria poisoned. In the throne room Ellaria spat at her feet. In the cell, where Ellaria and her daughter were chained to opposite walls, Cersei kissed Tyene with the same poison, and said Ellaria would be kept alive to watch her die.',
      it: 'La regina, la cui figlia Myrcella è stata avvelenata da Ellaria. Nella sala del trono Ellaria le ha sputato ai piedi. Nella cella, dove Ellaria e la figlia erano incatenate a pareti opposte, Cersei ha baciato Tyene con lo stesso veleno, e ha detto che Ellaria sarebbe stata tenuta in vita per guardare morire la figlia.',
    },
  },
  ellCersei72: {
    character: 'cersei-lannister',
    type: { en: 'Enemy', it: 'Nemica' },
    summary: {
      en: 'Cersei, then queen, whose daughter Myrcella Ellaria poisoned. In the throne room Ellaria spat at her feet. In the cell, where Ellaria and her daughter were chained to opposite walls, Cersei kissed Tyene with the same poison, and said Ellaria would be kept alive to watch her die.',
      it: 'Cersei, allora regina, la cui figlia Myrcella è stata avvelenata da Ellaria. Nella sala del trono Ellaria le ha sputato ai piedi. Nella cella, dove Ellaria e la figlia erano incatenate a pareti opposte, Cersei ha baciato Tyene con lo stesso veleno, e ha detto che Ellaria sarebbe stata tenuta in vita per guardare morire la figlia.',
    },
  },
  ellTyene63: {
    character: 'tyene-sand',
    type: { en: 'Daughter', it: 'Figlia' },
    summary: {
      en: 'Her daughter by Oberyn, taken with her at sea. Cersei poisoned Tyene with a kiss and left the two chained to opposite walls of their cell, too far apart to touch.',
      it: 'La figlia avuta da Oberyn, catturata con lei in mare. Cersei ha avvelenato Tyene con un bacio e le ha lasciate incatenate alle pareti opposte della cella, troppo lontane per toccarsi.',
    },
  },
  ellEuron63: {
    character: 'euron-greyjoy',
    type: { en: 'Captor', it: 'Carceriere' },
    summary: {
      en: 'Yara’s uncle. His men took Ellaria at sea, and Euron paraded her through King’s Landing, pelted by the crowd, then gave her to Cersei as a gift.',
      it: 'Lo zio di Yara. I suoi uomini hanno catturato Ellaria in mare, ed Euron l’ha fatta sfilare per Approdo del Re, bersagliata dalla folla, poi l’ha data in dono a Cersei.',
    },
  },
  ellGregor63: {
    character: 'gregor-clegane',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'The Mountain, who killed Oberyn and by then guarded Cersei. Ellaria was horrified at the sight of him in the throne room. In the cell Cersei recalled how he crushed Oberyn’s skull, and said she had thought of having him crush Ellaria’s the same way.',
      it: 'La Montagna, che ha ucciso Oberyn e allora faceva da guardia a Cersei. Nella sala del trono Ellaria è rimasta inorridita alla sua vista. Nella cella Cersei ha ricordato come lui aveva schiacciato il cranio di Oberyn, e ha detto di aver pensato di fargli schiacciare allo stesso modo quello di Ellaria.',
    },
  },
  ellYara63: {
    character: 'asha-greyjoy',
    type: { en: 'Captured with her', it: 'Catturata con lei' },
    summary: {
      en: 'Yara Greyjoy, taken with her at sea and paraded with her in chains through King’s Landing.',
      it: 'Yara Greyjoy, catturata con lei in mare e fatta sfilare con lei in catene per Approdo del Re.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Stage 7, Beyond the Wall (#2616): the season-7 snapshots of Tormund, a
 * returning character of the Beyond the Wall group. The show only, from
 * "Dragonstone" (61) to "The Dragon and the Wolf" (67); chapter 344, the
 * books' last, only orders each entry. Every fact is from the Game of
 * Thrones Wiki's pages of episodes 61 to 67 and the characters' own pages;
 * the inventory is
 * docs/content-provenance/game-of-thrones-season-7-beyond-the-wall.md.
 */
const beyond7 = {
  toJon61: {
    character: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    summary: {
      en: 'Jon, King in the North, who asks the free folk to man the castles on the Wall. He sends Tormund to Eastwatch, the castle nearest Hardhome, and Tormund agrees.',
      it: 'Jon, Re del Nord, che chiede al popolo libero di presidiare i castelli della Barriera. Manda Tormund al Forte Orientale, il castello più vicino ad Aspra Dimora, e Tormund accetta.',
    },
  },
  toBrienne61: {
    character: 'brienne-of-tarth',
    type: { en: 'Woman he admires', it: 'Donna che ammira' },
    summary: {
      en: 'Sansa’s sworn sword. At Winterfell Tormund flirts with her while she spars with Podrick.',
      it: 'La spada giurata di Sansa. A Grande Inverno Tormund flirta con lei mentre lei si allena con Podrick.',
    },
  },
  toBrienne73: {
    character: 'brienne-of-tarth',
    type: { en: 'Woman he admires', it: 'Donna che ammira' },
    summary: {
      en: 'Brienne, then Sansa’s sworn sword. At Winterfell Tormund flirts with her while she spars with Podrick.',
      it: 'Brienne, allora spada giurata di Sansa. A Grande Inverno Tormund flirta con lei mentre lei si allena con Podrick.',
    },
  },
  toJon65: {
    character: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    summary: {
      en: 'Jon, who comes to Eastwatch to catch a wight beyond the Wall and show it to both queens. Tormund thinks the plan is suicidal, but joins the hunt.',
      it: 'Jon, che arriva al Forte Orientale per catturare un non morto oltre la Barriera e mostrarlo a entrambe le regine. Tormund pensa che sia un piano suicida, ma si unisce alla caccia.',
    },
  },
  toJorah65: {
    character: 'jorah-mormont',
    type: { en: 'Companion', it: 'Compagno' },
    summary: {
      en: 'Jorah Mormont, of Jon’s party. Learning he is Jeor’s son, Tormund says Jeor hunted the free folk; Jorah answers that the free folk did the same to the Watch.',
      it: 'Jorah Mormont, del gruppo di Jon. Saputo che è figlio di Jeor, Tormund dice che Jeor dava la caccia al popolo libero; Jorah risponde che il popolo libero faceva lo stesso con i Guardiani della notte.',
    },
  },
  toBeric65: {
    character: 'beric-dondarrion',
    type: { en: 'Companion', it: 'Compagno' },
    summary: {
      en: 'The lord of the Brotherhood, whom Tormund holds in the ice cells of Eastwatch with Thoros and the Hound. Jon frees them, and they join the hunt beyond the Wall.',
      it: 'Il lord della Fratellanza, che Tormund tiene nelle celle di ghiaccio del Forte Orientale con Thoros e il Mastino. Jon li libera, e si uniscono alla caccia oltre la Barriera.',
    },
  },
  toJon66: {
    character: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    summary: {
      en: 'Jon, who tells him beyond the Wall that Daenerys wants Jon to bend the knee. Tormund warns that pride cost Mance and the free folk too many lives.',
      it: 'Jon, che oltre la Barriera gli racconta che Daenerys vuole che Jon pieghi il ginocchio. Tormund lo avverte che l’orgoglio è costato troppe vite a Mance e al popolo libero.',
    },
  },
  toJon68: {
    character: 'jon-snow',
    type: { en: 'Former King in the North', it: 'Ex Re del Nord' },
    summary: {
      en: 'Jon, who tells him beyond the Wall that Daenerys wants Jon to bend the knee. Tormund warns that pride cost Mance and the free folk too many lives.',
      it: 'Jon, che oltre la Barriera gli racconta che Daenerys vuole che Jon pieghi il ginocchio. Tormund lo avverte che l’orgoglio è costato troppe vite a Mance e al popolo libero.',
    },
  },
  toSandor66: {
    character: 'sandor-clegane',
    type: { en: 'Companion', it: 'Compagno' },
    summary: {
      en: 'The Hound. Tormund asks how he got his burns, and tells him he is taken with Brienne. On the frozen lake the dead drag Tormund toward the water, and Sandor pulls him back.',
      it: 'Il Mastino. Tormund gli chiede come si è procurato le ustioni, e gli confida di essersi invaghito di Brienne. Sul lago ghiacciato i morti trascinano Tormund verso l’acqua, e Sandor lo tira indietro.',
    },
  },
  toGendry66: {
    character: 'gendry',
    type: { en: 'Companion', it: 'Compagno' },
    summary: {
      en: 'Robert Baratheon’s bastard son, on the hunt for a wight. Tormund tells him how the free folk live in the cold. When Jon sends Gendry back to Eastwatch, Tormund has him leave his hammer.',
      it: 'Il figlio bastardo di Robert Baratheon, nella caccia al non morto. Tormund gli racconta come vive il popolo libero al freddo. Quando Jon rimanda Gendry al Forte Orientale, Tormund gli fa lasciare il martello.',
    },
  },
  toBeric67: {
    character: 'beric-dondarrion',
    type: { en: 'Companion', it: 'Compagno' },
    summary: {
      en: 'The lord of the Brotherhood, who hunted the wight with him. On top of the Wall at Eastwatch they see the dead arrive, and Viserion, ridden by the Night King, bring down part of the Wall.',
      it: 'Il lord della Fratellanza, che ha dato la caccia al non morto con lui. In cima alla Barriera al Forte Orientale vedono arrivare i morti, e Viserion, cavalcato dal Re della Notte, abbattere un tratto della Barriera.',
    },
  },
  toBeric70: {
    character: 'beric-dondarrion',
    type: { en: 'Companion', it: 'Compagno' },
    summary: {
      en: 'Beric Dondarrion, who led the Brotherhood and hunted the wight with him. On top of the Wall at Eastwatch they see the dead arrive, and Viserion, ridden by the Night King, bring down part of the Wall.',
      it: 'Beric Dondarrion, che guidava la Fratellanza e ha dato la caccia al non morto con lui. In cima alla Barriera al Forte Orientale vedono arrivare i morti, e Viserion, cavalcato dal Re della Notte, abbattere un tratto della Barriera.',
    },
  },
  toNightKing67: {
    character: 'night-king',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'The leader of the White Walkers, whom Tormund saw at Hardhome. He comes to Eastwatch on the dead dragon Viserion, whose fire brings down part of the Wall. Tormund shouts for everyone to run.',
      it: 'Il capo degli Estranei, che Tormund ha visto ad Aspra Dimora. Arriva al Forte Orientale in groppa al drago morto Viserion, il cui fuoco abbatte un tratto della Barriera. Tormund grida a tutti di scappare.',
    },
  },
  toNightKing70: {
    character: 'night-king',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'He led the White Walkers, and Tormund saw him at Hardhome. He comes to Eastwatch on the dead dragon Viserion, whose fire brings down part of the Wall. Tormund shouts for everyone to run.',
      it: 'Guidava gli Estranei, e Tormund lo ha visto ad Aspra Dimora. Arriva al Forte Orientale in groppa al drago morto Viserion, il cui fuoco abbatte un tratto della Barriera. Tormund grida a tutti di scappare.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Stage 8, King's Landing (#2650): Qyburn's season-8 snapshots, the show's
 * alone, from "Winterfell" (68) to "The Bells" (72), where the Mountain kills
 * him; chapter 344 only orders each entry. Every fact is from the Game of
 * Thrones Wiki's synopses of "Winterfell" (68), "The Last of the Starks" (71)
 * and "The Bells" (72), read through its API. A card that replaces one of
 * #2634's keeps that card's opening words and type.
 */
const kingsLanding8 = {
  // "Winterfell" (68): Qyburn brings Bronn Cersei's commission, a wagon of
  // gold and Joffrey's crossbow, to kill Tyrion and Jaime.
  qybBronn68: {
    character: 'bronn',
    type: { en: 'Sellsword he hired', it: 'Mercenario da lui ingaggiato' },
    summary: {
      en: 'The sellsword, whom Qyburn found with three women. On Cersei’s behalf Qyburn offered him the gold, castle and wife he had once been promised, paid him in advance with a wagon of gold, and gave him Joffrey’s crossbow: Bronn was to kill Tyrion and Jaime if they survived the war against the dead.',
      it: 'Il mercenario, che Qyburn ha trovato con tre donne. A nome di Cersei, Qyburn gli ha offerto l’oro, il castello e la moglie che gli erano stati promessi, lo ha pagato in anticipo con un carro d’oro e gli ha consegnato la balestra di Joffrey: Bronn doveva uccidere Tyrion e Jaime, se fossero sopravvissuti alla guerra contro i morti.',
    },
  },
  // "The Last of the Starks" (71), "At the gates of King's Landing".
  qybTyrion71: {
    character: 'tyrion-lannister',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'Tyrion Lannister, who came to the gates of King’s Landing to demand Cersei’s surrender. Qyburn went out alone to meet him and asked for Daenerys’s surrender instead, pointing to the city’s new defences. Tyrion walked past him to plead with Cersei herself.',
      it: 'Tyrion Lannister, venuto alle porte di Approdo del Re a chiedere la resa di Cersei. Qyburn è uscito da solo a incontrarlo e ha chiesto invece la resa di Daenerys, indicando le nuove difese della città. Tyrion lo ha superato per supplicare direttamente Cersei.',
    },
  },
  // "The Last of the Starks" (71): from the Red Keep they watch the refugees
  // fill the city, Cersei's shields. "The Bells" (72): Qyburn convinces her
  // that all is lost and leads her out with her Queensguard. #2634's card at
  // 72 opened "The queen he served as Hand"; this one keeps those words and
  // its type.
  qybCersei72: {
    character: 'cersei-lannister',
    type: { en: 'Queen he served', it: 'Regina che serviva' },
    summary: {
      en: 'The queen he served as Hand. From the Red Keep he watched with her as refugees filled the city, her shields against Daenerys. As the city burned he convinced Cersei that all was lost and led her out with her guards, until the Mountain killed him.',
      it: 'La regina che serviva come Primo Cavaliere. Dalla Fortezza Rossa Qyburn ha guardato con lei i profughi riempire la città, scudi di Cersei contro Daenerys. Mentre la città bruciava Qyburn ha convinto Cersei che era tutto perduto e l’ha condotta fuori con le sue guardie, finché la Montagna non ha ucciso Qyburn.',
    },
  },
  // "The Bells" (72): Sandor's taunts break Cersei's and Qyburn's control of
  // Gregor; when Qyburn repeats her order, Gregor smashes his head against a
  // wall.
  qybGregor72: {
    character: 'gregor-clegane',
    type: { en: 'Subject', it: 'Soggetto' },
    summary: {
      en: 'The Mountain, remade by Qyburn’s work into Cersei’s silent guard. In the Red Keep Sandor’s taunts broke the hold Cersei and Qyburn had on Gregor, and Gregor defied Cersei’s order to protect her. When Qyburn repeated it, the Mountain smashed Qyburn’s head against a wall.',
      it: 'La Montagna, trasformata dal lavoro di Qyburn nella guardia silenziosa di Cersei. Nella Fortezza Rossa le provocazioni di Sandor hanno spezzato il controllo che Cersei e Qyburn avevano su Gregor, e Gregor non ha obbedito all’ordine di proteggere Cersei. Quando Qyburn lo ha ripetuto, la Montagna ha fracassato la testa di Qyburn contro un muro.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Stage 8, Winterfell before the battle (#2642): the season-8 snapshots of
 * the group's returning characters, from "Winterfell" (68) and "A Knight of
 * the Seven Kingdoms" (69). The show only; chapter 344, the books' last, only
 * orders each entry. Every fact is from the Game of Thrones Wiki's synopses of
 * the two episodes; the inventory is
 * docs/content-provenance/game-of-thrones-season-8-winterfell.md. Each card is
 * worded to stay true through "The Iron Throne" (73).
 */
const winterfell8 = {
  greMissandei69: {
    character: 'missandei',
    type: { en: 'Beloved', it: 'Amata' },
    summary: {
      en: 'Daenerys’s interpreter. Before he sailed for Casterly Rock he told her that she was his one weakness. At Winterfell, where the Northerners were hostile to her, he promised to take her home to Naath once the war was done, and to have the Unsullied protect her people.',
      it: 'L’interprete di Daenerys. Prima di salpare per Castel Granito Verme Grigio le ha detto che lei era la sua unica debolezza. A Grande Inverno, dove gli uomini del Nord le erano ostili, le ha promesso di riportarla a Naath a guerra finita, e di far proteggere la sua gente dagli Immacolati.',
    },
  },
  misGreyWorm69: {
    character: 'grey-worm',
    type: { en: 'Beloved', it: 'Amato' },
    summary: {
      en: 'Grey Worm, the Unsullied commander. At Winterfell, where the Northerners were hostile to her, he asked whether she wanted to stay in Westeros. She said she would like to see the beaches of Naath again, and he promised to take her there once the war was done. Before the battle she kissed him goodbye.',
      it: 'Verme Grigio, il comandante degli Immacolati. A Grande Inverno, dove gli uomini del Nord le erano ostili, Verme Grigio le ha chiesto se voleva restare a Westeros. Missandei ha risposto che le sarebbe piaciuto rivedere le spiagge di Naath, e lui ha promesso di portarla lì a guerra finita. Prima della battaglia lei lo ha salutato con un bacio.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Season 8, the road south and the fall (#2654): the snapshots of Grey Worm
 * and Missandei at "The Last of the Starks" (71) and "The Bells" (72). The
 * show only; chapter 344, the books' last, only orders each entry. Every fact
 * is from the Game of Thrones Wiki's synopses of the two episodes; the
 * inventory is docs/content-provenance/game-of-thrones-season-8-road-south.md.
 * Each card is worded to stay true through "The Iron Throne" (73). Missandei
 * dies at 71, so her cards are in the past tense. A card that replaces one of
 * the season-8 sweep's (#2634) keeps its id, opening words and type.
 */
const roadSouth8 = {
  // "The Last of the Starks" (71): they hold hands as Dragonstone comes into
  // view; in the ambush he urges her to the skiff, and they are separated;
  // at the gates Gregor beheads her. Replaces #2634's card of the same id,
  // keeping its opening words and type.
  greMissandei71: {
    character: 'missandei',
    type: { en: 'Beloved', it: 'Amata' },
    summary: {
      en: 'Missandei, then Daenerys’s interpreter. Before he sailed for Casterly Rock he told her that she was his one weakness, and at Winterfell he promised to take her home to Naath. Off Dragonstone, when Euron’s fleet attacked, he urged her to flee in a skiff, and they were separated. Grey Worm was there when Cersei had her beheaded at the gates of King’s Landing.',
      it: 'Missandei, allora interprete di Daenerys. Prima di salpare per Castel Granito Verme Grigio le ha detto che lei era la sua unica debolezza, e a Grande Inverno le ha promesso di riportarla a Naath. Al largo di Roccia del Drago, quando la flotta di Euron ha attaccato, Verme Grigio l’ha esortata a fuggire su una scialuppa, e i due sono stati separati. Verme Grigio era presente quando Cersei l’ha fatta decapitare alle porte di Approdo del Re.',
    },
  },
  // "The Last of the Starks" (71): Euron's fleet ambushes Daenerys's off
  // Dragonstone, and takes Missandei.
  greEuron71: {
    character: 'euron-greyjoy',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'Euron Greyjoy, whose fleet came up behind the Unsullied at Casterly Rock and burned their ships. Off Dragonstone the same fleet ambushed Daenerys’s, killed Rhaegal and took Missandei captive.',
      it: 'Euron Greyjoy, la cui flotta ha sorpreso alle spalle gli Immacolati a Castel Granito e ha dato fuoco alle loro navi. Al largo di Roccia del Drago la stessa flotta ha teso un agguato a quella di Daenerys, ha ucciso Rhaegal e ha catturato Missandei.',
    },
  },
  // "The Last of the Starks" (71), "At the gates of King's Landing".
  greCersei71: {
    character: 'cersei-lannister',
    type: { en: 'Enemy', it: 'Nemica' },
    summary: {
      en: 'Cersei Lannister, who held Missandei captive. At the gates of King’s Landing she let Missandei say her last words, then had the Mountain behead her.',
      it: 'Cersei Lannister, che teneva prigioniera Missandei. Alle porte di Approdo del Re ha concesso a Missandei le ultime parole, poi l’ha fatta decapitare dalla Montagna.',
    },
  },
  // "The Bells" (72): Cersei and Euron die; the same scenes, retyped.
  greCersei72: {
    character: 'cersei-lannister',
    type: { en: 'Late enemy', it: 'Nemica defunta' },
    summary: {
      en: 'Cersei Lannister, who held Missandei captive. At the gates of King’s Landing she let Missandei say her last words, then had the Mountain behead her.',
      it: 'Cersei Lannister, che teneva prigioniera Missandei. Alle porte di Approdo del Re ha concesso a Missandei le ultime parole, poi l’ha fatta decapitare dalla Montagna.',
    },
  },
  greEuron72: {
    character: 'euron-greyjoy',
    type: { en: 'Late enemy', it: 'Nemico defunto' },
    summary: {
      en: 'Euron Greyjoy, whose fleet came up behind the Unsullied at Casterly Rock and burned their ships. Off Dragonstone the same fleet ambushed Daenerys’s, killed Rhaegal and took Missandei captive.',
      it: 'Euron Greyjoy, la cui flotta ha sorpreso alle spalle gli Immacolati a Castel Granito e ha dato fuoco alle loro navi. Al largo di Roccia del Drago la stessa flotta ha teso un agguato a quella di Daenerys, ha ucciso Rhaegal e ha catturato Missandei.',
    },
  },
  // "The Bells" (72): Grey Worm and his men arrest Varys; at King's Landing
  // the army charges through the broken gates, and after the bells Grey Worm
  // kills the Lannister captain who surrendered. #2634's card at 73 opens
  // "The queen he served".
  greDaenerys72: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen he serves', it: 'Regina che serve' },
    summary: {
      en: 'The queen he serves. On Dragonstone Grey Worm arrested Varys, and Daenerys had Varys burned. At King’s Landing Grey Worm charged with the army through the broken gates. When the bells rang in surrender, Daenerys burned the city, and Grey Worm killed a Lannister captain who had laid down his arms, starting the slaughter of the soldiers who had surrendered.',
      it: 'La regina che serve. A Roccia del Drago Verme Grigio ha arrestato Varys, e Daenerys ha fatto bruciare Varys. Ad Approdo del Re Verme Grigio è entrato con l’esercito dalle porte abbattute. Quando le campane hanno suonato la resa, Daenerys ha bruciato la città, e Verme Grigio ha ucciso un capitano Lannister che aveva deposto le armi, dando inizio al massacro dei soldati che si erano arresi.',
    },
  },
  // "The Last of the Starks" (71).
  misGreyWorm71: {
    character: 'grey-worm',
    type: { en: 'Beloved', it: 'Amato' },
    summary: {
      en: 'Grey Worm, the Unsullied commander. At Winterfell he promised to take her home to Naath once the war was done. As they sailed to Dragonstone they held hands; when Euron’s fleet attacked, Grey Worm urged her to flee in a skiff, and they were separated.',
      it: 'Verme Grigio, il comandante degli Immacolati. A Grande Inverno le ha promesso di riportarla a Naath a guerra finita. Durante la navigazione verso Roccia del Drago si sono tenuti per mano; quando la flotta di Euron ha attaccato, Verme Grigio l’ha esortata a fuggire su una scialuppa, e i due sono stati separati.',
    },
  },
  // "The Last of the Starks" (71), "After the ambush" and "At the gates of
  // King's Landing": her one word is the episode's.
  misCersei71: {
    character: 'cersei-lannister',
    type: {
      en: 'Woman who had her killed',
      it: 'Donna che l’ha fatta uccidere',
    },
    summary: {
      en: 'Cersei Lannister. Taken captive in Euron’s ambush off Dragonstone, Missandei was brought before Cersei in chains. At the gates of King’s Landing Cersei told her to say her last words; Missandei cried “Dracarys”, and at Cersei’s nod the Mountain beheaded her.',
      it: 'Cersei Lannister. Catturata nell’agguato di Euron al largo di Roccia del Drago, Missandei è stata portata in catene davanti a Cersei. Alle porte di Approdo del Re Cersei le ha concesso le ultime parole; Missandei ha gridato “Dracarys”, e a un cenno di Cersei la Montagna l’ha decapitata.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Season 8, the aftermath (#2658): the snapshots of Grey Worm and Tormund at
 * "The Iron Throne" (73), the show's last episode. The show only; chapter
 * 344, the books' last, only orders each entry. Every fact is from the Game
 * of Thrones Wiki's synopsis of the episode (revision 742992); earlier facts
 * a card repeats come from the cards it replaces. The inventory is
 * docs/content-provenance/game-of-thrones-season-8-aftermath.md. Daenerys
 * dies here and Missandei at 71, so no card gives them a living title.
 */
const aftermath8 = {
  // "Queen of the ashes": Grey Worm executes the prisoners on Daenerys's
  // orders and is named Master of War; "The Great Council": he demands
  // justice for her. Replaces `dragonstone7.greDaenerys73`.
  greDaenerys73: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen he served', it: 'Regina che serviva' },
    summary: {
      en: 'The queen he served. After the sack of King’s Landing, Grey Worm executed the Lannister prisoners on her orders, and Daenerys named him commander of all her forces and Master of War. When Jon killed her, Grey Worm demanded justice for her at the Dragonpit.',
      it: 'La regina che serviva. Dopo il sacco di Approdo del Re, Verme Grigio ha giustiziato i prigionieri Lannister per ordine di Daenerys, e Daenerys lo ha nominato comandante di tutte le sue forze e maestro della guerra. Quando Jon ha ucciso Daenerys, alla Fossa del Drago Verme Grigio ha chiesto giustizia per lei.',
    },
  },
  // "Queen of the ashes": Jon tries to stop the executions; "The Great
  // Council": the Unsullied hold Jon, and Grey Worm insists he cannot go
  // free; "A dream of spring": their eyes meet at the harbour as Grey Worm
  // sails for Naath.
  greJon73: {
    character: 'jon-snow',
    type: {
      en: 'Man who killed his queen',
      it: 'Uomo che ha ucciso la sua regina',
    },
    summary: {
      en: 'Jon Snow. Jon tried to stop Grey Worm from executing the Lannister prisoners, and the Unsullied turned their spears on Jon. After Jon killed Daenerys, the Unsullied held him prisoner, and Grey Worm insisted that Jon could not go free. King Bran sent Jon to the Night’s Watch instead. At the harbour Jon’s and Grey Worm’s eyes met, before Grey Worm sailed for Naath.',
      it: 'Jon Snow. Jon ha cercato di impedire a Verme Grigio di giustiziare i prigionieri Lannister, e gli Immacolati hanno puntato le lance contro Jon. Dopo che Jon ha ucciso Daenerys, gli Immacolati lo hanno tenuto prigioniero, e Verme Grigio ha insistito sul fatto che Jon non poteva essere lasciato libero. Re Bran ha invece mandato Jon ai Guardiani della notte. Al porto gli sguardi di Jon e di Verme Grigio si sono incrociati, prima che Verme Grigio salpasse per Naath.',
    },
  },
  // "Queen of the ashes": the Unsullied lead Tyrion away; "The Great
  // Council": Grey Worm brings him to the Dragonpit, and objects when Bran
  // names him Hand. Replaces `dragonstone7.greTyrion73`.
  greTyrion73: {
    character: 'tyrion-lannister',
    type: {
      en: 'Former Hand of the Queen',
      it: 'Ex Primo Cavaliere della regina',
    },
    summary: {
      en: 'Tyrion, then the queen’s Hand. When Tyrion resigned, the Unsullied led him away, and weeks later Grey Worm brought Tyrion, still a prisoner, to the Dragonpit. When King Bran named Tyrion his Hand, Grey Worm objected that Tyrion was a criminal who deserved justice.',
      it: 'Tyrion, allora Primo Cavaliere della regina. Quando Tyrion si è dimesso, gli Immacolati lo hanno portato via, e settimane dopo Verme Grigio lo ha scortato, ancora prigioniero, alla Fossa del Drago. Quando re Bran ha nominato Tyrion suo Primo Cavaliere, Verme Grigio ha obiettato che Tyrion era un criminale e meritava giustizia.',
    },
  },
  // "A dream of spring": Grey Worm sails with the Unsullied to Naath, keeping
  // his promise to protect Missandei's people. Earlier facts from
  // `roadSouth8.greMissandei71`.
  greMissandei73: {
    character: 'missandei',
    type: { en: 'Late beloved', it: 'Amata defunta' },
    summary: {
      en: 'Missandei, then Daenerys’s interpreter. At Winterfell he promised to take her home to Naath. Off Dragonstone they were separated when Euron’s fleet attacked, and Grey Worm was there when Cersei had her beheaded at the gates of King’s Landing. After Daenerys’s death Grey Worm sailed with the Unsullied for Naath, to protect Missandei’s people.',
      it: 'Missandei, allora interprete di Daenerys. A Grande Inverno Verme Grigio le ha promesso di riportarla a Naath. Al largo di Roccia del Drago i due sono stati separati quando la flotta di Euron ha attaccato, e Verme Grigio era presente quando Cersei ha fatto decapitare Missandei alle porte di Approdo del Re. Dopo la morte di Daenerys Verme Grigio è salpato con gli Immacolati per Naath, per proteggere il popolo di Missandei.',
    },
  },
  // "A dream of spring": Jon reaches Castle Black, where Tormund is on the
  // walls, and the two lead the free folk beyond the Wall. Replaces
  // `beyond7.toJon68` from 73.
  toJon73: {
    character: 'jon-snow',
    type: { en: 'Friend', it: 'Amico' },
    summary: {
      en: 'Jon Snow, who once led the Night’s Watch. Sent back to the Watch, Jon reached Castle Black, where Tormund was on the walls. Jon and Tormund led the free folk out through the gate and north, beyond the Wall.',
      it: 'Jon Snow, un tempo lord comandante dei Guardiani della notte. Rimandato ai Guardiani, Jon è arrivato a Castello Nero, dove Tormund era sulle mura. Jon e Tormund hanno guidato insieme il popolo libero fuori dal cancello e a nord, oltre la Barriera.',
    },
  },
} satisfies Record<string, Relationship>

export const season3Relationships = {
  // Essos (#1650). The show: "Walk of Punishment" (episode 23), "Kissed by
  // Fire" (25) and "Second Sons" (28). The books: Daenerys III (chapter
  // 171).
  'missandei': [
    {
      episode: 23,
      chapter: 171,
      source: 'episode',
      value: [essos.misDaenerysDeal],
    },
    {
      episode: 25,
      chapter: 186,
      source: 'episode',
      value: [essos.misDaenerysAide, essos.misGreyWorm],
    },
    {
      episode: 28,
      chapter: 186,
      source: 'episode',
      value: [
        essos.misDaenerysBath,
        essos.misDaario,
        essos.misMero,
        essos.misGreyWorm,
      ],
    },
    {
      episode: 23,
      chapter: 171,
      source: 'chapter',
      value: [essos.misDaenerysFreed, essos.misKraznys],
    },
    // Stage 4 (#1770), the show: the road (31), the city's fall and her
    // lessons to Grey Worm (34), the river (38) and the goatherd (40). The
    // books: Daenerys V (201), Mero's attack. Each medium's other number
    // only orders its entries.
    {
      episode: 31,
      chapter: 201,
      source: 'episode',
      value: [
        essos4.misDaenerys31,
        essos.misGreyWorm,
        essos.misDaario,
        essos.misMero,
      ],
    },
    {
      episode: 34,
      chapter: 215,
      source: 'episode',
      value: [
        essos4.misGreyWorm34,
        essos4.misDaenerys34,
        essos.misDaario,
        essos.misMero,
      ],
    },
    {
      episode: 38,
      chapter: 215,
      source: 'episode',
      value: [
        essos4.misGreyWorm38,
        essos4.misDaenerys38,
        essos.misDaario,
        essos.misMero,
      ],
    },
    {
      episode: 40,
      chapter: 215,
      source: 'episode',
      value: [
        essos4.misDaenerys40,
        essos4.misGreyWorm40,
        essos.misDaario,
        essos.misMero,
      ],
    },
    {
      episode: 33,
      chapter: 201,
      source: 'chapter',
      value: [
        essos4.misDaenerys201,
        essos4.misBarristan201,
        essos4.misMero201,
        essos.misKraznys,
      ],
    },
    // Stage 5 (#1863), the show: "Kill the Boy" (45), "The Dance of Dragons"
    // (49) and "Mother's Mercy" (50). Chapters only order these entries
    // (see `meereen5`).
    {
      episode: 45,
      chapter: 295,
      source: 'episode',
      value: [
        meereen5.misGreyWorm45,
        meereen5.misDaenerys45,
        essos.misDaario,
        essos.misMero,
      ],
    },
    {
      episode: 49,
      chapter: 324,
      source: 'episode',
      value: [
        meereen5.misDaenerys49,
        meereen5.misTyrion49,
        meereen5.misGreyWorm45,
        essos.misDaario,
        essos.misMero,
      ],
    },
    {
      episode: 50,
      chapter: 327,
      source: 'episode',
      value: [
        meereen5.misDaario50,
        meereen5.misTyrion50,
        meereen5.misDaenerys49,
        meereen5.misGreyWorm45,
        essos.misMero,
      ],
    },
    // Stage 6, Meereen and the Dothraki (#1968).
    {
      episode: 51,
      chapter: 344,
      source: 'episode',
      value: [
        meereen5.misTyrion50,
        meereen5.misDaario50,
        meereen5.misDaenerys49,
        meereen5.misGreyWorm45,
      ],
    },
    {
      episode: 52,
      chapter: 277,
      source: 'episode',
      value: [
        meereen6.misTyrion52,
        meereen6.misGreyWorm52,
        meereen5.misDaario50,
        meereen5.misDaenerys49,
      ],
    },
    {
      episode: 54,
      chapter: 322,
      source: 'episode',
      value: [
        meereen6.misTyrion54,
        meereen6.misGrazdan54,
        meereen6.misGreyWorm52,
        meereen5.misDaenerys49,
      ],
    },
    {
      episode: 58,
      chapter: 342,
      source: 'episode',
      value: [
        meereen6.misDaenerys58,
        meereen6.misTyrion58,
        meereen6.misGreyWorm58,
        meereen6.misGrazdan54,
      ],
    },
    {
      episode: 59,
      chapter: 342,
      source: 'episode',
      value: [
        meereen6.misDaenerys59,
        meereen6.misGrazdan59,
        meereen6.misGreyWorm59,
        meereen6.misDaario59,
        meereen6.misTyrion58,
      ],
    },
    {
      episode: 60,
      chapter: 344,
      source: 'episode',
      value: [
        meereen6.misDaenerys60,
        meereen6.misTyrion60,
        meereen6.misDaario60,
        meereen6.misGreyWorm59,
        meereen6.misGrazdan59,
      ],
    },
    {
      episode: 62,
      chapter: 344,
      source: 'episode',
      value: [
        dragonstone7.misGreyWorm62,
        dragonstone7.misDaenerys62,
        meereen6.misTyrion60,
        meereen6.misDaario60,
      ],
    },
    {
      episode: 64,
      chapter: 344,
      source: 'episode',
      value: [
        dragonstone7.misGreyWorm64,
        dragonstone7.misJon64,
        dragonstone7.misDavos64,
        dragonstone7.misDaenerys62,
        meereen6.misTyrion60,
      ],
    },
    // Season 8 (#2634), "Winterfell" (68): Jon has given up his crown to
    // Daenerys.
    {
      episode: 68,
      chapter: 344,
      source: 'episode',
      value: [
        dragonstone7.misGreyWorm64,
        dragonstone7.misJon68,
        dragonstone7.misDavos64,
        dragonstone7.misDaenerys62,
        meereen6.misTyrion60,
      ],
    },
    // Season 8 (#2642), "A Knight of the Seven Kingdoms" (69): Grey Worm
    // promises to take Missandei home to Naath.
    {
      episode: 69,
      chapter: 344,
      source: 'episode',
      value: [
        winterfell8.misGreyWorm69,
        dragonstone7.misJon68,
        dragonstone7.misDavos64,
        dragonstone7.misDaenerys62,
        meereen6.misTyrion60,
      ],
    },
    // Season 8 (#2634), "The Last of the Starks" (71): Missandei is executed;
    // her death snapshot keeps her cards, reworded to stay true through 73.
    // #2654: the ambush, and Cersei. Jon leaves the page for the five-card cap.
    {
      episode: 71,
      chapter: 344,
      source: 'episode',
      value: [
        roadSouth8.misGreyWorm71,
        roadSouth8.misCersei71,
        dragonstone7.misDavos71,
        dragonstone7.misDaenerys71,
        dragonstone7.misTyrion71,
      ],
    },
    {
      episode: 52,
      chapter: 283,
      source: 'chapter',
      value: [
        meereen6.misBDaenerys283,
        essos4.misBarristan201,
        essos4.misMero201,
        essos.misKraznys,
      ],
    },
    {
      episode: 54,
      chapter: 322,
      source: 'chapter',
      value: [
        meereen6.misBDaenerys322,
        essos4.misBarristan201,
        essos4.misMero201,
        essos.misKraznys,
      ],
    },
    {
      episode: 58,
      chapter: 327,
      source: 'chapter',
      value: [
        meereen6.misBDaenerys327,
        meereen6.misBBarristan327,
        essos4.misMero201,
        essos.misKraznys,
      ],
    },
    {
      episode: 58,
      chapter: 342,
      source: 'chapter',
      value: [
        meereen6.misBBarristan342,
        meereen6.misBQuentyn342,
        meereen6.misBDaenerys327,
        essos4.misMero201,
        essos.misKraznys,
      ],
    },
  ],
  // Books only: Daenerys II and III (chapters 167 and 171), told at his
  // gate, where he dies.
  'kraznys-mo-nakloz': [
    {
      episode: 24,
      chapter: 171,
      source: 'chapter',
      value: [essos.kraDaenerys, essos.kraMissandei, essos.kraDrogon],
    },
  ],
  // The show: "Kissed by Fire" (25) and "The Rains of Castamere" (29). The
  // books: Daenerys IV (186).
  'grey-worm': [
    {
      episode: 25,
      chapter: 186,
      source: 'episode',
      value: [essos.greDaenerysName, essos.greMissandei],
    },
    {
      episode: 29,
      chapter: 186,
      source: 'episode',
      value: [
        essos.greDaenerysTrust,
        essos.greDaario,
        essos.greJorah,
        essos.greMissandei,
      ],
    },
    {
      episode: 25,
      chapter: 186,
      source: 'chapter',
      value: [essos.greDaenerysFreed, essos.greJorahTeacher],
    },
    // Stage 4 (#1770), the show: the contest with Daario (31), Meereen's
    // fall (34), the river and Jorah's banishment (38), and Drogon (40). The
    // books: the war council of Daenerys V (201).
    {
      episode: 31,
      chapter: 201,
      source: 'episode',
      value: [essos4.greDaario31, essos4.greDaenerys31, essos.greMissandei],
    },
    {
      episode: 34,
      chapter: 215,
      source: 'episode',
      value: [essos4.greDaenerys34, essos4.greMissandei34, essos4.greDaario31],
    },
    {
      episode: 38,
      chapter: 215,
      source: 'episode',
      value: [
        essos4.greMissandei38,
        essos4.greJorah38,
        essos4.greDaenerys34,
        essos4.greDaario31,
      ],
    },
    {
      episode: 40,
      chapter: 215,
      source: 'episode',
      value: [
        essos4.greDaenerys40,
        essos4.greMissandei38,
        essos4.greJorah38,
        essos4.greDaario31,
      ],
    },
    {
      episode: 33,
      chapter: 201,
      source: 'chapter',
      value: [essos4.greDaenerys201, essos4.greDaario201, essos4.greJorah201],
    },
    // Stage 5 (#1863), the show: "The Wars To Come" (41) to "Kill the Boy"
    // (45), and "Mother's Mercy" (50). Chapters only order these entries
    // (see `meereen5`).
    {
      episode: 41,
      chapter: 274,
      source: 'episode',
      value: [
        meereen5.greDaenerys41,
        essos4.greMissandei38,
        essos4.greJorah38,
        essos4.greDaario31,
      ],
    },
    {
      episode: 42,
      chapter: 274,
      source: 'episode',
      value: [
        meereen5.greDaario42,
        meereen5.greDaenerys41,
        essos4.greMissandei38,
        essos4.greJorah38,
      ],
    },
    {
      episode: 44,
      chapter: 283,
      source: 'episode',
      value: [
        meereen5.greBarristan44,
        meereen5.greDaenerys41,
        meereen5.greDaario42,
        essos4.greMissandei38,
        essos4.greJorah38,
      ],
    },
    {
      episode: 45,
      chapter: 295,
      source: 'episode',
      value: [
        meereen5.greMissandei45,
        meereen5.greBarristan45,
        meereen5.greDaenerys41,
        meereen5.greDaario42,
        essos4.greJorah38,
      ],
    },
    {
      episode: 50,
      chapter: 327,
      source: 'episode',
      value: [
        meereen5.greDaario50,
        meereen5.greTyrion50,
        meereen5.greDaenerys50,
        meereen5.greJorah50,
        meereen5.greMissandei45,
      ],
    },
    // Stage 6, Meereen and the Dothraki (#1968).
    {
      episode: 52,
      chapter: 277,
      source: 'episode',
      value: [
        meereen6.greTyrion52,
        meereen6.greMissandei52,
        meereen5.greDaario50,
        meereen5.greDaenerys50,
        meereen5.greJorah50,
      ],
    },
    {
      episode: 54,
      chapter: 322,
      source: 'episode',
      value: [
        meereen6.greTyrion54,
        meereen6.greGrazdan54,
        meereen6.greMissandei52,
        meereen5.greDaenerys50,
        meereen6.greJorah54,
      ],
    },
    {
      episode: 55,
      chapter: 299,
      source: 'episode',
      value: [
        meereen6.greTyrion54,
        meereen6.greGrazdan54,
        meereen6.greMissandei52,
        meereen5.greDaenerys50,
        meereen6.greJorah58,
      ],
    },
    {
      episode: 58,
      chapter: 342,
      source: 'episode',
      value: [
        meereen6.greDaenerys58,
        meereen6.greTyrion58,
        meereen6.greMissandei58,
        meereen6.greJorah58,
        meereen6.greGrazdan54,
      ],
    },
    {
      episode: 59,
      chapter: 342,
      source: 'episode',
      value: [
        meereen6.greDaenerys59,
        meereen6.greGrazdan59,
        meereen6.greDaario59,
        meereen6.greTyrion58,
        meereen6.greMissandei58,
      ],
    },
    {
      episode: 60,
      chapter: 344,
      source: 'episode',
      value: [
        meereen6.greDaenerys60,
        meereen6.greTyrion60,
        meereen6.greDaario60,
        meereen6.greMissandei58,
        meereen6.greGrazdan59,
      ],
    },
    {
      episode: 62,
      chapter: 344,
      source: 'episode',
      value: [
        dragonstone7.greMissandei62,
        dragonstone7.greTyrion62,
        dragonstone7.greDaenerys62,
        meereen6.greDaario60,
      ],
    },
    {
      episode: 63,
      chapter: 344,
      source: 'episode',
      value: [
        dragonstone7.greTyrion63,
        dragonstone7.greEuron63,
        dragonstone7.greMissandei62,
        dragonstone7.greDaenerys62,
        meereen6.greDaario60,
      ],
    },
    // Season 8 (#2642), "A Knight of the Seven Kingdoms" (69): Grey Worm
    // promises to take Missandei home to Naath.
    {
      episode: 69,
      chapter: 344,
      source: 'episode',
      value: [
        dragonstone7.greTyrion63,
        dragonstone7.greEuron63,
        winterfell8.greMissandei69,
        dragonstone7.greDaenerys62,
        meereen6.greDaario60,
      ],
    },
    // Season 8 (#2634), "The Last of the Starks" (71): Missandei is executed.
    // #2654: Euron's fleet takes her, and Cersei has her beheaded. Daario
    // leaves the page for the five-card cap.
    {
      episode: 71,
      chapter: 344,
      source: 'episode',
      value: [
        dragonstone7.greTyrion63,
        roadSouth8.greEuron71,
        roadSouth8.greMissandei71,
        dragonstone7.greDaenerys62,
        roadSouth8.greCersei71,
      ],
    },
    // Season 8, the road south (#2654), "The Bells" (72): Grey Worm arrests
    // Varys, and the sack of King's Landing.
    {
      episode: 72,
      chapter: 344,
      source: 'episode',
      value: [
        dragonstone7.greTyrion63,
        roadSouth8.greEuron72,
        roadSouth8.greMissandei71,
        roadSouth8.greDaenerys72,
        roadSouth8.greCersei72,
      ],
    },
    // Season 8 (#2634), "The Iron Throne" (73): Daenerys dies, and Tyrion
    // resigns as her Hand. The aftermath (#2658): Grey Worm executes the
    // prisoners, holds Jon and Tyrion, and sails for Naath. Built on the page
    // at 72; Euron leaves it for the five-card cap.
    {
      episode: 73,
      chapter: 344,
      source: 'episode',
      value: [
        aftermath8.greDaenerys73,
        aftermath8.greJon73,
        aftermath8.greTyrion73,
        aftermath8.greMissandei73,
        roadSouth8.greCersei72,
      ],
    },
    {
      episode: 55,
      chapter: 302,
      source: 'chapter',
      value: [
        meereen6.greBDaenerys302,
        essos4.greDaario201,
        essos4.greJorah201,
      ],
    },
    {
      episode: 54,
      chapter: 308,
      source: 'chapter',
      value: [
        meereen6.greBDaenerys308,
        essos4.greDaario201,
        essos4.greJorah201,
      ],
    },
    {
      episode: 58,
      chapter: 342,
      source: 'chapter',
      value: [
        meereen6.greBDaenerys342,
        meereen6.greBBarristan342,
        essos4.greDaario201,
        essos4.greJorah201,
      ],
    },
  ],
  // The show keeps the gold and gives Drogon no name in this stage; the
  // books' envoy takes his gold back after Drogon burns his tokar (Game of
  // Thrones Wiki, Razdal mo Eraz, "In the books").
  'grazdan-mo-eraz': [
    {
      episode: 27,
      chapter: 186,
      source: 'episode',
      value: [essos.graDaenerysShow, essos.graMissandei],
    },
    {
      episode: 27,
      chapter: 186,
      source: 'chapter',
      value: [essos.graDaenerysBooks, essos.graDrogon],
    },
    // Stage 6, the show (#1968): the master of Yunkai at Meereen. He keeps
    // the cards he died with.
    {
      episode: 54,
      chapter: 322,
      source: 'episode',
      value: [meereen6.graTyrion54, meereen6.graDaenerys54, essos.graMissandei],
    },
    {
      episode: 59,
      chapter: 342,
      source: 'episode',
      value: [
        meereen6.graDaenerys59,
        meereen6.graGreyWorm59,
        meereen6.graTyrion54,
        essos.graMissandei,
      ],
    },
    // Season 8 (#2692), "The Last of the Starks" (71): Missandei dies.
    {
      episode: 71,
      chapter: 344,
      source: 'episode',
      value: [
        meereen6.graDaenerys59,
        meereen6.graGreyWorm59,
        meereen6.graTyrion54,
        essos.graMissandei71,
      ],
    },
    // Season 8 (#2692), "The Iron Throne" (73): Daenerys dies.
    {
      episode: 73,
      chapter: 344,
      source: 'episode',
      value: [
        meereen6.graDaenerys73,
        meereen6.graGreyWorm59,
        meereen6.graTyrion73,
        essos.graMissandei71,
      ],
    },
    // The books: Dance tells nothing of him, so an opening at 272 only
    // moves the queen out of her camp outside Yunkai.
    {
      episode: 51,
      chapter: 272,
      source: 'chapter',
      value: [meereen6.graBDaenerys272, essos.graDrogon],
    },
  ],
  // The show's Daario kills him in "Second Sons" (28), the episode that
  // names him; the books' Mero lives through the stage.
  'mero': [
    {
      episode: 28,
      chapter: 186,
      source: 'episode',
      value: [
        essos.merDaenerysShow,
        essos.merDaario,
        essos.merMissandei,
        essos.merGreyWorm,
      ],
    },
    // Season 8 (#2692), "The Last of the Starks" (71): Missandei dies.
    {
      episode: 71,
      chapter: 344,
      source: 'episode',
      value: [
        essos.merDaenerysShow,
        essos.merDaario,
        essos.merMissandei71,
        essos.merGreyWorm,
      ],
    },
    // Older stale cards (#2732), "The Iron Throne" (73): Daenerys dies.
    {
      episode: 73,
      chapter: 344,
      source: 'episode',
      value: [
        essos.merDaenerys73,
        essos.merDaario,
        essos.merMissandei71,
        essos.merGreyWorm,
      ],
    },
    {
      episode: 28,
      chapter: 186,
      source: 'chapter',
      value: [essos.merDaenerysBooks],
    },
    // Stage 4 (#1770). Books only: Daenerys V (201), where he dies.
    {
      episode: 33,
      chapter: 201,
      source: 'chapter',
      value: [essos4.merDaenerys201, essos4.merBarristan201],
    },
  ],
  // The show: an officer of the Second Sons, "Second Sons" (28) and "The
  // Rains of Castamere" (29). The books: a captain of the Stormcrows,
  // Daenerys IV (186).
  'daario-naharis': [
    {
      episode: 28,
      chapter: 186,
      source: 'episode',
      value: [essos.daaDaenerysOath, essos.daaMero, essos.daaMissandei],
    },
    {
      episode: 29,
      chapter: 186,
      source: 'episode',
      value: [
        essos.daaDaenerysYunkai,
        essos.daaJorah,
        essos.daaGreyWorm,
        essos.daaMeroDead,
      ],
    },
    {
      episode: 28,
      chapter: 186,
      source: 'chapter',
      value: [
        essos.daaDaenerysStormcrows,
        essos.daaPrendahl,
        essos.daaJorahWary,
      ],
    },
    // Stage 4 (#1770). The show: "Two Swords" (31), "Breaker of Chains"
    // (33), "First of His Name" (35), "Mockingbird" (37) and Jorah's
    // banishment in "The Mountain and the Viper" (38). The books: Daenerys
    // V (201) and VI (215).
    {
      episode: 31,
      chapter: 201,
      source: 'episode',
      value: [essos4.daaDaenerys31, essos4.daaGreyWorm31],
    },
    {
      episode: 33,
      chapter: 201,
      source: 'episode',
      value: [essos4.daaDaenerys33, essos4.daaGreyWorm31],
    },
    {
      episode: 35,
      chapter: 215,
      source: 'episode',
      value: [essos4.daaDaenerys35, essos4.daaGreyWorm31],
    },
    {
      episode: 37,
      chapter: 215,
      source: 'episode',
      value: [essos4.daaDaenerys37, essos4.daaJorah37, essos4.daaGreyWorm31],
    },
    {
      episode: 38,
      chapter: 215,
      source: 'episode',
      value: [essos4.daaDaenerys37, essos4.daaJorah38, essos4.daaGreyWorm31],
    },
    {
      episode: 33,
      chapter: 201,
      source: 'chapter',
      value: [
        essos4.daaDaenerys201,
        essos4.daaGreyWorm201,
        essos4.daaJorah201,
        essos.daaPrendahl,
      ],
    },
    {
      episode: 38,
      chapter: 215,
      source: 'chapter',
      value: [
        essos4.daaDaenerys215,
        essos4.daaJorah215,
        essos4.daaGreyWorm201,
        essos.daaPrendahl,
      ],
    },
    // Stage 5 (#1863), the show: "The Wars To Come" (41) to "Mother's
    // Mercy" (50). Chapters only order these entries (see `meereen5`).
    {
      episode: 41,
      chapter: 274,
      source: 'episode',
      value: [meereen5.daaDaenerys41, essos4.daaJorah38, essos4.daaGreyWorm31],
    },
    {
      episode: 42,
      chapter: 274,
      source: 'episode',
      value: [
        meereen5.daaGreyWorm42,
        meereen5.daaDaenerys41,
        essos4.daaJorah38,
      ],
    },
    {
      episode: 44,
      chapter: 283,
      source: 'episode',
      value: [
        meereen5.daaDaenerys44,
        meereen5.daaHizdahr44,
        meereen5.daaGreyWorm42,
        essos4.daaJorah38,
      ],
    },
    {
      episode: 45,
      chapter: 295,
      source: 'episode',
      value: [
        meereen5.daaDaenerys45,
        meereen5.daaBarristan45,
        meereen5.daaHizdahr45,
        meereen5.daaGreyWorm42,
        essos4.daaJorah38,
      ],
    },
    {
      episode: 47,
      chapter: 315,
      source: 'episode',
      value: [
        meereen5.daaDaenerys47,
        meereen5.daaHizdahr47,
        meereen5.daaBarristan45,
        meereen5.daaGreyWorm42,
        essos4.daaJorah38,
      ],
    },
    {
      episode: 49,
      chapter: 324,
      source: 'episode',
      value: [
        meereen5.daaDaenerys49,
        meereen5.daaHizdahr49,
        meereen5.daaJorah49,
        meereen5.daaBarristan45,
        meereen5.daaGreyWorm42,
      ],
    },
    {
      episode: 50,
      chapter: 327,
      source: 'episode',
      value: [
        meereen5.daaDaenerys50,
        meereen5.daaJorah50,
        meereen5.daaTyrion50,
        meereen5.daaGreyWorm50,
        meereen5.daaHizdahr49,
      ],
    },
    // Stage 6, Meereen and the Dothraki (#1968).
    {
      episode: 51,
      chapter: 344,
      source: 'episode',
      value: [
        meereen6.daaDaenerys51,
        meereen6.daaJorah51,
        meereen5.daaTyrion50,
        meereen5.daaGreyWorm50,
      ],
    },
    {
      episode: 54,
      chapter: 344,
      source: 'episode',
      value: [
        meereen6.daaDaenerys54,
        meereen6.daaJorah54,
        meereen6.daaTyrion54,
      ],
    },
    {
      episode: 55,
      chapter: 344,
      source: 'episode',
      value: [
        meereen6.daaJorah55,
        meereen6.daaDaenerys54,
        meereen6.daaTyrion54,
      ],
    },
    {
      episode: 56,
      chapter: 343,
      source: 'episode',
      value: [
        meereen6.daaDaenerys56,
        meereen6.daaJorah55,
        meereen6.daaTyrion54,
      ],
    },
    {
      episode: 58,
      chapter: 342,
      source: 'episode',
      value: [
        meereen6.daaDaenerys58,
        meereen6.daaTyrion58,
        meereen6.daaJorah55,
      ],
    },
    {
      episode: 59,
      chapter: 342,
      source: 'episode',
      value: [
        meereen6.daaDaenerys59,
        meereen6.daaTyrion58,
        meereen6.daaJorah55,
      ],
    },
    {
      episode: 60,
      chapter: 344,
      source: 'episode',
      value: [
        meereen6.daaDaenerys60,
        meereen6.daaTyrion60,
        meereen6.daaGreyWorm60,
        meereen6.daaJorah55,
      ],
    },
    // Season 8 (#2692), "The Iron Throne" (73): Daenerys dies, and Tyrion is no
    // longer her Hand.
    {
      episode: 73,
      chapter: 344,
      source: 'episode',
      value: [
        meereen6.daaDaenerys73,
        meereen6.daaTyrion73,
        meereen6.daaGreyWorm60,
        meereen6.daaJorah55,
      ],
    },
    {
      episode: 51,
      chapter: 274,
      source: 'chapter',
      value: [essos4.daaDaenerys215, essos4.daaJorah215, essos4.daaGreyWorm201],
    },
    {
      episode: 58,
      chapter: 295,
      source: 'chapter',
      value: [
        meereen6.daaBDaenerys295,
        essos4.daaJorah215,
        essos4.daaGreyWorm201,
      ],
    },
    {
      episode: 54,
      chapter: 308,
      source: 'chapter',
      value: [
        meereen6.daaBDaenerys308,
        essos4.daaJorah215,
        essos4.daaGreyWorm201,
      ],
    },
    {
      episode: 56,
      chapter: 315,
      source: 'chapter',
      value: [
        meereen6.daaBDaenerys315,
        meereen6.daaBQuentyn315,
        meereen6.daaBHizdahr315,
        essos4.daaJorah215,
        essos4.daaGreyWorm201,
      ],
    },
    {
      episode: 54,
      chapter: 322,
      source: 'chapter',
      value: [
        meereen6.daaBDaenerys322,
        meereen6.daaBQuentyn315,
        meereen6.daaBHizdahr315,
        essos4.daaJorah215,
        essos4.daaGreyWorm201,
      ],
    },
    {
      episode: 58,
      chapter: 342,
      source: 'chapter',
      value: [
        meereen6.daaBDaenerys322,
        meereen6.daaBQuentyn342,
        meereen6.daaBHizdahr315,
        essos4.daaJorah215,
        essos4.daaGreyWorm201,
      ],
    },
  ],
  // Books only: Daenerys IV (186), told at his gate, where he dies.
  'prendahl-na-ghezn': [
    {
      episode: 28,
      chapter: 186,
      source: 'chapter',
      value: [essos.preDaenerys, essos.preDaario],
    },
  ],
  // Robb's war and the Riverlands (#1653). Books only: Catelyn II (158),
  // III (164), V (189) and VII (195). Episodes only order the entries.
  'jeyne-westerling': [
    {
      episode: 23,
      chapter: 158,
      source: 'chapter',
      value: [
        riverlands.jeyRobb,
        riverlands.jeyCatelyn,
        riverlands.jeyGreyWind,
        riverlands.jeyRolph,
        riverlands.jeyRaynald,
      ],
    },
    {
      episode: 25,
      chapter: 164,
      source: 'chapter',
      value: [
        riverlands.jeyRobb,
        riverlands.jeyCatelynAdvice,
        riverlands.jeyGreyWind,
        riverlands.jeyRolph,
        riverlands.jeyRaynald,
      ],
    },
    {
      episode: 27,
      chapter: 189,
      source: 'chapter',
      value: [
        riverlands.jeyRobbLeaves,
        riverlands.jeyCatelynAdvice,
        riverlands.jeyRaynaldBanner,
        riverlands.jeyRolphErrand,
        riverlands.jeyGreyWind,
      ],
    },
    {
      episode: 29,
      chapter: 195,
      source: 'chapter',
      value: [
        riverlands.jeyRobbDead,
        riverlands.jeyCatelynDead,
        riverlands.jeyRaynaldPast,
        riverlands.jeyRolphPast,
        riverlands.jeyGreyWindPast,
      ],
    },
    // Stage 5, the books (#1865): Jaime VI (264) and Jaime VII (270).
    {
      episode: 58,
      chapter: 264,
      source: 'chapter',
      value: [
        riverlands5.jeyBrynden264,
        riverlands.jeyRobbDead,
        riverlands.jeyCatelynDead,
        riverlands.jeyRaynaldPast,
        riverlands.jeyRolphPast,
      ],
    },
    {
      episode: 58,
      chapter: 270,
      source: 'chapter',
      value: [
        riverlands5.jeyJaime270,
        riverlands5.jeyBrynden270,
        riverlands5.jeyEdmure270,
        riverlands.jeyRobbDead,
        riverlands.jeyCatelynDead,
      ],
    },
  ],
  // Books only: Catelyn II (158), V (189) and VII (195).
  'rolph-spicer': [
    {
      episode: 23,
      chapter: 158,
      source: 'chapter',
      value: [
        riverlands.rolJeyne,
        riverlands.rolRobb,
        riverlands.rolGreyWind,
        riverlands.rolCatelyn,
      ],
    },
    {
      episode: 27,
      chapter: 189,
      source: 'chapter',
      value: [
        riverlands.rolJeyne,
        riverlands.rolRobbErrand,
        riverlands.rolGreyWind,
        riverlands.rolCatelyn,
      ],
    },
    {
      episode: 29,
      chapter: 195,
      source: 'chapter',
      value: [
        riverlands.rolJeynePast,
        riverlands.rolRobbDead,
        riverlands.rolGreyWind,
        riverlands.rolCatelynDead,
      ],
    },
  ],
  // Books only: Catelyn II (158), VI (193) and VII (195).
  'raynald-westerling': [
    {
      episode: 23,
      chapter: 158,
      source: 'chapter',
      value: [riverlands.rayJeyne, riverlands.rayRobb, riverlands.rayCatelyn],
    },
    {
      episode: 28,
      chapter: 193,
      source: 'chapter',
      value: [
        riverlands.rayRobbBanner,
        riverlands.rayGreyWind,
        riverlands.rayJeyneHome,
        riverlands.rayCatelyn,
      ],
    },
    {
      episode: 29,
      chapter: 195,
      source: 'chapter',
      value: [
        riverlands.rayRobbDead,
        riverlands.rayGreyWindPast,
        riverlands.rayJeyneHome,
        riverlands.rayCatelynDead,
      ],
    },
    // Stage 5, the books (#1865): Jaime VII (270).
    {
      episode: 58,
      chapter: 270,
      source: 'chapter',
      value: [
        riverlands.rayRobbDead,
        riverlands.rayGreyWindPast,
        riverlands5.rayJeyne270,
        riverlands.rayCatelynDead,
      ],
    },
  ],
  // The show: "Walk of Punishment" (23) and "Kissed by Fire" (25), where he
  // dies. The books: Catelyn III (164), where his body is laid before
  // Robb, so the books' record opens dead.
  'willem-lannister': [
    {
      episode: 23,
      chapter: 164,
      source: 'episode',
      value: [
        riverlands.wilTalisa,
        riverlands.wilEdmure,
        riverlands.wilMartyn,
        riverlands.wilRobb,
      ],
    },
    {
      episode: 25,
      chapter: 164,
      source: 'episode',
      value: [
        riverlands.wilRickard,
        riverlands.wilMartynDead,
        riverlands.wilTalisaPast,
        riverlands.wilEdmurePast,
      ],
    },
    {
      episode: 25,
      chapter: 164,
      source: 'chapter',
      value: [riverlands.wilRickardBook, riverlands.wilRobbBook],
    },
  ],
  // Show only: "Walk of Punishment" (23) and "Kissed by Fire" (25), where
  // he dies.
  'martyn-lannister': [
    {
      episode: 23,
      chapter: 164,
      source: 'episode',
      value: [
        riverlands.marTalisa,
        riverlands.marEdmure,
        riverlands.marWillem,
        riverlands.marRobb,
      ],
    },
    {
      episode: 25,
      chapter: 164,
      source: 'episode',
      value: [
        riverlands.marRickard,
        riverlands.marWillemDead,
        riverlands.marTalisaPast,
      ],
    },
  ],
  // The show says his name only in episode 60, past the stage: his cards
  // are the books', Catelyn IV (179), VI (193) and VII (195).
  'lothar-frey': [
    {
      episode: 60,
      chapter: 179,
      source: 'chapter',
      value: [
        riverlands.lotWalder,
        riverlands.lotRobb,
        riverlands.lotEdmure,
        riverlands.lotCatelyn,
        riverlands.lotWalderRivers,
      ],
    },
    {
      episode: 60,
      chapter: 193,
      source: 'chapter',
      value: [
        riverlands.lotGreyWind,
        riverlands.lotRobbGuest,
        riverlands.lotWalder,
        riverlands.lotEdmureWed,
        riverlands.lotCatelyn,
      ],
    },
    {
      episode: 60,
      chapter: 195,
      source: 'chapter',
      value: [
        riverlands.lotWalderFeast,
        riverlands.lotRobbDead,
        riverlands.lotCatelynDead,
        riverlands.lotEdmureFeast,
        riverlands.lotGreyWindPast,
      ],
    },
    // Stage 6 (#1970), the show: "The Winds of Winter" (60), his show gate,
    // where he dies.
    {
      episode: 60,
      chapter: 344,
      source: 'episode',
      value: [
        riverlands6.lotWalder60,
        riverlands6.lotRivers60,
        riverlands6.lotArya60,
      ],
    },
  ],
  // As Lothar: the books' Catelyn IV (179), and Robb's death in Catelyn
  // VII (195).
  'walder-rivers': [
    {
      episode: 60,
      chapter: 179,
      source: 'chapter',
      value: [riverlands.wriWalder, riverlands.wriLothar, riverlands.wriRobb],
    },
    {
      episode: 60,
      chapter: 195,
      source: 'chapter',
      value: [
        riverlands6.wriWalder195,
        riverlands6.wriLothar195,
        riverlands.wriRobbDead,
      ],
    },
    // Stage 6 (#1970), the show: "The Winds of Winter" (60), his show gate,
    // where he dies.
    {
      episode: 60,
      chapter: 344,
      source: 'episode',
      value: [
        riverlands6.wriWalder60,
        riverlands6.wriLothar60,
        riverlands6.wriArya60,
      ],
    },
  ],
  // Both media at her gate, "The Climb" (26) and Catelyn IV (179); then the
  // show's wedding, "The Rains of Castamere" (29), and the books', Catelyn
  // VI and VII (193, 195).
  'roslin-frey': [
    {
      episode: 26,
      chapter: 179,
      value: [riverlands.rosWalder, riverlands.rosEdmure],
    },
    {
      episode: 29,
      chapter: 195,
      source: 'episode',
      value: [
        riverlands.rosEdmureShow,
        riverlands.rosWalderShow,
        riverlands.rosRobbShow,
        riverlands.rosCatelynShow,
        riverlands.rosTalisa,
      ],
    },
    {
      episode: 29,
      chapter: 195,
      source: 'chapter',
      value: [
        riverlands.rosEdmureBook,
        riverlands.rosWalderBook,
        riverlands.rosLothar,
        riverlands.rosRobbBook,
        riverlands.rosCatelynBook,
      ],
    },
    // Stage 6 (#1970), the show: "The Winds of Winter" (60), where her father
    // dies.
    {
      episode: 60,
      chapter: 344,
      source: 'episode',
      value: [
        riverlands6.rosEdmure60,
        riverlands6.rosWalder60,
        riverlands.rosRobbShow,
        riverlands.rosCatelynShow,
        riverlands.rosTalisa,
      ],
    },
    // Season 8 (#2692), "The Iron Throne" (73): Edmure, freed, sits on the
    // Dragonpit council.
    {
      episode: 73,
      chapter: 344,
      source: 'episode',
      value: [
        riverlands6.rosEdmure73,
        riverlands6.rosWalder60,
        riverlands.rosRobbShow,
        riverlands.rosCatelynShow,
        riverlands.rosTalisa,
      ],
    },
  ],
  // Books only: Catelyn VI (193) and VII (195).
  'ryman-frey': [
    {
      episode: 29,
      chapter: 193,
      source: 'chapter',
      value: [riverlands.rymRobb, riverlands.rymCatelyn, riverlands.rymWalder],
    },
    {
      episode: 29,
      chapter: 195,
      source: 'chapter',
      value: [
        riverlands.rymDacey,
        riverlands.rymCatelynFeast,
        riverlands.rymRobbDead,
        riverlands.rymWalderFeast,
      ],
    },
    // Stage 5, the books (#1865): Jaime V (259), Jaime VI (264) and Jaime VII
    // (270), where he is told hanged and his cards turn to the past.
    {
      episode: 57,
      chapter: 259,
      source: 'chapter',
      value: [
        riverlands5.rymEdmure259,
        riverlands.rymWalderFeast,
        riverlands.rymCatelynFeast,
        riverlands.rymRobbDead,
        riverlands.rymDacey,
      ],
    },
    {
      episode: 58,
      chapter: 264,
      source: 'chapter',
      value: [
        riverlands5.rymJaime264,
        riverlands5.rymEdmure264,
        riverlands.rymWalderFeast,
        riverlands.rymCatelynFeast,
      ],
    },
    {
      episode: 58,
      chapter: 270,
      source: 'chapter',
      value: [
        riverlands5.rymJaime270,
        riverlands5.rymEdmure264,
        riverlands.rymWalderFeast,
        riverlands.rymCatelynFeast,
      ],
    },
  ],
  // Books only: Catelyn VII (195), told at his gate, where he dies.
  'aegon-frey': [
    {
      episode: 29,
      chapter: 195,
      source: 'chapter',
      value: [riverlands.aegCatelyn, riverlands.aegWalder],
    },
  ],
  // King's Landing (#1651). The show: "Dark Wings, Dark Words" (22), "And
  // Now His Watch Is Ended" (24), "Kissed by Fire" (25) and "The Climb"
  // (26). The books: Sansa I (150).
  'olenna-tyrell': [
    {
      episode: 22,
      chapter: 150,
      source: 'episode',
      value: [
        kingsLanding.oleSansaShow,
        kingsLanding.oleMargaeryShow,
        kingsLanding.oleLorasShow,
      ],
    },
    {
      episode: 24,
      chapter: 160,
      source: 'episode',
      value: [
        kingsLanding.oleVarys,
        kingsLanding.oleSansaMatch,
        kingsLanding.oleCersei,
        kingsLanding.oleMargaeryShow,
        kingsLanding.oleLorasShow,
      ],
    },
    // "The Climb": the meeting with Tywin, after the wedding costs with
    // Tyrion in "Kissed by Fire".
    {
      episode: 26,
      chapter: 172,
      source: 'episode',
      value: [
        kingsLanding.oleTywin,
        kingsLanding.oleCerseiBride,
        kingsLanding.oleLorasBetrothed,
        kingsLanding.oleTyrion,
        kingsLanding.oleSansaMatch26,
      ],
    },
    {
      episode: 22,
      chapter: 150,
      source: 'chapter',
      value: [
        kingsLanding.oleSansaBooks,
        kingsLanding.oleMargaeryBooks,
        kingsLanding.oleMace,
        kingsLanding.oleJoffrey,
        kingsLanding.oleLorasBooks,
      ],
    },
    // "The Lion and the Rose" (32): Sansa vanishes, and the match the
    // Tyrells wanted with her ends (#1795 review).
    {
      episode: 32,
      chapter: 204,
      source: 'episode',
      value: [
        kingsLanding.oleTywin,
        kingsLanding.oleCerseiBride,
        kingsLanding.oleLorasBetrothed,
        kingsLanding.oleTyrion,
        kingsLanding4.oleSansaGoneShow,
      ],
    },
    // Stage 4 (#1763). The show: "Oathkeeper" (34), the new match. The
    // books: Tyrion VIII (204), the king's death.
    {
      episode: 34,
      chapter: 206,
      source: 'episode',
      value: [
        kingsLanding4.oleMargaeryTommen,
        kingsLanding4.oleTommen,
        kingsLanding.oleCerseiBride,
        kingsLanding.oleLorasBetrothed,
      ],
    },
    // "The Children" (40): the match with Cersei is off.
    {
      episode: 40,
      chapter: 221,
      source: 'episode',
      value: [
        kingsLanding4.oleMargaeryTommen,
        kingsLanding4.oleTommen,
        kingsLanding4.oleCerseiRefused,
        kingsLanding4.oleLorasSpared,
      ],
    },
    {
      episode: 32,
      chapter: 204,
      source: 'chapter',
      value: [
        kingsLanding4.oleSansaGone,
        kingsLanding4.oleMargaeryWidow,
        kingsLanding4.oleMaceHighgarden,
        kingsLanding4.oleJoffreyDead,
        kingsLanding.oleLorasBooks,
      ],
    },
    // Stage 5 (#1858). The show: the wedding (43), her return (46) and the
    // High Sparrow (47).
    {
      episode: 43,
      chapter: 250,
      source: 'episode',
      value: [
        kingsLanding5.oleMargaery43,
        kingsLanding5.oleTommen43,
        kingsLanding4.oleCerseiRefused,
        kingsLanding4.oleLorasSpared,
      ],
    },
    {
      episode: 44,
      chapter: 254,
      source: 'episode',
      value: [
        kingsLanding5.oleLoras44,
        kingsLanding5.oleMargaery43,
        kingsLanding5.oleTommen43,
        kingsLanding4.oleCerseiRefused,
      ],
    },
    {
      episode: 46,
      chapter: 258,
      source: 'episode',
      value: [
        kingsLanding5.oleLoras46,
        kingsLanding5.oleMargaery46,
        kingsLanding5.oleCersei46,
        kingsLanding5.oleTommen43,
      ],
    },
    {
      episode: 47,
      chapter: 269,
      source: 'episode',
      value: [
        kingsLanding5.oleHighSparrow47,
        kingsLanding5.oleLoras46,
        kingsLanding5.oleMargaery46,
        kingsLanding5.oleCersei47,
        kingsLanding5.oleTommen43,
      ],
    },
    // The books: Cersei II (233), III (238) and X (269).
    {
      episode: 41,
      chapter: 233,
      source: 'chapter',
      value: [
        kingsLanding5.oleCersei233,
        kingsLanding5.oleMargaery233,
        kingsLanding4.oleMaceHighgarden,
        kingsLanding4.oleJoffreyDead,
        kingsLanding.oleLorasBooks,
      ],
    },
    {
      episode: 43,
      chapter: 238,
      source: 'chapter',
      value: [
        kingsLanding5.oleMargaery238,
        kingsLanding5.oleCersei238,
        kingsLanding4.oleMaceHighgarden,
        kingsLanding4.oleJoffreyDead,
        kingsLanding.oleLorasBooks,
      ],
    },
    {
      episode: 47,
      chapter: 269,
      source: 'chapter',
      value: [
        kingsLanding5.oleMargaery269,
        kingsLanding5.oleCersei269,
        kingsLanding4.oleMaceHighgarden,
        kingsLanding4.oleJoffreyDead,
        kingsLanding.oleLorasBooks,
      ],
    },
    {
      episode: 50,
      chapter: 337,
      source: 'episode',
      value: [
        kingsLanding5.oleCersei50,
        kingsLanding5.oleHighSparrow47,
        kingsLanding5.oleLoras46,
        kingsLanding5.oleMargaery46,
        kingsLanding5.oleTommen43,
      ],
    },
    // Stage 6 (#1963), the show: "Book of the Stranger" (54) to "The
    // Winds of Winter" (60); the Dorne and the Reach group (#1971) adds her
    // alliance at 60. The books: Cersei I (326).
    {
      episode: 54,
      chapter: 344,
      source: 'episode',
      value: [
        kingsLanding6.oleCersei54,
        kingsLanding6.oleKevan54,
        kingsLanding6.oleJaime54,
        kingsLanding5.oleMargaery46,
        kingsLanding5.oleLoras46,
      ],
    },
    {
      episode: 56,
      chapter: 326,
      source: 'episode',
      value: [
        kingsLanding6.oleMargaery56,
        kingsLanding6.oleHighSparrow56,
        kingsLanding6.oleCersei54,
        kingsLanding6.oleKevan54,
        kingsLanding5.oleLoras46,
      ],
    },
    {
      episode: 57,
      chapter: 344,
      source: 'episode',
      value: [
        kingsLanding6.oleMargaery57,
        kingsLanding6.oleCersei57,
        kingsLanding6.oleHighSparrow56,
        kingsLanding6.oleLoras57,
        kingsLanding6.oleKevan54,
      ],
    },
    {
      episode: 60,
      chapter: 344,
      source: 'episode',
      value: [
        kingsLanding6.oleMargaery60,
        kingsLanding6.oleLoras60,
        kingsLanding6.oleMace60,
        kingsLanding6.oleCersei60,
        // Dorne and the Reach (#1971): the alliance in the Water Gardens.
        dorne6.oleEllaria60,
      ],
    },
    {
      episode: 48,
      chapter: 326,
      source: 'chapter',
      value: [
        kingsLanding6.oleMargaery326,
        kingsLanding6.oleCersei326,
        kingsLanding6.oleMace326,
        kingsLanding4.oleJoffreyDead,
        kingsLanding6.oleLoras326,
      ],
    },
    // Stage 7, the war in the south (#2618), the show: Daenerys's council in
    // "Stormborn" (62), and the fall of Highgarden in "The Queen's Justice"
    // (63), where she dies and keeps these cards. Loras and Mace leave her
    // page at 62 for the five-card cap; Tyrion and Ellaria leave it at 63.
    {
      episode: 62,
      chapter: 344,
      source: 'episode',
      value: [
        south7.oleDaenerys62,
        south7.oleTyrion62,
        south7.oleEllaria62,
        south7.oleCersei62,
        kingsLanding6.oleMargaery60,
      ],
    },
    {
      episode: 63,
      chapter: 344,
      source: 'episode',
      value: [
        south7.oleJaime63,
        south7.oleJoffrey63,
        south7.oleCersei63,
        south7.oleDaenerys62,
        kingsLanding6.oleMargaery60,
      ],
    },
    // Season 8 (#2634), "The Bells" (72): Cersei dies in the Red Keep.
    {
      episode: 72,
      chapter: 344,
      source: 'episode',
      value: [
        south7.oleJaime63,
        south7.oleJoffrey63,
        south7.oleCersei72,
        south7.oleDaenerys62,
        kingsLanding6.oleMargaery60,
      ],
    },
    // Season 8 (#2634), "The Iron Throne" (73): Daenerys dies.
    {
      episode: 73,
      chapter: 344,
      source: 'episode',
      value: [
        south7.oleJaime63,
        south7.oleJoffrey63,
        south7.oleCersei72,
        south7.oleDaenerys73,
        kingsLanding6.oleMargaery60,
      ],
    },
  ],
  // Books only: Sansa I (150), Sansa II (160, the cousins' ranks), Sansa
  // III (172, the wedding feast) and Tyrion VIII (204, Joffrey's death).
  // Episodes only order them.
  'megga-tyrell': [
    ...COUSINS_BEFORE_THE_WEDDING,
    {
      episode: 28,
      chapter: 172,
      source: 'chapter',
      value: [
        kingsLanding.cousinMargaery,
        kingsLanding.cousinSansaSnubbed,
        kingsLanding.megElinor,
        kingsLanding.megTommen,
      ],
    },
    // Older stale cards (#2720), Tyrion VIII (204): Joffrey dies at his
    // wedding feast. Episode 32 only orders the entry; the page copies the
    // one before, one card swapped.
    {
      episode: 32,
      chapter: 204,
      source: 'chapter',
      value: [
        kingsLanding.cousinMargaery204,
        kingsLanding.cousinSansaSnubbed,
        kingsLanding.megElinor,
        kingsLanding.megTommen,
      ],
    },
  ],
  'alla-tyrell': [
    ...COUSINS_BEFORE_THE_WEDDING,
    {
      episode: 28,
      chapter: 172,
      source: 'chapter',
      value: [
        kingsLanding.cousinMargaery,
        kingsLanding.cousinSansaSnubbed,
        kingsLanding.megElinor,
      ],
    },
    // Older stale cards (#2720), Tyrion VIII (204): Joffrey dies at his
    // wedding feast. Episode 32 only orders the entry; the page copies the
    // one before, one card swapped.
    {
      episode: 32,
      chapter: 204,
      source: 'chapter',
      value: [
        kingsLanding.cousinMargaery204,
        kingsLanding.cousinSansaSnubbed,
        kingsLanding.megElinor,
      ],
    },
  ],
  'elinor-tyrell': [
    {
      episode: 22,
      chapter: 150,
      source: 'chapter',
      value: [kingsLanding.cousinMargaery, kingsLanding.cousinSansaMet],
    },
    {
      episode: 24,
      chapter: 160,
      source: 'chapter',
      value: [
        kingsLanding.cousinMargaery,
        kingsLanding.cousinSansaMet,
        kingsLanding.eliMegga,
        kingsLanding.eliAlla,
      ],
    },
    {
      episode: 28,
      chapter: 172,
      source: 'chapter',
      value: [
        kingsLanding.cousinMargaery,
        kingsLanding.cousinSansaSnubbed,
        kingsLanding.eliMegga,
        kingsLanding.eliAlla,
      ],
    },
    // Older stale cards (#2720), Tyrion VIII (204): Joffrey dies at his
    // wedding feast. Episode 32 only orders the entry; the page copies the
    // one before, one card swapped.
    {
      episode: 32,
      chapter: 204,
      source: 'chapter',
      value: [
        kingsLanding.cousinMargaery204,
        kingsLanding.cousinSansaSnubbed,
        kingsLanding.eliMegga,
        kingsLanding.eliAlla,
      ],
    },
  ],
  // Tyrion V (182). The show meets him in season 4, a later stage's cards;
  // episode 31, his show gate, only orders the entry.
  'oberyn-martell': [
    {
      episode: 31,
      chapter: 182,
      source: 'chapter',
      value: [
        kingsLanding.obeTyrion,
        kingsLanding.obeTywin,
        kingsLanding.obeGregor,
        kingsLanding.obeEllaria,
      ],
    },
    // Stage 4 (#1764). The show, from his gate: "Two Swords" (31) to
    // "Mockingbird" (37). Ellaria opens at 32, so she joins there.
    {
      episode: 31,
      chapter: 182,
      source: 'episode',
      value: [dorne4.obeTyrion31, dorne4.obeTywin31, dorne4.obeGregor31],
    },
    {
      episode: 32,
      chapter: 204,
      source: 'episode',
      value: [
        dorne4.obeEllariaShow,
        dorne4.obeTywin32,
        dorne4.obeCersei32,
        dorne4.obeJoffrey32,
        dorne4.obeGregor31,
      ],
    },
    {
      episode: 33,
      chapter: 210,
      source: 'episode',
      value: [
        dorne4.obeTywin33,
        dorne4.obeTyrion33,
        dorne4.obeGregor33,
        dorne4.obeEllariaShow,
        dorne4.obeCersei32,
      ],
    },
    {
      episode: 35,
      chapter: 210,
      source: 'episode',
      value: [
        dorne4.obeCersei35,
        dorne4.obeMyrcella35,
        dorne4.obeTywin33,
        dorne4.obeGregor33,
        dorne4.obeEllariaShow,
      ],
    },
    {
      episode: 36,
      chapter: 210,
      source: 'episode',
      value: [
        dorne4.obeTyrion36,
        dorne4.obeTywin36,
        dorne4.obeMace36,
        dorne4.obeVarys36,
        dorne4.obeEllariaShow,
      ],
    },
    {
      episode: 37,
      chapter: 214,
      source: 'episode',
      value: [
        dorne4.obeTyrion37,
        dorne4.obeCersei37,
        dorne4.obeGregor37,
        dorne4.obeTywin36,
        dorne4.obeEllariaShow,
      ],
    },
    // The books: Tyrion IX (210), where he sits as a judge and visits
    // Tyrion's cell.
    {
      episode: 36,
      chapter: 210,
      source: 'chapter',
      value: [
        dorne4.obeTyrion210,
        dorne4.obeGregor210,
        dorne4.obeTywin210,
        dorne4.obeCersei210,
        kingsLanding.obeEllaria,
      ],
    },
    // Both media: his death in the trial by combat, "The Mountain and the
    // Viper" (38) and Tyrion X (214). His page holds there.
    {
      episode: 38,
      chapter: 214,
      value: [
        dorne4.obeGregorKiller,
        dorne4.obeTyrionFought,
        dorne4.obeEllariaWatched,
        dorne4.obeTywinBlamed,
        dorne4.obeCerseiChampion,
      ],
    },
    // Season 8 (#2692), "The Bells" (72): Cersei dies.
    {
      episode: 72,
      chapter: 344,
      source: 'episode',
      value: [
        dorne4.obeGregorKiller,
        dorne4.obeTyrionFought,
        dorne4.obeEllariaWatched,
        dorne4.obeTywinBlamed,
        dorne4.obeCersei72,
      ],
    },
  ],
  // Tyrion V (182); episode 32, her show gate, only orders the entry.
  'ellaria-sand': [
    {
      episode: 32,
      chapter: 182,
      source: 'chapter',
      value: [kingsLanding.ellOberyn, kingsLanding.ellTyrion],
    },
    // Stage 4 (#1764). The show: "The Lion and the Rose" (32), her gate,
    // which also tells the brothel of "Two Swords" (31), and "Breaker of
    // Chains" (33).
    {
      episode: 32,
      chapter: 204,
      source: 'episode',
      value: [
        dorne4.ellOberynShow,
        dorne4.ellCersei32,
        dorne4.ellTywin32,
        dorne4.ellJoffrey32,
      ],
    },
    {
      episode: 33,
      chapter: 204,
      source: 'episode',
      value: [
        dorne4.ellOberynShow,
        dorne4.ellTywin33,
        dorne4.ellCersei32,
        dorne4.ellJoffreyDead,
      ],
    },
    // The books: Tyrion VI (197), Olenna's insult in the yard.
    {
      episode: 32,
      chapter: 197,
      source: 'chapter',
      value: [kingsLanding.ellOberyn, kingsLanding.ellTyrion, dorne4.ellOlenna],
    },
    // Both media: Oberyn's death, "The Mountain and the Viper" (38) and
    // Tyrion X (214).
    {
      episode: 38,
      chapter: 214,
      value: [dorne4.ellOberynKilled, dorne4.ellGregor, dorne4.ellTyrion],
    },
    // Stage 5 (#1859), the show only: "The House of Black and White" (42)
    // to "Mother's Mercy" (50). A Feast for Crows only mentions her.
    {
      episode: 42,
      chapter: 228,
      source: 'episode',
      value: [
        dorne5.ellMyrcella42,
        dorne4.ellOberynKilled,
        dorne4.ellGregor,
        dorne4.ellTyrion,
      ],
    },
    {
      episode: 44,
      chapter: 239,
      source: 'episode',
      value: [
        dorne5.ellObara44,
        dorne5.ellDoran44,
        dorne5.ellMyrcella44,
        dorne5.ellJaime44,
        dorne4.ellOberynKilled,
      ],
    },
    {
      episode: 46,
      chapter: 247,
      source: 'episode',
      value: [
        dorne5.ellMyrcella46,
        dorne5.ellObara46,
        dorne5.ellAreo46,
        dorne5.ellJaime46,
        dorne5.ellDoran44,
      ],
    },
    {
      episode: 49,
      chapter: 310,
      source: 'episode',
      value: [
        dorne5.ellDoran49,
        dorne5.ellJaime49,
        dorne5.ellMyrcella49,
        dorne5.ellObara49,
        dorne4.ellOberynKilled,
      ],
    },
    {
      episode: 50,
      chapter: 344,
      source: 'episode',
      value: [
        dorne5.ellMyrcella50,
        dorne5.ellDoran50,
        dorne5.ellJaime49,
        dorne5.ellObara49,
        dorne4.ellOberynKilled,
      ],
    },
    // Stage 6 (#1971). The show: "The Red Woman" (51), her coup, and "The
    // Winds of Winter" (60). The books: the stage's first chapter (272), as
    // the Mountain is dead, and The Watcher (310).
    {
      episode: 51,
      chapter: 344,
      source: 'episode',
      value: [
        dorne6.ellDoran51,
        dorne6.ellTrystane51,
        dorne6.ellObara51,
        dorne5.ellMyrcella50,
        dorne4.ellOberynKilled,
      ],
    },
    {
      episode: 60,
      chapter: 344,
      source: 'episode',
      value: [
        dorne6.ellOlenna60,
        dorne6.ellVarys60,
        dorne6.ellObara51,
        dorne6.ellDoran51,
        dorne6.ellTrystane51,
      ],
    },
    // Stage 7, King's Landing (#2614), the show: "Stormborn" (62) and "The
    // Queen's Justice" (63), her last scene.
    {
      episode: 62,
      chapter: 344,
      source: 'episode',
      value: [
        kingsLanding7.ellDaenerys62,
        kingsLanding7.ellTyrion62,
        kingsLanding7.ellYara62,
        kingsLanding7.ellEuron62,
        kingsLanding7.ellObara62,
      ],
    },
    {
      episode: 63,
      chapter: 344,
      source: 'episode',
      value: [
        kingsLanding7.ellCersei63,
        kingsLanding7.ellTyene63,
        kingsLanding7.ellEuron63,
        kingsLanding7.ellGregor63,
        kingsLanding7.ellYara63,
      ],
    },
    // Season 8 (#2634), "The Bells" (72): Cersei dies in the Red Keep.
    {
      episode: 72,
      chapter: 344,
      source: 'episode',
      value: [
        kingsLanding7.ellCersei72,
        kingsLanding7.ellTyene63,
        kingsLanding7.ellEuron63,
        kingsLanding7.ellGregor63,
        kingsLanding7.ellYara63,
      ],
    },
    {
      episode: 51,
      chapter: 272,
      source: 'chapter',
      value: [dorne4.ellOberynKilled, dorne6.ellGregor272, dorne4.ellTyrion],
    },
    {
      episode: 51,
      chapter: 310,
      source: 'chapter',
      value: [
        dorne6.ellDoran310,
        dorne6.ellObara310,
        dorne6.ellGregor310,
        dorne4.ellOberynKilled,
        dorne4.ellTyrion,
      ],
    },
  ],
  // Dragonstone (#1657). Books only: Davos IV (180), their gate. Episode 28,
  // their show-side order, only orders the entries.
  'axell-florent': [
    {
      episode: 28,
      chapter: 180,
      source: 'chapter',
      value: [
        dragonstone.axeDavos,
        dragonstone.axeStannis,
        dragonstone.axeAlester,
      ],
    },
  ],
  'alester-florent': [
    {
      episode: 28,
      chapter: 180,
      source: 'chapter',
      value: [
        dragonstone.aleAxell,
        dragonstone.aleDavos,
        dragonstone.aleStannis,
        dragonstone.aleShireen,
        dragonstone.aleMelisandre,
      ],
    },
  ],
  'edric-storm': [
    {
      episode: 28,
      chapter: 180,
      source: 'chapter',
      value: [
        dragonstone.edrShireen,
        dragonstone.edrRobert,
        dragonstone.edrDavos,
        dragonstone.edrStannis,
      ],
    },
  ],
  // Bran's road and Theon (#1658). Show only: "The Bear and the Maiden
  // Fair" (27); Reek I of A Dance with Dragons (284) only orders the entry.
  'myranda': [
    { episode: 27, chapter: 284, source: 'episode', value: [bran.myrTheon27] },
    // Stage 4 (#1769), show only: "The Lion and the Rose" (32) and "The
    // Laws of Gods and Men" (36). Reek I and II (284 and 292) only order
    // them.
    {
      episode: 32,
      chapter: 284,
      source: 'episode',
      value: [dreadfort4.myRamsay32, dreadfort4.myTheon32],
    },
    {
      episode: 36,
      chapter: 292,
      source: 'episode',
      value: [dreadfort4.myRamsay36, dreadfort4.myTheon32],
    },
    // Stage 5 (#1862), show only: "High Sparrow" (43) to "Mother's Mercy"
    // (50), where she dies.
    {
      episode: 43,
      chapter: 292,
      source: 'episode',
      value: [
        winterfell5.myrRamsay43,
        winterfell5.myrSansa43,
        dreadfort4.myTheon32,
      ],
    },
    {
      episode: 45,
      chapter: 304,
      source: 'episode',
      value: [
        winterfell5.myrRamsay45,
        winterfell5.myrSansa45,
        winterfell5.myrTheon45,
      ],
    },
    {
      episode: 46,
      chapter: 309,
      source: 'episode',
      value: [
        winterfell5.myrSansa46,
        winterfell5.myrRamsay45,
        winterfell5.myrTheon45,
      ],
    },
    {
      episode: 50,
      chapter: 323,
      source: 'episode',
      value: [
        winterfell5.myrSansa50,
        winterfell5.myrTheon50,
        winterfell5.myrRamsay45,
      ],
    },
  ],
  // The Wall and beyond (#1656). The show: "Valar Dohaeris" (21) and "Walk
  // of Punishment" (23). The books: Jon I (151) and II (159).
  'mance-rayder': [
    {
      episode: 21,
      chapter: 151,
      source: 'episode',
      value: [wall.manJon21, wall.manYgritte21, wall.manQhorin21],
    },
    {
      episode: 23,
      chapter: 159,
      source: 'episode',
      value: [
        wall.manTormund23,
        wall.manJon23,
        wall.manYgritte21,
        wall.manQhorin21,
      ],
    },
    {
      episode: 21,
      chapter: 151,
      source: 'chapter',
      value: [
        wall.manJonBook,
        wall.manDalla,
        wall.manVal,
        wall.manTormundBook,
        wall.manStyr,
      ],
    },
    {
      episode: 23,
      chapter: 159,
      source: 'chapter',
      value: [
        wall.manJonFist,
        wall.manYgritteBook,
        wall.manStyrFist,
        wall.manDalla,
        wall.manTormundBook,
      ],
    },
    // Stage 4 (#1768). The show: the attack on Castle Black (39) and
    // Stannis's charge (40). The books: the Thenns' attack (199), the parley
    // and Stannis's charge (217), and Dalla's death (219).
    {
      episode: 39,
      chapter: 199,
      source: 'episode',
      value: [
        wall4.maTormund39,
        wall4.maJon39,
        wall4.maYgritte39,
        wall.manQhorin21,
      ],
    },
    {
      episode: 40,
      chapter: 217,
      source: 'episode',
      value: [
        wall4.maJon40,
        wall4.maStannis40,
        wall4.maMag40,
        wall4.maYgritte40,
        wall4.maTormund39,
      ],
    },
    {
      episode: 39,
      chapter: 199,
      source: 'chapter',
      value: [
        wall4.maJon199,
        wall4.maYgritte199,
        wall4.maStyr199,
        wall.manDalla,
        wall.manTormundBook,
      ],
    },
    {
      episode: 40,
      chapter: 217,
      source: 'chapter',
      value: [
        wall4.maJon217,
        wall4.maStannis217,
        wall4.maDalla217,
        wall4.maVal217,
        wall.manTormundBook,
      ],
    },
    {
      episode: 40,
      chapter: 219,
      source: 'chapter',
      value: [
        wall4.maDalla219,
        wall4.maVal219,
        wall4.maGilly219,
        wall4.maJon217,
        wall4.maStannis217,
      ],
    },
    // Stage 5 (#1861). The show: his death (41). The books: Samwell I (231)
    // and the swap in Samwell II (241).
    {
      episode: 41,
      chapter: 282,
      source: 'episode',
      value: [
        wall5.maJon41,
        wall5.maStannis41,
        wall5.maMelisandre41,
        wall4.maTormund39,
        wall4.maYgritte40,
      ],
    },
    {
      episode: 42,
      chapter: 231,
      source: 'chapter',
      value: [
        wall5.maMelisandre231,
        wall4.maDalla219,
        wall4.maVal219,
        wall4.maGilly219,
        wall4.maJon217,
      ],
    },
    {
      episode: 43,
      chapter: 241,
      source: 'chapter',
      value: [
        wall5.maMelisandre231,
        wall5.maGilly241,
        wall4.maDalla219,
        wall4.maVal219,
        wall4.maJon217,
      ],
    },
    // Stage 6, the Wall (#1964): the stage opens (272) with Jon now Lord Commander.
    {
      episode: 51,
      chapter: 272,
      source: 'chapter',
      value: [
        wall6.maJon272,
        wall6.maVal272,
        wall5.maMelisandre231,
        wall5.maGilly241,
        wall4.maDalla219,
      ],
    },
    // Stage 6, the Wall (#1964): the books' Melisandre I (303), which tells
    // that he lives, and Jon XIII (341). See `wall6`.
    {
      episode: 55,
      chapter: 303,
      source: 'chapter',
      value: [
        wall6.maMelisandre303,
        wall6.maLordOfBones303,
        wall6.maJon303,
        wall6.maVal303,
        wall4.maDalla219,
      ],
    },
    {
      episode: 57,
      chapter: 341,
      source: 'chapter',
      value: [
        wall6.maRamsay341,
        wall6.maMelisandre341,
        wall6.maJon341,
        wall6.maLordOfBones303,
        wall6.maVal341,
      ],
    },
  ],
  // The show: "Walk of Punishment" (23), where it names him, "The Climb"
  // (26) and "The Rains of Castamere" (29). The books: Jon I (151) and II
  // (159).
  'tormund': [
    {
      episode: 23,
      chapter: 159,
      source: 'episode',
      value: [wall.torMance, wall.torJon23],
    },
    {
      episode: 26,
      chapter: 174,
      source: 'episode',
      value: [wall.torJon26, wall.torOrell26, wall.torYgritte26, wall.torMance],
    },
    {
      episode: 29,
      chapter: 185,
      source: 'episode',
      value: [wall.torJon29, wall.torYgritte29, wall.torOrell29, wall.torMance],
    },
    {
      episode: 23,
      chapter: 151,
      source: 'chapter',
      value: [wall.torManceBook, wall.torJonBook],
    },
    {
      episode: 23,
      chapter: 159,
      source: 'chapter',
      value: [wall.torJonMarch, wall.torYgritteMarch, wall.torManceBook],
    },
    // Stage 4 (#1768). The show: his band south of the Wall (31), taken at
    // Castle Black (39), a prisoner there (40). The books: Ygritte's death
    // (199), and the parley and Stannis's charge, which he escapes (217).
    {
      episode: 31,
      chapter: 199,
      source: 'episode',
      value: [wall.torJon29, wall4.toYgritte31, wall.torOrell29, wall.torMance],
    },
    {
      episode: 39,
      chapter: 208,
      source: 'episode',
      value: [
        wall4.toJon39,
        wall4.toYgritte39,
        wall4.toAlliser39,
        wall.torOrell29,
        wall4.toMance39,
      ],
    },
    {
      episode: 40,
      chapter: 217,
      source: 'episode',
      value: [
        wall4.toJon40,
        wall4.toYgritte39,
        wall4.toAemon40,
        wall4.toMance40,
        wall4.toAlliser39,
      ],
    },
    {
      episode: 39,
      chapter: 199,
      source: 'chapter',
      value: [wall4.toJon199, wall4.toYgritte199, wall.torManceBook],
    },
    {
      episode: 40,
      chapter: 217,
      source: 'chapter',
      value: [
        wall4.toJon217,
        wall4.toMance217,
        wall4.toStannis217,
        wall4.toYgritte199,
      ],
    },
    // Stage 5 (#1861), the show: Mance's death (41), his release (45),
    // Hardhome (48), the gate (49) and the mutiny (50).
    {
      episode: 41,
      chapter: 282,
      source: 'episode',
      value: [
        wall4.toJon40,
        wall4.toYgritte39,
        wall5.toMance41,
        wall4.toAlliser39,
      ],
    },
    {
      episode: 45,
      chapter: 325,
      source: 'episode',
      value: [
        wall5.toJon45,
        wall5.toMance41,
        wall4.toYgritte39,
        wall4.toAlliser39,
      ],
    },
    {
      episode: 48,
      chapter: 341,
      source: 'episode',
      value: [
        wall5.toJon48,
        wall5.toMance41,
        wall4.toYgritte39,
        wall4.toAlliser39,
      ],
    },
    {
      episode: 49,
      chapter: 321,
      source: 'episode',
      value: [
        wall5.toAlliser49,
        wall5.toJon48,
        wall5.toMance41,
        wall4.toYgritte39,
      ],
    },
    {
      episode: 50,
      chapter: 341,
      source: 'episode',
      value: [
        wall5.toJon50,
        wall5.toAlliser49,
        wall5.toMance41,
        wall4.toYgritte39,
      ],
    },
    // Stage 6, the Wall (#1964): episode 51 opens with Mance typed as the late king.
    {
      episode: 51,
      chapter: 344,
      source: 'episode',
      value: [
        wall5.toJon50,
        wall5.toAlliser49,
        wall6.toMance51,
        wall4.toYgritte39,
      ],
    },
    // Stage 6, the Wall (#1964): the show from "Home" (52) to "The Winds of
    // Winter" (60); the books' Jon XI (325), XII (330) and XIII (341). See
    // `wall6`.
    {
      episode: 52,
      chapter: 344,
      source: 'episode',
      value: [
        wall6.toEdd52,
        wall6.toAlliser52,
        wall6.toJon52,
        wall6.toOlly52,
        wall6.toMance51,
      ],
    },
    {
      episode: 53,
      chapter: 344,
      source: 'episode',
      value: [
        wall6.toJon53,
        wall6.toAlliser53,
        wall6.toOlly53,
        wall6.toEdd52,
        wall6.toMance51,
      ],
    },
    {
      episode: 54,
      chapter: 341,
      source: 'episode',
      value: [
        wall6.toJon54,
        wall6.toAlliser53,
        wall6.toOlly53,
        wall6.toEdd52,
        wall6.toMance51,
      ],
    },
    {
      episode: 57,
      chapter: 344,
      source: 'episode',
      value: [
        wall6.toJon57,
        wall6.toEdd52,
        wall6.toAlliser53,
        wall6.toMance51,
        wall4.toYgritte39,
      ],
    },
    {
      episode: 59,
      chapter: 344,
      source: 'episode',
      value: [
        wall6.toSmalljon59,
        wall6.toDavos59,
        wall6.toJon59,
        wall6.toMance51,
        wall4.toYgritte39,
      ],
    },
    {
      episode: 60,
      chapter: 344,
      source: 'episode',
      value: [
        wall6.toYohn60,
        wall6.toJon60,
        wall6.toDavos59,
        wall6.toSmalljon59,
        wall6.toMance51,
      ],
    },
    // Stage 7, Beyond the Wall (#2616), the show: "Dragonstone" (61),
    // "Eastwatch" (65), "Beyond the Wall" (66), "The Dragon and the Wolf" (67).
    // See `beyond7`.
    {
      episode: 61,
      chapter: 344,
      source: 'episode',
      value: [
        beyond7.toJon61,
        beyond7.toBrienne61,
        wall6.toDavos59,
        wall6.toSmalljon59,
        wall6.toMance51,
      ],
    },
    {
      episode: 65,
      chapter: 344,
      source: 'episode',
      value: [
        beyond7.toJon65,
        beyond7.toJorah65,
        beyond7.toBeric65,
        beyond7.toBrienne61,
        wall6.toMance51,
      ],
    },
    {
      episode: 66,
      chapter: 344,
      source: 'episode',
      value: [
        beyond7.toJon66,
        beyond7.toSandor66,
        beyond7.toGendry66,
        beyond7.toBrienne61,
        beyond7.toBeric65,
      ],
    },
    {
      episode: 67,
      chapter: 344,
      source: 'episode',
      value: [
        beyond7.toBeric67,
        beyond7.toNightKing67,
        beyond7.toSandor66,
        beyond7.toJon66,
        beyond7.toBrienne61,
      ],
    },
    // Season 8 (#2634), "Winterfell" (68): Jon has given up his crown to
    // Daenerys.
    {
      episode: 68,
      chapter: 344,
      source: 'episode',
      value: [
        beyond7.toBeric67,
        beyond7.toNightKing67,
        beyond7.toSandor66,
        beyond7.toJon68,
        beyond7.toBrienne61,
      ],
    },
    // Season 8 (#2634), "The Long Night" (70): Beric dies saving Arya, and the
    // Night King is destroyed.
    {
      episode: 70,
      chapter: 344,
      source: 'episode',
      value: [
        beyond7.toBeric70,
        beyond7.toNightKing70,
        beyond7.toSandor66,
        beyond7.toJon68,
        beyond7.toBrienne61,
      ],
    },
    // Season 8 (#2634), "The Iron Throne" (73): Brienne leads Bran’s
    // Kingsguard. The aftermath (#2658): Tormund and Jon lead the free folk
    // beyond the Wall.
    {
      episode: 73,
      chapter: 344,
      source: 'episode',
      value: [
        aftermath8.toJon73,
        beyond7.toBeric70,
        beyond7.toNightKing70,
        beyond7.toSandor66,
        beyond7.toBrienne73,
      ],
    },
    // Stage 6, the Wall (#1964): the stage opens (272) with the earlier cards
    // made true for the whole stretch before the next snapshot.
    {
      episode: 51,
      chapter: 272,
      source: 'chapter',
      value: [
        wall6.toJon272,
        wall6.toMance272,
        wall6.toStannis272,
        wall4.toYgritte199,
      ],
    },
    // Jon III (282): Mance burns in a cage, as the reader believes.
    {
      episode: 52,
      chapter: 282,
      source: 'chapter',
      value: [
        wall6.toJon272,
        wall6.toMance282,
        wall6.toStannis272,
        wall4.toYgritte199,
      ],
    },
    // Melisandre I (303): the man in the cage was not Mance.
    {
      episode: 55,
      chapter: 303,
      source: 'chapter',
      value: [
        wall6.toJon272,
        wall6.toMance272B303,
        wall6.toStannis272,
        wall4.toYgritte199,
      ],
    },
    {
      episode: 58,
      chapter: 325,
      source: 'chapter',
      value: [
        wall6.toJon325,
        wall6.toVal325,
        wall6.toMance325,
        wall6.toStannis325,
        wall4.toYgritte199,
      ],
    },
    {
      episode: 58,
      chapter: 330,
      source: 'chapter',
      value: [
        wall6.toJon330,
        wall6.toVal325,
        wall6.toMance325,
        wall6.toStannis325,
        wall4.toYgritte199,
      ],
    },
    {
      episode: 57,
      chapter: 341,
      source: 'chapter',
      value: [
        wall6.toJon341,
        wall6.toGerrick341,
        wall6.toVal325,
        wall6.toMance341,
        wall6.toStannis341,
      ],
    },
  ],
  // The show: "Dark Wings, Dark Words" (22) to "The Rains of Castamere"
  // (29), where Jon kills him. The books open him dead in Jon I (151): the
  // watcher Jon killed in the Skirling Pass.
  'orell': [
    {
      episode: 22,
      chapter: 151,
      source: 'episode',
      value: [wall.orMance, wall.orJon22],
    },
    {
      episode: 25,
      chapter: 170,
      source: 'episode',
      value: [wall.orJon25, wall.orTormund, wall.orMance],
    },
    {
      episode: 27,
      chapter: 174,
      source: 'episode',
      value: [wall.orJon27, wall.orYgritte27, wall.orTormund, wall.orMance],
    },
    {
      episode: 29,
      chapter: 185,
      source: 'episode',
      value: [wall.orJon29, wall.orTormund29, wall.orYgritte29, wall.orMance29],
    },
    // Older stale cards (#2716), the show’s, "The Wars to Come" (41): Mance dies.
    {
      episode: 41,
      chapter: 344,
      source: 'episode',
      value: [wall.orJon29, wall.orTormund29, wall.orYgritte29, wall.orMance41],
    },
    {
      episode: 22,
      chapter: 151,
      source: 'chapter',
      value: [wall.orJonBook, wall.orYgritteBook],
    },
  ],
  // Books only: Jon I (151), II (159), IV (174), where Jarl falls, and V
  // (185). The episodes only order the entries.
  'styr': [
    {
      episode: 21,
      chapter: 151,
      source: 'chapter',
      value: [wall.styMance, wall.styJon],
    },
    {
      episode: 23,
      chapter: 159,
      source: 'chapter',
      value: [
        wall.styManceFist,
        wall.styJonFist,
        wall.styJarl,
        wall.styYgritte,
      ],
    },
    {
      episode: 26,
      chapter: 174,
      source: 'chapter',
      value: [
        wall.styJonClimb,
        wall.styJarlDead,
        wall.styYgritte,
        wall.styManceFist,
      ],
    },
    {
      episode: 29,
      chapter: 185,
      source: 'chapter',
      value: [
        wall.styJonFled,
        wall.styYgritteOld,
        wall.styJarlDead,
        wall.styManceFist,
      ],
    },
    // Stage 4 (#1768), books only: his death on the stair at Castle Black,
    // Jon VII (199). Episode 39 only orders it.
    {
      episode: 39,
      chapter: 199,
      source: 'chapter',
      value: [
        wall4.stJon199,
        wall4.stNoye199,
        wall4.stYgritte199,
        wall.styJarlDead,
        wall.styManceFist,
      ],
    },
    // Older stale cards (#2719), Jon III (282): Mance burns, as the books tell
    // it there. Episode 52 only orders the entry.
    {
      episode: 52,
      chapter: 282,
      source: 'chapter',
      value: [
        wall4.stJon199,
        wall4.stNoye199,
        wall4.stYgritte199,
        wall.styJarlDead,
        wall.styManceFistB282,
      ],
    },
    // Older stale cards (#2719), Melisandre I (303): Mance is alive, no longer
    // king. Episode 55 only orders the entry.
    {
      episode: 55,
      chapter: 303,
      source: 'chapter',
      value: [
        wall4.stJon199,
        wall4.stNoye199,
        wall4.stYgritte199,
        wall.styJarlDead,
        wall.styManceFistB282B303,
      ],
    },
  ],
  // Books only: Jon I (151).
  'dalla': [
    {
      episode: 21,
      chapter: 151,
      source: 'chapter',
      value: [wall.dalMance, wall.dalVal],
    },
    // Stage 4 (#1768), books only: the birth in Mance's tent (Jon X, 217)
    // and her death, which Samwell IV (219) tells.
    {
      episode: 40,
      chapter: 217,
      source: 'chapter',
      value: [wall4.dlMance217, wall4.dlVal217, wall4.dlJon217],
    },
    {
      episode: 40,
      chapter: 219,
      source: 'chapter',
      value: [wall4.dlMance219, wall4.dlVal219, wall4.dlGilly219],
    },
    // Older stale cards (#2719), Jon III (282): Mance burns, as the books tell
    // it there. Episode 52 only orders the entry.
    {
      episode: 52,
      chapter: 282,
      source: 'chapter',
      value: [wall4.dlMance219B282, wall4.dlVal219, wall4.dlGilly219],
    },
  ],
  // Books only: Jon I (151), and Jarl in the past tense from his fall in Jon
  // IV (174).
  'val': [
    {
      episode: 21,
      chapter: 151,
      source: 'chapter',
      value: [wall.valDalla, wall.valJarl, wall.valMance],
    },
    {
      episode: 26,
      chapter: 174,
      source: 'chapter',
      value: [wall.valDalla, wall.valJarlDead, wall.valMance],
    },
    // Stage 4 (#1768), books only: the birth in Mance's tent (Jon X, 217)
    // and Dalla's death (Samwell IV, 219).
    {
      episode: 40,
      chapter: 217,
      source: 'chapter',
      value: [
        wall4.vaDalla217,
        wall4.vaMance217,
        wall4.vaJon217,
        wall.valJarlDead,
      ],
    },
    {
      episode: 40,
      chapter: 219,
      source: 'chapter',
      value: [
        wall4.vaDalla219,
        wall4.vaMance219,
        wall4.vaJon219,
        wall4.vaGilly219,
        wall.valJarlDead,
      ],
    },
    // Stage 6, the Wall (#1964): the stage opens (272) with the earlier cards
    // made true for the whole stretch before the next snapshot.
    {
      episode: 51,
      chapter: 272,
      source: 'chapter',
      value: [
        wall4.vaDalla219,
        wall6.vaMance272,
        wall6.vaJon272,
        wall4.vaGilly219,
        wall.valJarlDead,
      ],
    },
    // Jon III (282): Mance burns, as the reader believes until Melisandre I.
    {
      episode: 52,
      chapter: 282,
      source: 'chapter',
      value: [
        wall4.vaDalla219,
        wall6.vaMance282,
        wall6.vaJon272,
        wall4.vaGilly219,
        wall.valJarlDead,
      ],
    },
    // Melisandre I (303): Mance lives.
    {
      episode: 55,
      chapter: 303,
      source: 'chapter',
      value: [
        wall4.vaDalla219,
        wall6.vaMance303,
        wall6.vaJon272,
        wall4.vaGilly219,
        wall.valJarlDead,
      ],
    },
    // Stage 6, the Wall (#1964): the books' Jon VIII (311), where Jon sends
    // her to find Tormund, and Jon XI (325). See `wall6`.
    {
      episode: 56,
      chapter: 311,
      source: 'chapter',
      value: [
        wall6.vaJon311,
        wall6.vaGilly311,
        wall6.vaTormund311,
        wall6.vaMance311,
        wall4.vaDalla219,
      ],
    },
    {
      episode: 58,
      chapter: 325,
      source: 'chapter',
      value: [
        wall6.vaJon325,
        wall6.vaSelyse325,
        wall6.vaShireen325,
        wall6.vaTormund325,
        wall6.vaMance311,
      ],
    },
  ],
  // Books only: Jon I (151), II (159) and IV (174), where he falls.
  'jarl': [
    {
      episode: 21,
      chapter: 151,
      source: 'chapter',
      value: [wall.jarVal, wall.jarMance],
    },
    {
      episode: 23,
      chapter: 159,
      source: 'chapter',
      value: [wall.jarStyr, wall.jarJon, wall.jarVal, wall.jarMance],
    },
    {
      episode: 26,
      chapter: 174,
      source: 'chapter',
      value: [
        wall.jarStyrDead,
        wall.jarJonDead,
        wall.jarValDead,
        wall.jarManceDead,
      ],
    },
    // Older stale cards (#2719), Jon III (282): Mance burns, as the books tell
    // it there. Episode 52 only orders the entry.
    {
      episode: 52,
      chapter: 282,
      source: 'chapter',
      value: [
        wall.jarStyrDead,
        wall.jarJonDead,
        wall.jarValDead,
        wall.jarManceDeadB282,
      ],
    },
    // Older stale cards (#2719), Melisandre I (303): Mance is alive, no longer
    // king. Episode 55 only orders the entry.
    {
      episode: 55,
      chapter: 303,
      source: 'chapter',
      value: [
        wall.jarStyrDead,
        wall.jarJonDead,
        wall.jarValDead,
        wall.jarManceDeadB282B303,
      ],
    },
  ],
  // Books only: the prologue (144), and Samwell I (162), where he dies.
  'small-paul': [
    {
      episode: 21,
      chapter: 144,
      source: 'chapter',
      value: [wall.spaChett, wall.spaJeor],
    },
    {
      episode: 21,
      chapter: 162,
      source: 'chapter',
      value: [wall.spaSam, wall.spaGrenn, wall.spaChettDead, wall.spaJeorDead],
    },
    // Older stale cards (#2719), Samwell II (177): Jeor dies at Craster’s Keep,
    // and Jon is no longer his steward. Episode 24 only orders the entry.
    {
      episode: 24,
      chapter: 177,
      source: 'chapter',
      value: [
        wall.spaSam,
        wall.spaGrenn,
        wall.spaChettDead,
        wall.spaJeorDeadB177,
      ],
    },
  ],
  // Books only: the prologue (144) and the mutiny in Samwell II (177).
  'dirk': [
    {
      episode: 21,
      chapter: 144,
      source: 'chapter',
      value: [wall.plotChett, wall.plotJeor],
    },
    {
      episode: 24,
      chapter: 177,
      source: 'chapter',
      value: [wall.dirCraster, wall.dirJeor, wall.dirOllo, wall.dirKarl],
    },
  ],
  'ollo-lophand': [
    {
      episode: 21,
      chapter: 144,
      source: 'chapter',
      value: [wall.plotChett, wall.plotJeor],
    },
    {
      episode: 24,
      chapter: 177,
      source: 'chapter',
      value: [wall.olJeor, wall.olCraster, wall.olDirk, wall.olKarl],
    },
  ],
  'clubfoot-karl': [
    { episode: 21, chapter: 144, source: 'chapter', value: [wall.plotChett] },
    {
      episode: 24,
      chapter: 177,
      source: 'chapter',
      value: [wall.kaCraster, wall.kaJeor, wall.kaDirk, wall.kaOllo],
    },
  ],
  // Jaime, Brienne and Harrenhal (#1655). The show: "Valar Dohaeris" (21),
  // "Kissed by Fire" (25) and "The Bear and the Maiden Fair" (27). The
  // books: Jaime IV (175), his gate, and VI (188).
  'qyburn': [
    {
      episode: 21,
      chapter: 175,
      source: 'episode',
      value: [harrenhal.qybRobb21, harrenhal.qybTalisa21],
    },
    {
      episode: 25,
      chapter: 175,
      source: 'episode',
      value: [harrenhal.qybJaime25, harrenhal.qybRoose25],
    },
    {
      episode: 27,
      chapter: 188,
      source: 'episode',
      value: [
        harrenhal.qybJaime27,
        harrenhal.qybBrienne27,
        harrenhal.qybRoose25,
      ],
    },
    {
      episode: 25,
      chapter: 175,
      source: 'chapter',
      value: [
        harrenhal.qybJaime175,
        harrenhal.qybRoose175,
        harrenhal.qybBrienne175,
      ],
    },
    {
      episode: 27,
      chapter: 188,
      source: 'chapter',
      value: [
        harrenhal.qybJaime188,
        harrenhal.qybWalton188,
        harrenhal.qybBrienne188,
        harrenhal.qybRoose175,
      ],
    },
    // Stage 4 (#1767). The show: "Two Swords" (31) and "The Children"
    // (40). The books: Jaime VII (206), the road's end.
    {
      episode: 31,
      chapter: 206,
      source: 'episode',
      value: [road4.qybJaime31, road4.qybCersei31],
    },
    {
      episode: 40,
      chapter: 221,
      source: 'episode',
      value: [
        road4.qybGregor40,
        road4.qybPycelle40,
        road4.qybCersei40,
        road4.qybJaime31,
      ],
    },
    {
      episode: 31,
      chapter: 206,
      source: 'chapter',
      value: [
        road4.qybJaime206,
        road4.qybBrienne206,
        road4.qybWalton206,
        road4.qybRoose206,
      ],
    },
    // Stage 5 (#1858). The show: the council (42), the cell (48) and the
    // walk (50).
    {
      episode: 42,
      chapter: 243,
      source: 'episode',
      value: [
        kingsLanding5.qybCersei42,
        kingsLanding5.qybPycelle42,
        road4.qybGregor40,
      ],
    },
    {
      episode: 47,
      chapter: 269,
      source: 'episode',
      value: [
        kingsLanding5.qybCersei47,
        kingsLanding5.qybPycelle42,
        road4.qybGregor40,
      ],
    },
    {
      episode: 48,
      chapter: 326,
      source: 'episode',
      value: [
        kingsLanding5.qybCersei48,
        kingsLanding5.qybKevan48,
        kingsLanding5.qybTommen48,
        kingsLanding5.qybPycelle42,
        road4.qybGregor40,
      ],
    },
    {
      episode: 50,
      chapter: 337,
      source: 'episode',
      value: [
        kingsLanding5.qybCersei50,
        kingsLanding5.qybKevan48,
        kingsLanding5.qybTommen48,
        kingsLanding5.qybPycelle42,
        road4.qybGregor40,
      ],
    },
    // The books: Cersei I (229) to Cersei X (269).
    {
      episode: 41,
      chapter: 229,
      source: 'chapter',
      value: [
        kingsLanding5.qybCersei229,
        road4.qybJaime206,
        road4.qybBrienne206,
        road4.qybWalton206,
        road4.qybRoose206,
      ],
    },
    {
      episode: 41,
      chapter: 233,
      source: 'chapter',
      value: [
        kingsLanding5.qybCersei233,
        kingsLanding5.qybGregor233,
        road4.qybJaime206,
        road4.qybBrienne206,
        road4.qybRoose206,
      ],
    },
    {
      episode: 42,
      chapter: 243,
      source: 'chapter',
      value: [
        kingsLanding5.qybCersei243,
        kingsLanding5.qybPycelle243,
        kingsLanding5.qybGregor243,
        road4.qybJaime206,
        road4.qybRoose206,
      ],
    },
    {
      episode: 44,
      chapter: 258,
      source: 'chapter',
      value: [
        kingsLanding5.qybFalyse258,
        kingsLanding5.qybCersei258,
        kingsLanding5.qybPycelle243,
        kingsLanding5.qybGregor243,
        road4.qybJaime206,
      ],
    },
    {
      episode: 46,
      chapter: 265,
      source: 'chapter',
      value: [
        kingsLanding5.qybBlueBard265,
        kingsLanding5.qybCersei258,
        kingsLanding5.qybFalyse258,
        kingsLanding5.qybPycelle243,
        kingsLanding5.qybGregor243,
      ],
    },
    {
      episode: 47,
      chapter: 269,
      source: 'chapter',
      value: [
        kingsLanding5.qybCersei269,
        kingsLanding5.qybBlueBard269,
        kingsLanding5.qybPycelle269,
        kingsLanding5.qybFalyse258,
        kingsLanding5.qybGregor243,
      ],
    },
    // Present states (#2726), Cersei I (326): Kevan governs as Lord
    // Regent. Older stale cards (#2720): Cersei is no longer regent. Episode
    // 48 only orders it.
    {
      episode: 48,
      chapter: 326,
      source: 'chapter',
      value: [
        kingsLanding5.qybCersei326,
        kingsLanding5.qybBlueBard269,
        kingsLanding5.qybPycelle326,
        kingsLanding5.qybFalyse258,
        kingsLanding5.qybGregor243,
      ],
    },
    // Stage 6 (#1963), the show: "Oathbreaker" (53), "No One" (58) and
    // "The Winds of Winter" (60); the books: Cersei II (337).
    {
      episode: 53,
      chapter: 344,
      source: 'episode',
      value: [
        kingsLanding6.qybCersei53,
        kingsLanding6.qybGregor53,
        kingsLanding5.qybPycelle42,
      ],
    },
    {
      episode: 58,
      chapter: 344,
      source: 'episode',
      value: [
        kingsLanding6.qybCersei58,
        kingsLanding6.qybGregor53,
        kingsLanding5.qybPycelle42,
      ],
    },
    {
      episode: 60,
      chapter: 344,
      source: 'episode',
      value: [
        kingsLanding6.qybCersei60,
        kingsLanding6.qybPycelle60,
        kingsLanding6.qybTommen60,
        kingsLanding6.qybLancel60,
        kingsLanding6.qybGregor53,
      ],
    },
    // Stage 7, King's Landing (#2614), the show: "Stormborn" (62), "The
    // Queen's Justice" (63) and "The Dragon and the Wolf" (67).
    {
      episode: 62,
      chapter: 344,
      source: 'episode',
      value: [
        kingsLanding7.qybCersei62,
        kingsLanding7.qybDaenerys62,
        kingsLanding7.qybGregor62,
      ],
    },
    {
      episode: 63,
      chapter: 344,
      source: 'episode',
      value: [
        kingsLanding7.qybEllaria63,
        kingsLanding7.qybCersei62,
        kingsLanding7.qybDaenerys62,
        kingsLanding7.qybGregor62,
      ],
    },
    {
      episode: 67,
      chapter: 344,
      source: 'episode',
      value: [
        kingsLanding7.qybCersei67,
        kingsLanding7.qybJon67,
        kingsLanding7.qybEllaria63,
        kingsLanding7.qybDaenerys62,
        kingsLanding7.qybGregor62,
      ],
    },
    // Season 8, King's Landing (#2650), "Winterfell" (68): he brings Bronn
    // Cersei's commission. Ellaria leaves his page for the five-card cap.
    {
      episode: 68,
      chapter: 344,
      source: 'episode',
      value: [
        kingsLanding7.qybCersei67,
        kingsLanding7.qybJon67,
        kingsLanding8.qybBronn68,
        kingsLanding7.qybDaenerys62,
        kingsLanding7.qybGregor62,
      ],
    },
    // "The Last of the Starks" (71): he meets Tyrion at the gates. Bronn
    // leaves his page for the five-card cap.
    {
      episode: 71,
      chapter: 344,
      source: 'episode',
      value: [
        kingsLanding7.qybCersei67,
        kingsLanding7.qybJon67,
        kingsLanding8.qybTyrion71,
        kingsLanding7.qybDaenerys62,
        kingsLanding7.qybGregor62,
      ],
    },
    // Season 8 (#2634), "The Bells" (72): Gregor kills Qyburn; his death
    // snapshot keeps his cards, reworded to stay true through 73.
    // #2650 adds Tyrion at the gates and the Mountain turning on him.
    {
      episode: 72,
      chapter: 344,
      source: 'episode',
      value: [
        kingsLanding8.qybCersei72,
        kingsLanding7.qybJon72,
        kingsLanding8.qybTyrion71,
        kingsLanding7.qybDaenerys72,
        kingsLanding8.qybGregor72,
      ],
    },
    {
      episode: 50,
      chapter: 337,
      source: 'chapter',
      value: [
        kingsLanding6.qybCersei337,
        kingsLanding6.qybRobertStrong337,
        kingsLanding6.qybKevan337,
        kingsLanding5.qybPycelle326,
        kingsLanding5.qybGregor243,
      ],
    },
    // Older stale cards (#2720), the Epilogue (344): Varys kills Pycelle and
    // Kevan. Episode 60 only orders the entry; the page copies the one before,
    // two cards swapped.
    {
      episode: 60,
      chapter: 344,
      source: 'chapter',
      value: [
        kingsLanding6.qybCersei337,
        kingsLanding6.qybRobertStrong337,
        kingsLanding6.qybKevan344,
        kingsLanding5.qybPycelle344,
        kingsLanding5.qybGregor243,
      ],
    },
  ],
  // Books only: Jaime V (181), his gate, and VI (188). Episode 27 only
  // orders the entries.
  'steelshanks-walton': [
    {
      episode: 27,
      chapter: 181,
      source: 'chapter',
      value: [harrenhal.walRoose181],
    },
    {
      episode: 27,
      chapter: 188,
      source: 'chapter',
      value: [
        harrenhal.walJaime188,
        harrenhal.walRoose188,
        harrenhal.walQyburn188,
        harrenhal.walBrienne188,
      ],
    },
    // Stage 4 (#1767), books only: Jaime VII (206) and IX (216). Episodes
    // 31 and 34 only order the entries.
    {
      episode: 31,
      chapter: 206,
      source: 'chapter',
      value: [
        road4.walJaime206,
        road4.walBrienne206,
        road4.walQyburn206,
        harrenhal.walRoose188,
      ],
    },
    {
      episode: 34,
      chapter: 216,
      source: 'chapter',
      value: [road4.walRoose216, road4.walJaime206, road4.walQyburn206],
    },
  ],
  // Arya, the Brotherhood Without Banners and the Hound (#1654), all
  // books only. Anguy: Arya II (chapter 157).
  'anguy': [
    {
      episode: 22,
      chapter: 157,
      source: 'chapter',
      value: [
        brotherhood.angArya157,
        brotherhood.angTom157,
        brotherhood.angLem157,
      ],
    },
  ],
  // Arya II and VIII (chapters 157 and 187).
  'tom-of-sevenstreams': [
    {
      episode: 22,
      chapter: 157,
      source: 'chapter',
      value: [
        brotherhood.tomArya157,
        brotherhood.tomHotPie157,
        brotherhood.tomLem157,
        brotherhood.tomAnguy157,
      ],
    },
    {
      episode: 27,
      chapter: 187,
      source: 'chapter',
      value: [
        brotherhood.tomGhost187,
        brotherhood.tomArya157,
        brotherhood.tomLem157,
        brotherhood.tomAnguy157,
      ],
    },
    // Stage 5, the books (#1865): Jaime VII (270).
    {
      episode: 58,
      chapter: 270,
      source: 'chapter',
      value: [
        riverlands5.tomJaime270,
        brotherhood.tomGhost187,
        brotherhood.tomArya157,
        riverlands5.tomLem270,
        riverlands5.tomAnguy270,
      ],
    },
  ],
  // Arya II (chapter 157).
  'lem': [
    {
      episode: 22,
      chapter: 157,
      source: 'chapter',
      value: [
        brotherhood.lemArya157,
        brotherhood.lemTom157,
        brotherhood.lemAnguy157,
      ],
    },
    // Stage 5, the books (#1865): Brienne VIII (268).
    {
      episode: 58,
      chapter: 268,
      source: 'chapter',
      value: [
        riverlands5.lemBrienne268,
        riverlands5.lemCatelyn268,
        riverlands5.lemThoros268,
        brotherhood.lemTom157,
        brotherhood.lemAnguy157,
      ],
    },
  ],
  // Arya III (chapter 161).
  'jack-be-lucky': [
    {
      episode: 22,
      chapter: 161,
      source: 'chapter',
      value: [
        brotherhood.jacArya161,
        brotherhood.jacHarwin161,
        brotherhood.jacTom161,
      ],
    },
  ],
  // Arya IV (chapter 166).
  'greenbeard': [
    {
      episode: 22,
      chapter: 166,
      source: 'chapter',
      value: [
        brotherhood.grnTom166,
        brotherhood.grnLem166,
        brotherhood.grnArya166,
      ],
    },
  ],
  // Arya V (chapter 173).
  'mad-huntsman': [
    {
      episode: 24,
      chapter: 173,
      source: 'chapter',
      value: [brotherhood.madSandor173],
    },
  ],
  // Arya VIII (chapter 187).
  'edric-dayne': [
    {
      episode: 27,
      chapter: 187,
      source: 'chapter',
      value: [
        brotherhood.ednBeric187,
        brotherhood.ednArya187,
        brotherhood.ednEddard187,
      ],
    },
    // Stage 5, the books (#1865): Brienne VIII (268) tells Beric's death.
    {
      episode: 58,
      chapter: 268,
      source: 'chapter',
      value: [
        riverlands5.ednBeric268,
        brotherhood.ednArya187,
        brotherhood.ednEddard187,
      ],
    },
  ],
  // Arya VIII (chapter 187), with her dreams of Arya IV (166).
  'ghost-of-high-heart': [
    {
      episode: 27,
      chapter: 187,
      source: 'chapter',
      value: [
        brotherhood.ghoBeric187,
        brotherhood.ghoArya187,
        brotherhood.ghoTom187,
        brotherhood.ghoLem187,
        brotherhood.ghoGreenbeard187,
      ],
    },
    // Stage 5, the books (#1865): Brienne VIII (268) tells Beric's death.
    {
      episode: 58,
      chapter: 268,
      source: 'chapter',
      value: [
        riverlands5.ghoBeric268,
        riverlands6.ghoArya268,
        brotherhood.ghoTom187,
        brotherhood.ghoLem187,
        brotherhood.ghoGreenbeard187,
      ],
    },
  ],
  // The Wall and beyond (#1768). The books: Jon II (chapter 159), his
  // gate, where Tormund names him to Jon, and Jon VIII (208), where Jon
  // finds him dead in the tunnel beside Donal Noye. The show: "The
  // Children" (40), his gate, where Mance names him the night after his
  // death in the tunnel ("The Watchers on the Wall", 39).
  'mag-the-mighty': [
    {
      episode: 40,
      chapter: 159,
      source: 'chapter',
      value: [wall4.mgMance159, wall4.mgTormund159, wall4.mgJon159],
    },
    {
      episode: 40,
      chapter: 208,
      source: 'chapter',
      value: [
        wall4.mgNoye208,
        wall4.mgJon208,
        wall4.mgMance159,
        wall4.mgTormund159,
      ],
    },
    // Older stale cards (#2719), Jon III (282): Mance burns, as the books tell
    // it there. Episode 52 only orders the entry.
    {
      episode: 52,
      chapter: 282,
      source: 'chapter',
      value: [
        wall4.mgNoye208,
        wall4.mgJon208,
        wall4.mgMance159B282,
        wall4.mgTormund159,
      ],
    },
    // Older stale cards (#2719), Melisandre I (303): Mance is alive, no longer
    // king. Episode 55 only orders the entry.
    {
      episode: 55,
      chapter: 303,
      source: 'chapter',
      value: [
        wall4.mgNoye208,
        wall4.mgJon208,
        wall4.mgMance159B282B303,
        wall4.mgTormund159,
      ],
    },
    {
      episode: 40,
      chapter: 208,
      source: 'episode',
      value: [wall4.mgMance40, wall4.mgGrenn40, wall4.mgJon40],
    },
    // Older stale cards (#2716), the show’s, "The Wars to Come" (41): Mance dies.
    {
      episode: 41,
      chapter: 344,
      source: 'episode',
      value: [wall4.mgMance41, wall4.mgGrenn40, wall4.mgJon40],
    },
  ],
} satisfies Record<string, Timeline<Relationship[]>>
