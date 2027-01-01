import type { Relationship, Timeline } from '~/data/types'

import { NOT_SHOWN } from './saga'

/**
 * The cards of the fourth story’s leads.
 * A film opens everything it tells once it is finished, so a film’s entry holds
 * the last state the book and the film share, and what only the book tells
 * waits for an entry with no `film`. Facts and pinned revisions:
 * docs/content-provenance/harry-potter-relationships.json.
 */
export const gobletLeadLinks = {
  // viktor-krum
  viktorKrumRonFan: {
    character: 'ron-weasley',
    type: { en: 'Boy who admires him', it: 'Ragazzo che lo ammira' },
    summary: {
      en: 'Before the World Cup final, Ron tells everyone that Krum is a genius.',
      it: 'Prima della finale della Coppa del Mondo, Ron dice a tutti che Krum è un genio.',
    },
  },
  viktorKrumLynch: {
    character: 'aidan-lynch',
    type: { en: 'Seeker he tricks', it: 'Cercatore che inganna' },
    summary: {
      en: 'In the final Krum pretends to dive for the Snitch. Lynch follows him and hits the ground.',
      it: 'Nella finale Krum finge di scendere in picchiata sul Boccino. Lynch lo segue e si schianta a terra.',
    },
  },
  viktorKrumQuigley: {
    character: 'quigley',
    type: {
      en: 'Player who breaks his nose',
      it: 'Giocatore che gli rompe il naso',
    },
    summary: {
      en: 'Quigley sends a Bludger at Krum and breaks his nose. Krum still catches the Snitch.',
      it: 'Quigley gli manda contro un Bolide e gli rompe il naso. Krum prende lo stesso il Boccino.',
    },
  },
  viktorKrumKarkaroff: {
    character: 'igor-karkaroff',
    type: {
      en: 'Headmaster who brings him to Hogwarts',
      it: 'Preside che lo porta a Hogwarts',
    },
    summary: {
      en: 'Karkaroff brings Krum and other Durmstrang students to Hogwarts for the Triwizard Tournament.',
      it: 'Karkaroff porta Krum e altri studenti di Durmstrang a Hogwarts per il Torneo Tremaghi.',
    },
  },
  viktorKrumRonHero: {
    character: 'ron-weasley',
    type: { en: 'Fan at Hogwarts', it: 'Tifoso a Hogwarts' },
    summary: {
      en: 'Ron cannot believe that his hero is still at school, and that he has come to Hogwarts.',
      it: 'Ron non riesce a credere che il suo eroe vada ancora a scuola, e che sia venuto a Hogwarts.',
    },
  },
  viktorKrumGregorovitch: {
    character: 'gregorovitch',
    type: { en: 'Maker of his wand', it: 'Fabbricante della sua bacchetta' },
    summary: {
      en: 'Krum’s wand is checked before the first task. Ollivander sees that Gregorovitch made it.',
      it: 'La bacchetta di Krum viene controllata prima della prima prova. Olivander vede che l’ha fatta Gregorovitch.',
    },
  },
  viktorKrumFireball: {
    character: 'chinese-fireball',
    type: { en: 'Dragon he faces', it: 'Drago che affronta' },
    summary: {
      en: 'In the first task Krum has to take a golden egg from the Chinese Fireball.',
      it: 'Nella prima prova Krum deve prendere un uovo d’oro al Petardo Cinese.',
    },
  },
  viktorKrumHermioneBall: {
    character: 'hermione-granger',
    type: { en: 'Girl he takes to the ball', it: 'Ragazza che porta al ballo' },
    summary: {
      en: 'Krum goes to the Yule Ball with Hermione, and the two of them dance together.',
      it: 'Krum va al Ballo del Ceppo con Hermione, e i due ballano insieme.',
    },
  },
  viktorKrumRonJealous: {
    character: 'ron-weasley',
    type: { en: 'Fan who becomes jealous', it: 'Tifoso che diventa geloso' },
    summary: {
      en: 'Ron has always admired Krum. He changes his mind when he sees him at the ball with Hermione.',
      it: 'Ron ha sempre ammirato Krum. Cambia idea quando lo vede al ballo con Hermione.',
    },
  },
  viktorKrumHermioneRescue: {
    character: 'hermione-granger',
    type: {
      en: 'Girl he brings out of the lake',
      it: 'Ragazza che porta fuori dal lago',
    },
    summary: {
      en: 'In the second task Krum has to rescue Hermione from the bottom of the lake.',
      it: 'Nella seconda prova Krum deve salvare Hermione dal fondo del lago.',
    },
  },
  viktorKrumHermioneLake: {
    character: 'hermione-granger',
    type: {
      en: 'Girl he brings out of the lake',
      it: 'Ragazza che porta fuori dal lago',
    },
    summary: {
      en: 'In the second task Krum has to rescue Hermione from the bottom of the lake. Then he invites her to Bulgaria.',
      it: 'Nella seconda prova Krum deve salvare Hermione dal fondo del lago. Poi la invita in Bulgaria.',
    },
  },
  viktorKrumHarryStone: {
    character: 'harry-potter',
    type: { en: 'Rival who helps him', it: 'Rivale che lo aiuta' },
    summary: {
      en: 'At the bottom of the lake Krum cannot cut the ropes that hold Hermione. Harry hands him a sharp stone.',
      it: 'In fondo al lago Krum non riesce a tagliare le corde che legano Hermione. Harry gli passa una pietra affilata.',
    },
  },
  viktorKrumHarryTalk: {
    character: 'harry-potter',
    type: {
      en: 'Rival he questions about Hermione',
      it: 'Rivale a cui chiede di Hermione',
    },
    summary: {
      en: 'Krum asks Harry if there is something between him and Hermione. Harry tells him that they are only friends.',
      it: 'Krum chiede a Harry se c’è qualcosa tra lui e Hermione. Harry gli dice che sono solo amici.',
    },
  },
  viktorKrumCrouch: {
    character: 'barty-crouch',
    type: {
      en: 'Man he meets near the forest',
      it: 'Uomo che incontra vicino alla foresta',
    },
    summary: {
      en: 'Mr Crouch comes out of the forest, ill and confused. Krum stays with him while Harry goes for help, and is later found Stunned.',
      it: 'Il signor Crouch esce dalla foresta, malato e confuso. Krum resta con lui mentre Harry cerca aiuto, e più tardi viene trovato Schiantato.',
    },
  },
  viktorKrumCedric: {
    character: 'cedric-diggory',
    type: {
      en: 'Rival he attacks in the maze',
      it: 'Rivale che attacca nel labirinto',
    },
    summary: {
      en: 'In the third task Krum uses the Cruciatus Curse on Cedric. Harry Stuns him.',
      it: 'Nella terza prova Krum usa la Maledizione Cruciatus su Cedric. Harry lo Schianta.',
    },
  },
  viktorKrumImpostor: {
    character: 'mr-crouchs-son',
    type: {
      en: 'Death Eater who controls him',
      it: 'Mangiamorte che lo controlla',
    },
    summary: {
      en: 'In the maze Krum attacks Cedric, but it is not his fault. Barty Crouch Junior, disguised as Alastor Moody, has put him under a spell.',
      it: 'Nel labirinto Krum attacca Cedric, ma non è colpa sua. Barty Crouch Jr., travestito da Alastor Moody, lo ha stregato.',
    },
  },
  viktorKrumRonAutograph: {
    character: 'ron-weasley',
    type: {
      en: 'Fan who gets his autograph',
      it: 'Tifoso che riceve il suo autografo',
    },
    summary: {
      en: 'Ron admires Krum, then is jealous of him because of Hermione. On the day Krum leaves, Ron gets his autograph.',
      it: 'Ron ammira Krum, poi ne è geloso per via di Hermione. Il giorno in cui Krum parte, Ron riceve il suo autografo.',
    },
  },
  viktorKrumHarryGoodbye: {
    character: 'harry-potter',
    type: { en: 'Rival he says goodbye to', it: 'Rivale che saluta' },
    summary: {
      en: 'Before he leaves Hogwarts, Krum tells Harry that he is sorry about Cedric’s death.',
      it: 'Prima di lasciare Hogwarts, Krum dice a Harry che gli dispiace per la morte di Cedric.',
    },
  },
  // barty-crouch
  bartyCrouchPercy: {
    character: 'percy-weasley',
    type: { en: 'Assistant who admires him', it: 'Assistente che lo ammira' },
    summary: {
      en: 'Percy works in Mr Crouch’s office, and talks about him with great respect.',
      it: 'Percy lavora nell’ufficio del signor Crouch, e parla di lui con grande rispetto.',
    },
  },
  bartyCrouchPercyName: {
    character: 'percy-weasley',
    type: {
      en: 'Assistant whose name he gets wrong',
      it: 'Assistente di cui sbaglia il nome',
    },
    summary: {
      en: 'Percy admires Mr Crouch very much. Mr Crouch calls him Weatherby, in front of Percy’s family.',
      it: 'Percy ammira moltissimo il signor Crouch. Lui lo chiama Weatherby, davanti alla sua famiglia.',
    },
  },
  bartyCrouchLudo: {
    character: 'ludo-bagman',
    type: { en: 'Colleague he works with', it: 'Collega con cui lavora' },
    summary: {
      en: 'Mr Crouch and Ludo work together on the World Cup. One is strict about the rules, the other pays them little attention.',
      it: 'Il signor Crouch e Ludo lavorano insieme alla Coppa del Mondo. Uno è severo con le regole, l’altro ci bada poco.',
    },
  },
  bartyCrouchBashir: {
    character: 'ali-bashir',
    type: {
      en: 'Merchant who causes him trouble',
      it: 'Mercante che gli crea problemi',
    },
    summary: {
      en: 'Bashir wants to sell flying carpets in Britain. Mr Crouch warns Arthur Weasley about him.',
      it: 'Bashir vuole vendere tappeti volanti in Gran Bretagna. Il signor Crouch avverte Arthur Weasley.',
    },
  },
  bartyCrouchWinkySeat: {
    character: 'winky',
    type: { en: 'His house-elf', it: 'La sua elfa domestica' },
    summary: {
      en: 'Winky keeps a seat for Mr Crouch at the World Cup final, but he never comes.',
      it: 'Winky tiene un posto per il signor Crouch alla finale della Coppa del Mondo, ma lui non arriva mai.',
    },
  },
  bartyCrouchWinkyFired: {
    character: 'winky',
    type: { en: 'House-elf he dismisses', it: 'Elfa domestica che licenzia' },
    summary: {
      en: 'Winky is found with the wand that made the Dark Mark. She begs Mr Crouch to keep her, but he sends her away.',
      it: 'Winky viene trovata con la bacchetta che ha evocato il Marchio Nero. Supplica il signor Crouch di tenerla, ma lui la manda via.',
    },
  },
  bartyCrouchHarryMark: {
    character: 'harry-potter',
    type: { en: 'Boy he accuses', it: 'Ragazzo che accusa' },
    summary: {
      en: 'The Dark Mark appears above the wood. Mr Crouch finds Harry and his friends there, and accuses them of making it.',
      it: 'Il Marchio Nero appare sopra il bosco. Il signor Crouch trova lì Harry e i suoi amici, e li accusa di averlo evocato.',
    },
  },
  bartyCrouchHarryRules: {
    character: 'harry-potter',
    type: { en: 'Boy he makes compete', it: 'Ragazzo che fa gareggiare' },
    summary: {
      en: 'Harry’s name comes out of the Goblet of Fire. Mr Crouch says that by the rules he has to compete.',
      it: 'Il nome di Harry esce dal Calice di Fuoco. Il signor Crouch dice che secondo le regole deve gareggiare.',
    },
  },
  bartyCrouchPercyStandIn: {
    character: 'percy-weasley',
    type: {
      en: 'Assistant who takes his place',
      it: 'Assistente che prende il suo posto',
    },
    summary: {
      en: 'Mr Crouch writes that he is ill and stays at home. Percy goes to the Yule Ball in his place.',
      it: 'Il signor Crouch scrive di essere malato e resta a casa. Al Ballo del Ceppo ci va Percy al posto suo.',
    },
  },
  bartyCrouchSirius: {
    character: 'sirius-black',
    type: {
      en: 'Man he sent to prison with no trial',
      it: 'Uomo che mandò in prigione senza processo',
    },
    summary: {
      en: 'Years ago Mr Crouch sent Sirius to Azkaban without a trial. Sirius tells Harry about it.',
      it: 'Anni fa il signor Crouch mandò Sirius ad Azkaban senza processo. Sirius lo racconta a Harry.',
    },
  },
  bartyCrouchSonAzkaban: {
    character: 'mr-crouchs-son',
    type: { en: 'Son he sent to Azkaban', it: 'Figlio che mandò ad Azkaban' },
    summary: {
      en: 'Mr Crouch’s son was caught with a group of Death Eaters. His father sent him to Azkaban.',
      it: 'Il figlio del signor Crouch fu catturato con un gruppo di Mangiamorte. Il padre lo mandò ad Azkaban.',
    },
  },
  bartyCrouchWife: {
    character: 'mrs-crouch',
    type: { en: 'Wife', it: 'Moglie' },
    summary: {
      en: 'Mrs Crouch fell ill after their son went to prison. The two of them were allowed to visit him before she died.',
      it: 'La signora Crouch si ammalò dopo che il figlio finì in prigione. I due ebbero il permesso di visitarlo prima che lei morisse.',
    },
  },
  bartyCrouchHarryForest: {
    character: 'harry-potter',
    type: {
      en: 'Boy he meets near the forest',
      it: 'Ragazzo che incontra vicino alla foresta',
    },
    summary: {
      en: 'Mr Crouch comes out of the forest, ill and confused, and begs Harry to take him to Dumbledore. When help arrives he has vanished.',
      it: 'Il signor Crouch esce dalla foresta, malato e confuso, e supplica Harry di portarlo da Silente. Quando arriva aiuto, è sparito.',
    },
  },
  bartyCrouchDumbledore: {
    character: 'albus-dumbledore',
    type: { en: 'Man he wants to warn', it: 'Uomo che vuole avvertire' },
    summary: {
      en: 'Mr Crouch comes to Hogwarts to warn Dumbledore that Voldemort is getting stronger. He disappears before they can speak.',
      it: 'Il signor Crouch va a Hogwarts per avvertire Silente che Voldemort diventa più forte. Sparisce prima di potergli parlare.',
    },
  },
  bartyCrouchKarkaroff: {
    character: 'igor-karkaroff',
    type: {
      en: 'Prisoner he makes a deal with',
      it: 'Prigioniero con cui fa un patto',
    },
    summary: {
      en: 'At a hearing years ago, Mr Crouch offers Karkaroff his freedom in exchange for the names of other Death Eaters.',
      it: 'In un’udienza di molti anni fa, il signor Crouch offre a Karkaroff la libertà in cambio dei nomi di altri Mangiamorte.',
    },
  },
  bartyCrouchLudoTrial: {
    character: 'ludo-bagman',
    type: { en: 'Man he wanted in prison', it: 'Uomo che voleva in prigione' },
    summary: {
      en: 'Mr Crouch once put Ludo on trial for helping a Death Eater. He was furious when the court let Ludo go.',
      it: 'Una volta il signor Crouch processò Ludo per aver aiutato un Mangiamorte. Si infuriò quando il tribunale lo lasciò andare.',
    },
  },
  bartyCrouchSonTrial: {
    character: 'mr-crouchs-son',
    type: { en: 'Son he disowns', it: 'Figlio che rinnega' },
    summary: {
      en: 'At the trial his son begs for mercy. Mr Crouch says that he has no son, and sends him to Azkaban.',
      it: 'Al processo il figlio chiede pietà. Il signor Crouch dice di non avere un figlio, e lo manda ad Azkaban.',
    },
  },
  bartyCrouchSonKiller: {
    character: 'mr-crouchs-son',
    type: { en: 'Son who kills him', it: 'Figlio che lo uccide' },
    summary: {
      en: 'Mr Crouch once sent his son to Azkaban. Barty Crouch Junior comes to Hogwarts disguised as Alastor Moody, and kills him.',
      it: 'Il signor Crouch aveva mandato il figlio ad Azkaban. Barty Crouch Jr. arriva a Hogwarts travestito da Alastor Moody, e lo uccide.',
    },
  },
  bartyCrouchSiriusHeart: {
    character: 'sirius-black',
    type: {
      en: 'Man who tells Harry about him',
      it: 'Uomo che parla di lui a Harry',
    },
    summary: {
      en: 'Sirius tells Harry that Mr Crouch sent his own son to Azkaban.',
      it: 'Sirius racconta a Harry che il signor Crouch ha mandato ad Azkaban il suo stesso figlio.',
    },
  },
  bartyCrouchHarryLast: {
    character: 'harry-potter',
    type: {
      en: 'Boy he speaks to before he dies',
      it: 'Ragazzo con cui parla prima di morire',
    },
    summary: {
      en: 'Mr Crouch is one of the Triwizard judges. Harry speaks with him at Hogwarts, not long before he is killed.',
      it: 'Il signor Crouch è uno dei giudici del Torneo Tremaghi. Harry parla con lui a Hogwarts, poco prima che venga ucciso.',
    },
  },
  bartyCrouchWifeWish: {
    character: 'mrs-crouch',
    type: {
      en: 'Wife who asks him to save their son',
      it: 'Moglie che gli chiede di salvare il figlio',
    },
    summary: {
      en: 'Mrs Crouch is dying, and begs her husband to get their son out of Azkaban. She takes the son’s place there.',
      it: 'La signora Crouch sta morendo, e supplica il marito di far uscire il figlio da Azkaban. Lei prende il suo posto.',
    },
  },
  bartyCrouchWinkySecret: {
    character: 'winky',
    type: {
      en: 'House-elf who shares his secret',
      it: 'Elfa domestica che conosce il suo segreto',
    },
    summary: {
      en: 'For years Mr Crouch hides his son at home, and Winky looks after him. He dismisses her after the World Cup.',
      it: 'Per anni il signor Crouch nasconde il figlio in casa, e Winky si prende cura di lui. La licenzia dopo la Coppa del Mondo.',
    },
  },
  bartyCrouchBertha: {
    character: 'bertha-jorkins',
    type: {
      en: 'Witch whose memory he damages',
      it: 'Strega a cui rovina la memoria',
    },
    summary: {
      en: 'Bertha finds out that his son is alive. Mr Crouch casts a Memory Charm on her, so strong that it harms her for good.',
      it: 'Bertha scopre che suo figlio è vivo. Il signor Crouch le lancia un Incantesimo di Memoria così forte da danneggiarla per sempre.',
    },
  },
  bartyCrouchVoldemort: {
    character: 'lord-voldemort',
    type: {
      en: 'Wizard who takes control of him',
      it: 'Mago che prende il controllo su di lui',
    },
    summary: {
      en: 'Voldemort comes to Mr Crouch’s house and puts him under the Imperius Curse. In the end Mr Crouch fights it and escapes.',
      it: 'Voldemort arriva a casa del signor Crouch e usa su di lui la Maledizione Imperius. Alla fine lui riesce a resistere e scappa.',
    },
  },
  // rita-skeeter
  ritaSkeeterArthur: {
    character: 'arthur-weasley',
    type: {
      en: 'Ministry wizard she annoys',
      it: 'Mago del Ministero che fa arrabbiare',
    },
    summary: {
      en: 'Rita attacks the Ministry in her article on the World Cup. She mentions Arthur too, without his name.',
      it: 'Rita attacca il Ministero nel suo articolo sulla Coppa del Mondo. Parla anche di Arthur, senza farne il nome.',
    },
  },
  ritaSkeeterMolly: {
    character: 'molly-weasley',
    type: {
      en: 'Witch who does not trust her',
      it: 'Strega che non si fida di lei',
    },
    summary: {
      en: 'Molly says that Rita goes out of her way to cause trouble.',
      it: 'Molly dice che Rita fa di tutto per creare problemi.',
    },
  },
  ritaSkeeterHarry: {
    character: 'harry-potter',
    type: { en: 'Champion she interviews', it: 'Campione che intervista' },
    summary: {
      en: 'Rita takes Harry into a broom cupboard and asks him one question after another.',
      it: 'Rita porta Harry in un ripostiglio per le scope e gli fa una domanda dopo l’altra.',
    },
  },
  ritaSkeeterHarryLies: {
    character: 'harry-potter',
    type: {
      en: 'Champion she writes lies about',
      it: 'Campione su cui scrive bugie',
    },
    summary: {
      en: 'Rita interviews Harry in a broom cupboard. Her article is full of things that he never said.',
      it: 'Rita intervista Harry in un ripostiglio per le scope. Il suo articolo è pieno di cose che lui non ha mai detto.',
    },
  },
  ritaSkeeterDumbledore: {
    character: 'albus-dumbledore',
    type: { en: 'Headmaster she insults', it: 'Preside che insulta' },
    summary: {
      en: 'Over the summer Rita wrote a nasty article about Dumbledore. He tells her that he enjoyed it.',
      it: 'In estate Rita ha scritto un articolo cattivo su Silente. Lui le dice che gli è piaciuto.',
    },
  },
  ritaSkeeterDumbledoreBan: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster who bans her',
      it: 'Preside che le vieta di entrare',
    },
    summary: {
      en: 'After her articles, Dumbledore does not let Rita into Hogwarts any more.',
      it: 'Dopo i suoi articoli, Silente non lascia più entrare Rita a Hogwarts.',
    },
  },
  ritaSkeeterHagridInterview: {
    character: 'rubeus-hagrid',
    type: { en: 'Teacher she interviews', it: 'Insegnante che intervista' },
    summary: {
      en: 'Rita asks Hagrid about the creatures he raises. She would also like him to talk about Harry.',
      it: 'Rita fa domande a Hagrid sulle creature che alleva. Vorrebbe anche farlo parlare di Harry.',
    },
  },
  ritaSkeeterHagridGiant: {
    character: 'rubeus-hagrid',
    type: {
      en: 'Teacher whose secret she prints',
      it: 'Insegnante di cui pubblica il segreto',
    },
    summary: {
      en: 'Rita tells her readers that Hagrid’s mother was a giantess. For days he does not leave his hut.',
      it: 'Rita racconta ai lettori che la madre di Hagrid era una gigantessa. Per giorni lui non esce dalla capanna.',
    },
  },
  ritaSkeeterBozo: {
    character: 'bozo',
    type: { en: 'Her photographer', it: 'Il suo fotografo' },
    summary: {
      en: 'Bozo works with Rita. In the Three Broomsticks they talk about a story on Ludo Bagman.',
      it: 'Bozo lavora con Rita. Ai Tre Manici di Scopa i due parlano di un articolo su Ludo Bagman.',
    },
  },
  ritaSkeeterLudo: {
    character: 'ludo-bagman',
    type: {
      en: 'Man she wants to write about',
      it: 'Uomo su cui vuole scrivere',
    },
    summary: {
      en: 'Rita sees that goblins are following Ludo, and thinks that there is a story in it.',
      it: 'Rita vede che dei folletti seguono Ludo, e pensa di ricavarne un articolo.',
    },
  },
  ritaSkeeterHermioneInsult: {
    character: 'hermione-granger',
    type: { en: 'Girl who stands up to her', it: 'Ragazza che le tiene testa' },
    summary: {
      en: 'In the Three Broomsticks Hermione tells Rita what she thinks of her article about Hagrid.',
      it: 'Ai Tre Manici di Scopa Hermione dice a Rita che cosa pensa del suo articolo su Hagrid.',
    },
  },
  ritaSkeeterHermione: {
    character: 'hermione-granger',
    type: {
      en: 'Girl she writes lies about',
      it: 'Ragazza su cui scrive bugie',
    },
    summary: {
      en: 'Rita writes that Hermione likes famous wizards, and that she is playing with the feelings of Harry and Krum.',
      it: 'Rita scrive che a Hermione piacciono i maghi famosi, e che gioca con i sentimenti di Harry e Krum.',
    },
  },
  ritaSkeeterKrum: {
    character: 'viktor-krum',
    type: { en: 'Champion she writes about', it: 'Campione di cui scrive' },
    summary: {
      en: 'In one of Rita’s articles, Krum is the famous wizard that Hermione prefers to Harry.',
      it: 'In un articolo di Rita, Krum è il mago famoso che Hermione preferisce a Harry.',
    },
  },
  ritaSkeeterPansy: {
    character: 'pansy-parkinson',
    type: { en: 'Student who helps her', it: 'Studentessa che la aiuta' },
    summary: {
      en: 'Pansy tells Rita unkind things about Hermione, and Rita prints them.',
      it: 'Pansy racconta a Rita delle cattiverie su Hermione, e Rita le pubblica.',
    },
  },
  ritaSkeeterKarkaroff: {
    character: 'igor-karkaroff',
    type: {
      en: 'Death Eater whose hearing she attends',
      it: 'Mangiamorte alla cui udienza assiste',
    },
    summary: {
      en: 'Years ago Rita is in the courtroom when Karkaroff gives the names of other Death Eaters.',
      it: 'Molti anni fa Rita è in tribunale quando Karkaroff fa i nomi di altri Mangiamorte.',
    },
  },
  ritaSkeeterHarryDangerous: {
    character: 'harry-potter',
    type: {
      en: 'Champion she calls dangerous',
      it: 'Campione che definisce pericoloso',
    },
    summary: {
      en: 'On the day of the third task, Rita writes that Harry is disturbed and dangerous.',
      it: 'Il giorno della terza prova, Rita scrive che Harry è disturbato e pericoloso.',
    },
  },
  ritaSkeeterDraco: {
    character: 'draco-malfoy',
    type: {
      en: 'Student who tells her stories',
      it: 'Studente che le racconta storie',
    },
    summary: {
      en: 'Draco speaks to Rita against Hagrid, and then against Harry. She prints what he says.',
      it: 'Draco parla a Rita contro Hagrid, e poi contro Harry. Lei pubblica quello che dice.',
    },
  },
  ritaSkeeterHermioneJar: {
    character: 'hermione-granger',
    type: { en: 'Girl who catches her', it: 'Ragazza che la cattura' },
    summary: {
      en: 'Hermione finds out that Rita spies in the shape of a beetle. She shuts her in a jar, and makes her give up writing for a year.',
      it: 'Hermione scopre che Rita spia in forma di scarabeo. La chiude in un barattolo, e la obbliga a non scrivere per un anno.',
    },
  },
  ritaSkeeterHagridSpied: {
    character: 'rubeus-hagrid',
    type: { en: 'Teacher she spied on', it: 'Insegnante che ha spiato' },
    summary: {
      en: 'On the night of the ball, Rita hid as a beetle and heard Hagrid say that he is half-giant. Then she wrote about it.',
      it: 'La sera del ballo Rita, in forma di scarabeo, ha sentito Hagrid dire di essere un mezzogigante. Poi ne ha scritto.',
    },
  },
  // alastor-moody
  moodyArthur: {
    character: 'arthur-weasley',
    type: {
      en: 'Man who hurries to help him',
      it: 'Uomo che corre ad aiutarlo',
    },
    summary: {
      en: 'One night there is trouble at Moody’s house. Arthur goes to sort things out for him.',
      it: 'Una notte succede qualcosa a casa di Moody. Arthur va a sistemare le cose per lui.',
    },
  },
  moodyAmos: {
    character: 'amos-diggory',
    type: {
      en: 'Ministry official who raises the alarm',
      it: 'Funzionario del Ministero che dà l’allarme',
    },
    summary: {
      en: 'Amos speaks to the Weasleys through their fireplace. He asks Arthur to help Moody.',
      it: 'Amos parla con i Weasley attraverso il camino. Chiede ad Arthur di aiutare Moody.',
    },
  },
  moodyCharlie: {
    character: 'charlie-weasley',
    type: { en: 'Young man who admires him', it: 'Giovane che lo ammira' },
    summary: {
      en: 'Charlie met Moody once at the Ministry. He tells Harry that he was one of the best Aurors.',
      it: 'Charlie ha conosciuto Moody una volta al Ministero. Racconta a Harry che era uno dei migliori Auror.',
    },
  },
  moodyDumbledoreJob: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster who asks him to teach',
      it: 'Preside che gli chiede di insegnare',
    },
    summary: {
      en: 'Moody has retired. Dumbledore asks him to take the post of Defence Against the Dark Arts teacher, and he accepts.',
      it: 'Moody è in pensione. Silente gli offre il posto di insegnante di Difesa contro le Arti Oscure, e lui accetta.',
    },
  },
  moodyDraco: {
    character: 'draco-malfoy',
    type: {
      en: 'Student turned into a ferret',
      it: 'Studente trasformato in furetto',
    },
    summary: {
      en: 'Draco tries to curse Harry from behind. Moody turns him into a white ferret and bounces him up and down.',
      it: 'Draco cerca di colpire Harry alle spalle. Moody lo trasforma in un furetto bianco e lo fa rimbalzare.',
    },
  },
  moodyHarryClass: {
    character: 'harry-potter',
    type: { en: 'Student in his class', it: 'Studente della sua classe' },
    summary: {
      en: 'Moody shows Harry’s class the three Unforgivable Curses. He says that they have to know what they are up against.',
      it: 'Moody mostra alla classe di Harry le tre Maledizioni Senza Perdono. Dice che devono sapere che cosa hanno davanti.',
    },
  },
  moodyNeville: {
    character: 'neville-longbottom',
    type: { en: 'Student he comforts', it: 'Studente che consola' },
    summary: {
      en: 'The lesson on the curses upsets Neville. Moody talks to him afterwards and lends him a book on Herbology.',
      it: 'La lezione sulle maledizioni sconvolge Neville. Dopo, Moody gli parla e gli presta un libro di Erbologia.',
    },
  },
  moodySirius: {
    character: 'sirius-black',
    type: {
      en: 'Man who speaks well of him',
      it: 'Uomo che parla bene di lui',
    },
    summary: {
      en: 'Sirius tells Harry that Moody never killed if he could help it. He brought people in alive whenever he could.',
      it: 'Sirius racconta a Harry che Moody non uccideva mai, se poteva evitarlo. Quando era possibile, catturava le persone vive.',
    },
  },
  moodyKarkaroff: {
    character: 'igor-karkaroff',
    type: { en: 'Death Eater he catches', it: 'Mangiamorte che cattura' },
    summary: {
      en: 'Moody spends six months hunting Karkaroff. He is angry when the court offers to free him in return for names.',
      it: 'Moody dà la caccia a Karkaroff per sei mesi. Si arrabbia quando il tribunale promette di liberarlo in cambio di nomi.',
    },
  },
  moodyRosier: {
    character: 'evan-rosier',
    type: {
      en: 'Death Eater who wounds him',
      it: 'Mangiamorte che lo ferisce',
    },
    summary: {
      en: 'Rosier fights against Moody, and does not survive. Moody says that he took a piece of him with him.',
      it: 'Rosier combatte contro Moody, e non sopravvive. Moody dice che si è portato via un pezzo di lui.',
    },
  },
  moodySon: {
    character: 'mr-crouchs-son',
    type: { en: 'Man who takes his place', it: 'Uomo che prende il suo posto' },
    summary: {
      en: 'Crouch’s son shuts Moody in his own trunk. With Polyjuice Potion he takes on his looks, and teaches at Hogwarts in his place.',
      it: 'Il figlio di Crouch chiude Moody nel suo stesso baule. Con la Pozione Polisucco prende il suo aspetto, e insegna a Hogwarts al suo posto.',
    },
  },
  moodyDumbledoreTrunk: {
    character: 'albus-dumbledore',
    type: {
      en: 'Old friend who finds him',
      it: 'Vecchio amico che lo ritrova',
    },
    summary: {
      en: 'Dumbledore understands that the man teaching as Moody is an impostor. He finds the real Moody at the bottom of a trunk.',
      it: 'Silente capisce che l’uomo che insegna come Moody è un impostore. Trova il vero Moody in fondo a un baule.',
    },
  },
  moodyHarryTrunk: {
    character: 'harry-potter',
    type: { en: 'Boy who does not know him', it: 'Ragazzo che non lo conosce' },
    summary: {
      en: 'For months Harry takes lessons from the man teaching as Moody. He meets the real one for the first time when the trunk is opened.',
      it: 'Per mesi Harry segue le lezioni dell’uomo che insegna come Moody. Incontra quello vero per la prima volta quando il baule viene aperto.',
    },
  },
  moodyPeter: {
    character: 'peter-pettigrew',
    type: {
      en: 'Man who helps to capture him',
      it: 'Uomo che aiuta a catturarlo',
    },
    summary: {
      en: 'Peter and Crouch’s son attack Moody in his own house. He fights back, but they overpower him.',
      it: 'Peter e il figlio di Crouch aggrediscono Moody in casa sua. Lui si difende, ma i due hanno la meglio.',
    },
  },
  // igor-karkaroff
  karkaroffDumbledore: {
    character: 'albus-dumbledore',
    type: { en: 'Headmaster who welcomes him', it: 'Preside che lo accoglie' },
    summary: {
      en: 'Karkaroff brings his students to Hogwarts for the tournament. Dumbledore is there to welcome them.',
      it: 'Karkaroff porta i suoi studenti a Hogwarts per il torneo. Ad accoglierli c’è Silente.',
    },
  },
  karkaroffKrum: {
    character: 'viktor-krum',
    type: { en: 'Student he is proud of', it: 'Studente di cui va fiero' },
    summary: {
      en: 'Krum is the most famous of Karkaroff’s students. He arrives at Hogwarts with him.',
      it: 'Krum è il più famoso degli studenti di Karkaroff. Arriva a Hogwarts insieme a lui.',
    },
  },
  karkaroffKrumWine: {
    character: 'viktor-krum',
    type: { en: 'Student he spoils', it: 'Studente che vizia' },
    summary: {
      en: 'After the feast Karkaroff asks Krum if he has eaten enough, and offers to send for mulled wine. He treats nobody else like that.',
      it: 'Dopo il banchetto Karkaroff chiede a Krum se ha mangiato abbastanza, e vuole fargli portare del vino caldo. Con gli altri non fa così.',
    },
  },
  karkaroffPoliakoff: {
    character: 'poliakoff',
    type: { en: 'Student he scolds', it: 'Studente che sgrida' },
    summary: {
      en: 'Poliakoff would like some wine as well. Karkaroff refuses, and calls him disgusting because he has food on his robes.',
      it: 'Anche Poliakoff vorrebbe del vino. Karkaroff glielo nega, e dice che è disgustoso perché ha del cibo sulla veste.',
    },
  },
  karkaroffMoodyMeets: {
    character: 'alastor-moody',
    type: {
      en: 'Man he is not glad to see',
      it: 'Uomo che non è contento di vedere',
    },
    summary: {
      en: 'Karkaroff stares at Harry in the doorway of the Great Hall. Moody tells him to move on, and he goes.',
      it: 'Karkaroff fissa Harry sulla porta della Sala Grande. Moody gli dice di andare avanti, e lui se ne va.',
    },
  },
  karkaroffHarry: {
    character: 'harry-potter',
    type: { en: 'Champion he objects to', it: 'Campione a cui si oppone' },
    summary: {
      en: 'The goblet gives Hogwarts a second champion, Harry. Karkaroff protests angrily.',
      it: 'Il calice dà a Hogwarts un secondo campione, Harry. Karkaroff protesta con rabbia.',
    },
  },
  karkaroffSirius: {
    character: 'sirius-black',
    type: {
      en: 'Man who knows his past',
      it: 'Uomo che conosce il suo passato',
    },
    summary: {
      en: 'Sirius warns Harry about Karkaroff. He was a Death Eater, and he got out of Azkaban by naming others.',
      it: 'Sirius mette in guardia Harry da Karkaroff. Era un Mangiamorte, ed è uscito da Azkaban facendo i nomi di altri.',
    },
  },
  karkaroffKrumDragon: {
    character: 'viktor-krum',
    type: { en: 'Student he warns', it: 'Studente che avverte' },
    summary: {
      en: 'Karkaroff finds out that the first task is about dragons. Krum soon knows it too.',
      it: 'Karkaroff scopre che nella prima prova ci sono i draghi. Presto lo sa anche Krum.',
    },
  },
  karkaroffSnapeWorried: {
    character: 'severus-snape',
    type: {
      en: 'Man he goes to when he is afraid',
      it: 'Uomo da cui va quando ha paura',
    },
    summary: {
      en: 'At the Yule Ball Karkaroff tells Snape that he is worried. Snape answers that he is free to run away.',
      it: 'Al Ballo del Ceppo Karkaroff confida a Piton di essere preoccupato. Piton gli risponde che è libero di scappare.',
    },
  },
  karkaroffHagrid: {
    character: 'rubeus-hagrid',
    type: {
      en: 'Man who pins him to a tree',
      it: 'Uomo che lo sbatte contro un albero',
    },
    summary: {
      en: 'Karkaroff insults Dumbledore and spits at his feet. Hagrid lifts him up against a tree, until Dumbledore stops him.',
      it: 'Karkaroff insulta Silente e sputa ai suoi piedi. Hagrid lo solleva contro un albero, finché Silente non lo ferma.',
    },
  },
  karkaroffCrouch: {
    character: 'barty-crouch',
    type: { en: 'Judge he gives names to', it: 'Giudice a cui fa dei nomi' },
    summary: {
      en: 'Karkaroff is brought from Azkaban before the court led by Crouch. He offers the names of other Death Eaters in exchange for his freedom.',
      it: 'Karkaroff viene portato da Azkaban davanti al tribunale guidato da Crouch. Offre i nomi di altri Mangiamorte in cambio della libertà.',
    },
  },
  karkaroffRookwood: {
    character: 'augustus-rookwood',
    type: { en: 'Spy he exposes', it: 'Spia che denuncia' },
    summary: {
      en: 'Karkaroff tells the court that Rookwood passed secrets to Voldemort from inside the Ministry.',
      it: 'Karkaroff rivela al tribunale che Rookwood passava segreti a Voldemort dall’interno del Ministero.',
    },
  },
  karkaroffSnapeNamed: {
    character: 'severus-snape',
    type: { en: 'Man he accuses', it: 'Uomo che accusa' },
    summary: {
      en: 'Karkaroff tells the court that Snape is a Death Eater. Dumbledore answers that Snape has changed sides.',
      it: 'Karkaroff dice al tribunale che Piton è un Mangiamorte. Silente risponde che Piton ha cambiato parte.',
    },
  },
  karkaroffMoodyHunt: {
    character: 'alastor-moody',
    type: { en: 'Auror who catches him', it: 'Auror che lo cattura' },
    summary: {
      en: 'As an Auror, Moody takes six months to track Karkaroff down. He would like to see him stay in Azkaban.',
      it: 'Da Auror, Moody impiega sei mesi a trovare Karkaroff. Vorrebbe vederlo restare ad Azkaban.',
    },
  },
  karkaroffVoldemort: {
    character: 'lord-voldemort',
    type: { en: 'Master he runs away from', it: 'Padrone da cui fugge' },
    summary: {
      en: 'Voldemort calls back the Death Eaters. Karkaroff has betrayed too many of them, and flees from Hogwarts.',
      it: 'Voldemort richiama i Mangiamorte. Karkaroff ne ha traditi troppi, e fugge da Hogwarts.',
    },
  },
  karkaroffSnapeMark: {
    character: 'severus-snape',
    type: {
      en: 'Man who bears the same mark',
      it: 'Uomo che porta lo stesso marchio',
    },
    summary: {
      en: 'All year the Dark Mark grows clearer on Karkaroff’s arm, and on Snape’s. Karkaroff runs away, and Snape stays.',
      it: 'Per tutto l’anno il Marchio Nero diventa più nitido sul braccio di Karkaroff e su quello di Piton. Karkaroff scappa, Piton resta.',
    },
  },
  // fleur-delacour
  fleurMaxime: {
    character: 'madame-maxime',
    type: {
      en: 'Headmistress who brings her to Hogwarts',
      it: 'Preside che la porta a Hogwarts',
    },
    summary: {
      en: 'Madame Maxime brings Fleur to Hogwarts. The goblet chooses her as the champion of Beauxbatons.',
      it: 'Madame Maxime porta Fleur a Hogwarts. Il calice la sceglie come campionessa di Beauxbatons.',
    },
  },
  fleurRonStares: {
    character: 'ron-weasley',
    type: {
      en: 'Boy who cannot take his eyes off her',
      it: 'Ragazzo che non le toglie gli occhi di dosso',
    },
    summary: {
      en: 'At the feast Fleur comes over to ask Ron for a dish. He is so struck by her that he is sure she is a Veela.',
      it: 'Al banchetto Fleur va a chiedere un piatto a Ron. Lui è così colpito che la crede una Veela.',
    },
  },
  fleurHarryLittle: {
    character: 'harry-potter',
    type: {
      en: 'Rival she calls a little boy',
      it: 'Rivale che chiama ragazzino',
    },
    summary: {
      en: 'Fleur cannot believe that Harry is to compete as well. To her he is only a little boy.',
      it: 'Fleur non riesce a credere che gareggi anche Harry. Per lei è solo un ragazzino.',
    },
  },
  fleurOllivander: {
    character: 'ollivander',
    type: {
      en: 'Wand maker who checks her wand',
      it: 'Fabbricante che controlla la sua bacchetta',
    },
    summary: {
      en: 'Ollivander examines Fleur’s wand before the tournament. Inside it there is a hair from her grandmother, a Veela.',
      it: 'Olivander esamina la bacchetta di Fleur prima del torneo. Dentro c’è un capello di sua nonna, che è una Veela.',
    },
  },
  fleurDragon: {
    character: 'common-welsh-green',
    type: { en: 'Dragon she faces', it: 'Drago che affronta' },
    summary: {
      en: 'In the first task Fleur has to take a golden egg from the Welsh Green.',
      it: 'Nella prima prova Fleur deve prendere un uovo d’oro al Gallese Verde.',
    },
  },
  fleurRonAsks: {
    character: 'ron-weasley',
    type: {
      en: 'Boy who asks her to the ball',
      it: 'Ragazzo che la invita al ballo',
    },
    summary: {
      en: 'Ron asks Fleur to the Yule Ball without thinking. He runs away before she can answer.',
      it: 'Ron invita Fleur al Ballo del Ceppo senza pensarci. Scappa prima che lei possa rispondere.',
    },
  },
  fleurRoger: {
    character: 'roger-davies',
    type: {
      en: 'Partner at the Yule Ball',
      it: 'Cavaliere al Ballo del Ceppo',
    },
    summary: {
      en: 'Fleur goes to the Yule Ball with Roger Davies, a Hogwarts student.',
      it: 'Fleur va al Ballo del Ceppo con Roger Davies, uno studente di Hogwarts.',
    },
  },
  fleurGabrielle: {
    character: 'gabrielle-delacour',
    type: { en: 'Little sister', it: 'Sorella minore' },
    summary: {
      en: 'In the second task Fleur has to find her sister at the bottom of the lake. She does not get there, and fears for her.',
      it: 'Nella seconda prova Fleur deve ritrovare la sorella in fondo al lago. Non riesce ad arrivarci, e teme per lei.',
    },
  },
  fleurHarrySaved: {
    character: 'harry-potter',
    type: {
      en: 'Boy who saves her sister',
      it: 'Ragazzo che salva sua sorella',
    },
    summary: {
      en: 'Harry brings Gabrielle up from the lake, though she is not the one he has to save. Fleur thanks him with a kiss on each cheek.',
      it: 'Harry riporta Gabrielle fuori dal lago, anche se non tocca a lui salvarla. Fleur lo ringrazia con un bacio su ogni guancia.',
    },
  },
  fleurRonHelps: {
    character: 'ron-weasley',
    type: {
      en: 'Boy she kisses in thanks',
      it: 'Ragazzo che bacia per ringraziarlo',
    },
    summary: {
      en: 'Ron helps to get Gabrielle out of the lake. Fleur thanks him with a kiss too.',
      it: 'Ron aiuta a portare Gabrielle fuori dal lago. Fleur ringrazia con un bacio anche lui.',
    },
  },
  fleurBill: {
    character: 'bill-weasley',
    type: { en: 'Young man she notices', it: 'Giovane che nota' },
    summary: {
      en: 'Bill Weasley comes to Hogwarts to see Harry before the third task. Fleur looks at him with interest.',
      it: 'Bill Weasley va a Hogwarts a trovare Harry prima della terza prova. Fleur lo guarda con interesse.',
    },
  },
  fleurSon: {
    character: 'mr-crouchs-son',
    type: {
      en: 'Man who attacks her in the maze',
      it: 'Uomo che la colpisce nel labirinto',
    },
    summary: {
      en: 'The man teaching as Moody wants Harry to win the third task. He stuns Fleur to get her out of the way.',
      it: 'L’uomo che insegna come Moody vuole che Harry vinca la terza prova. Schianta Fleur per toglierla di mezzo.',
    },
  },
  fleurHarryGoodbye: {
    character: 'harry-potter',
    type: {
      en: 'Boy she hopes to see again',
      it: 'Ragazzo che spera di rivedere',
    },
    summary: {
      en: 'At first Fleur calls Harry a little boy. After he saves her sister she is fond of him, and hopes that they will meet again.',
      it: 'All’inizio Fleur chiama Harry ragazzino. Dopo che lui le ha salvato la sorella gli vuole bene, e spera di rivederlo.',
    },
  },
} satisfies Record<string, Relationship>

const links = gobletLeadLinks

export const gobletLeadRelationships = {
  'viktor-krum': [
    { ...NOT_SHOWN, chapter: 64, value: [links.viktorKrumRonFan] },
    {
      ...NOT_SHOWN,
      chapter: 65,
      value: [
        links.viktorKrumLynch,
        links.viktorKrumQuigley,
        links.viktorKrumRonFan,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 72,
      value: [
        links.viktorKrumKarkaroff,
        links.viktorKrumRonHero,
        links.viktorKrumLynch,
        links.viktorKrumQuigley,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 75,
      value: [
        links.viktorKrumKarkaroff,
        links.viktorKrumRonHero,
        links.viktorKrumGregorovitch,
        links.viktorKrumLynch,
        links.viktorKrumQuigley,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 77,
      value: [
        links.viktorKrumFireball,
        links.viktorKrumKarkaroff,
        links.viktorKrumRonHero,
        links.viktorKrumGregorovitch,
        links.viktorKrumLynch,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 80,
      value: [
        links.viktorKrumHermioneBall,
        links.viktorKrumRonJealous,
        links.viktorKrumFireball,
        links.viktorKrumKarkaroff,
        links.viktorKrumLynch,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 83,
      value: [
        links.viktorKrumHermioneRescue,
        links.viktorKrumHarryStone,
        links.viktorKrumRonJealous,
        links.viktorKrumFireball,
        links.viktorKrumKarkaroff,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 85,
      value: [
        links.viktorKrumHermioneLake,
        links.viktorKrumHarryTalk,
        links.viktorKrumCrouch,
        links.viktorKrumRonJealous,
        links.viktorKrumKarkaroff,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 88,
      value: [
        links.viktorKrumHermioneLake,
        links.viktorKrumCedric,
        links.viktorKrumHarryTalk,
        links.viktorKrumCrouch,
        links.viktorKrumKarkaroff,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 92,
      film: 4,
      value: [
        links.viktorKrumHermioneBall,
        links.viktorKrumImpostor,
        links.viktorKrumRonJealous,
        links.viktorKrumFireball,
        links.viktorKrumKarkaroff,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 94,
      value: [
        links.viktorKrumHermioneLake,
        links.viktorKrumImpostor,
        links.viktorKrumHarryGoodbye,
        links.viktorKrumRonAutograph,
        links.viktorKrumKarkaroff,
      ],
    },
  ],
  'barty-crouch': [
    { ...NOT_SHOWN, chapter: 62, value: [links.bartyCrouchPercy] },
    {
      ...NOT_SHOWN,
      chapter: 64,
      value: [
        links.bartyCrouchPercyName,
        links.bartyCrouchLudo,
        links.bartyCrouchBashir,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 65,
      value: [
        links.bartyCrouchPercyName,
        links.bartyCrouchWinkySeat,
        links.bartyCrouchLudo,
        links.bartyCrouchBashir,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 66,
      value: [
        links.bartyCrouchWinkyFired,
        links.bartyCrouchHarryMark,
        links.bartyCrouchPercyName,
        links.bartyCrouchLudo,
        links.bartyCrouchBashir,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 74,
      value: [
        links.bartyCrouchWinkyFired,
        links.bartyCrouchHarryRules,
        links.bartyCrouchPercyName,
        links.bartyCrouchLudo,
        links.bartyCrouchBashir,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 80,
      value: [
        links.bartyCrouchPercyStandIn,
        links.bartyCrouchWinkyFired,
        links.bartyCrouchHarryRules,
        links.bartyCrouchLudo,
        links.bartyCrouchBashir,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 84,
      value: [
        links.bartyCrouchSonAzkaban,
        links.bartyCrouchSirius,
        links.bartyCrouchWife,
        links.bartyCrouchWinkyFired,
        links.bartyCrouchPercyStandIn,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 85,
      value: [
        links.bartyCrouchHarryForest,
        links.bartyCrouchDumbledore,
        links.bartyCrouchSonAzkaban,
        links.bartyCrouchSirius,
        links.bartyCrouchWinkyFired,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 87,
      value: [
        links.bartyCrouchSonTrial,
        links.bartyCrouchHarryForest,
        links.bartyCrouchKarkaroff,
        links.bartyCrouchLudoTrial,
        links.bartyCrouchSirius,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 92,
      film: 4,
      value: [
        links.bartyCrouchSonKiller,
        links.bartyCrouchHarryLast,
        links.bartyCrouchKarkaroff,
        links.bartyCrouchSiriusHeart,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 93,
      value: [
        links.bartyCrouchSonKiller,
        links.bartyCrouchWifeWish,
        links.bartyCrouchVoldemort,
        links.bartyCrouchWinkySecret,
        links.bartyCrouchBertha,
      ],
    },
  ],
  'rita-skeeter': [
    { ...NOT_SHOWN, chapter: 67, value: [links.ritaSkeeterArthur] },
    {
      ...NOT_SHOWN,
      chapter: 68,
      value: [links.ritaSkeeterArthur, links.ritaSkeeterMolly],
    },
    {
      ...NOT_SHOWN,
      chapter: 75,
      value: [
        links.ritaSkeeterHarry,
        links.ritaSkeeterDumbledore,
        links.ritaSkeeterArthur,
        links.ritaSkeeterMolly,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 76,
      value: [
        links.ritaSkeeterHarryLies,
        links.ritaSkeeterDumbledore,
        links.ritaSkeeterArthur,
        links.ritaSkeeterMolly,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 78,
      value: [
        links.ritaSkeeterHarryLies,
        links.ritaSkeeterHagridInterview,
        links.ritaSkeeterDumbledoreBan,
        links.ritaSkeeterArthur,
        links.ritaSkeeterMolly,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 81,
      value: [
        links.ritaSkeeterHagridGiant,
        links.ritaSkeeterHermioneInsult,
        links.ritaSkeeterHarryLies,
        links.ritaSkeeterBozo,
        links.ritaSkeeterLudo,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 84,
      value: [
        links.ritaSkeeterHermione,
        links.ritaSkeeterHarryLies,
        links.ritaSkeeterHagridGiant,
        links.ritaSkeeterKrum,
        links.ritaSkeeterPansy,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 87,
      film: 4,
      value: [
        links.ritaSkeeterHarry,
        links.ritaSkeeterHermione,
        links.ritaSkeeterKrum,
        links.ritaSkeeterKarkaroff,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 88,
      value: [
        links.ritaSkeeterHarryDangerous,
        links.ritaSkeeterHermione,
        links.ritaSkeeterHagridGiant,
        links.ritaSkeeterDraco,
        links.ritaSkeeterKrum,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 94,
      value: [
        links.ritaSkeeterHermioneJar,
        links.ritaSkeeterHarryDangerous,
        links.ritaSkeeterHagridSpied,
        links.ritaSkeeterDraco,
        links.ritaSkeeterDumbledoreBan,
      ],
    },
  ],
  'alastor-moody': [
    {
      ...NOT_SHOWN,
      chapter: 68,
      value: [links.moodyArthur, links.moodyAmos, links.moodyCharlie],
    },
    {
      ...NOT_SHOWN,
      chapter: 69,
      value: [
        links.moodyDumbledoreJob,
        links.moodyArthur,
        links.moodyAmos,
        links.moodyCharlie,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 70,
      value: [
        links.moodyDraco,
        links.moodyDumbledoreJob,
        links.moodyArthur,
        links.moodyCharlie,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 71,
      value: [
        links.moodyHarryClass,
        links.moodyDraco,
        links.moodyNeville,
        links.moodyDumbledoreJob,
        links.moodyCharlie,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 84,
      value: [
        links.moodyHarryClass,
        links.moodyDraco,
        links.moodySirius,
        links.moodyDumbledoreJob,
        links.moodyCharlie,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 87,
      value: [
        links.moodyKarkaroff,
        links.moodyRosier,
        links.moodySirius,
        links.moodyHarryClass,
        links.moodyDumbledoreJob,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 92,
      film: 4,
      value: [
        links.moodySon,
        links.moodyDumbledoreTrunk,
        links.moodyHarryTrunk,
        links.moodyRosier,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 93,
      value: [
        links.moodySon,
        links.moodyDumbledoreTrunk,
        links.moodyPeter,
        links.moodyHarryTrunk,
        links.moodyKarkaroff,
      ],
    },
  ],
  'igor-karkaroff': [
    {
      ...NOT_SHOWN,
      chapter: 72,
      value: [links.karkaroffDumbledore, links.karkaroffKrum],
    },
    {
      ...NOT_SHOWN,
      chapter: 73,
      value: [
        links.karkaroffKrumWine,
        links.karkaroffPoliakoff,
        links.karkaroffMoodyMeets,
        links.karkaroffDumbledore,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 74,
      value: [
        links.karkaroffHarry,
        links.karkaroffKrumWine,
        links.karkaroffPoliakoff,
        links.karkaroffMoodyMeets,
        links.karkaroffDumbledore,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 76,
      value: [
        links.karkaroffSirius,
        links.karkaroffHarry,
        links.karkaroffKrumWine,
        links.karkaroffPoliakoff,
        links.karkaroffDumbledore,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 77,
      value: [
        links.karkaroffSirius,
        links.karkaroffKrumDragon,
        links.karkaroffHarry,
        links.karkaroffPoliakoff,
        links.karkaroffDumbledore,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 80,
      value: [
        links.karkaroffSirius,
        links.karkaroffSnapeWorried,
        links.karkaroffKrumDragon,
        links.karkaroffHarry,
        links.karkaroffPoliakoff,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 85,
      value: [
        links.karkaroffHagrid,
        links.karkaroffSirius,
        links.karkaroffSnapeWorried,
        links.karkaroffKrumDragon,
        links.karkaroffHarry,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 87,
      film: 4,
      value: [
        links.karkaroffCrouch,
        links.karkaroffRookwood,
        links.karkaroffSnapeNamed,
        links.karkaroffKrum,
        links.karkaroffDumbledore,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 88,
      value: [
        links.karkaroffCrouch,
        links.karkaroffRookwood,
        links.karkaroffSnapeNamed,
        links.karkaroffMoodyHunt,
        links.karkaroffKrumDragon,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 92,
      value: [
        links.karkaroffVoldemort,
        links.karkaroffCrouch,
        links.karkaroffRookwood,
        links.karkaroffMoodyHunt,
        links.karkaroffKrumDragon,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 93,
      value: [
        links.karkaroffVoldemort,
        links.karkaroffSnapeMark,
        links.karkaroffCrouch,
        links.karkaroffRookwood,
        links.karkaroffMoodyHunt,
      ],
    },
  ],
  'fleur-delacour': [
    {
      ...NOT_SHOWN,
      chapter: 73,
      value: [links.fleurMaxime, links.fleurRonStares],
    },
    {
      ...NOT_SHOWN,
      chapter: 74,
      value: [links.fleurMaxime, links.fleurHarryLittle, links.fleurRonStares],
    },
    {
      ...NOT_SHOWN,
      chapter: 75,
      value: [
        links.fleurMaxime,
        links.fleurHarryLittle,
        links.fleurOllivander,
        links.fleurRonStares,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 77,
      value: [
        links.fleurDragon,
        links.fleurMaxime,
        links.fleurHarryLittle,
        links.fleurOllivander,
        links.fleurRonStares,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 79,
      value: [
        links.fleurDragon,
        links.fleurRonAsks,
        links.fleurMaxime,
        links.fleurHarryLittle,
        links.fleurOllivander,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 80,
      value: [
        links.fleurRoger,
        links.fleurRonAsks,
        links.fleurDragon,
        links.fleurMaxime,
        links.fleurHarryLittle,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 83,
      film: 4,
      value: [
        links.fleurGabrielle,
        links.fleurHarrySaved,
        links.fleurRonHelps,
        links.fleurMaxime,
        links.fleurRoger,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 88,
      value: [
        links.fleurGabrielle,
        links.fleurHarrySaved,
        links.fleurBill,
        links.fleurMaxime,
        links.fleurRoger,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 92,
      value: [
        links.fleurGabrielle,
        links.fleurHarrySaved,
        links.fleurSon,
        links.fleurBill,
        links.fleurMaxime,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 94,
      value: [
        links.fleurHarryGoodbye,
        links.fleurGabrielle,
        links.fleurSon,
        links.fleurBill,
        links.fleurMaxime,
      ],
    },
  ],
} satisfies Record<string, Timeline<Relationship[]>>
