import type { Dated, Story, Timeline } from '~/data/types'

/** Moria on Hachinosu, and the Absalom who is not Absalom: Absalom, Catarina Devon, Shiryu. */
export const KILLED_FOR_HIS_POWER = {
  episode: 917,
  chapter: 925,
  value: {
    title: { it: 'Ucciso per il suo potere', en: 'Killed for his power' },
    body: {
      it: 'Con i suoi zombie, [[gecko-moria|Moria]] fa irruzione sull’isola di [[marshall-d-teach|Barbanera]] per cercare Absalom, e tira un sospiro di sollievo quando lo vede sano e salvo. Poi qualcuno di invisibile lo colpisce alle spalle: è Shiryu, che usa il potere di Absalom. L’Absalom che Moria ha davanti è Katarina Devon travestita. Absalom è stato ucciso, e il suo potere ora appartiene a Shiryu.',
      en: 'With his zombies, [[gecko-moria|Moria]] raids [[marshall-d-teach|Blackbeard]]’s island to look for Absalom, and is relieved to see him there, safe. Then someone invisible strikes Moria from behind: it is Shiryu, using Absalom’s power. The Absalom in front of Moria is Catarina Devon in disguise. Absalom has been killed, and his power now belongs to Shiryu.',
    },
  },
} satisfies Dated<Story>

/** The dated stories for the characters Thriller Bark introduces. */
export const thrillerBarkChronicles = {
  'brook': [
    {
      episode: 339,
      value: {
        title: {
          it: 'Lo scheletro con la tazza di tè',
          en: 'The skeleton with the teacup',
        },
        body: {
          it: 'In una nave alla deriva nel Triangolo Florian, uno scheletro in frac canta sottovoce davanti a una tazza di tè e parla con perfetta educazione. È Brook, un musicista che non ha ombra e non può lasciare quel mare senza sole. Accoglie [[monkey-d-luffy|Rufy]] e la sua ciurma con una canzone e una richiesta imbarazzante, poi spiega che la sua ombra è stata rubata e che il sole lo ridurrebbe in cenere.',
          en: 'On a drifting ship in the Florian Triangle, a skeleton in a tailcoat sings softly over a cup of tea and speaks with perfect manners. He is Brook, a musician with no shadow who cannot leave that sunless sea. He welcomes [[monkey-d-luffy|Luffy]] and his crew with a song and an embarrassing request, then explains that his shadow was stolen and that sunlight would turn him to ash.',
        },
      },
    },
    {
      episode: 353,
      chapter: 459,
      value: {
        title: { it: 'L’amico che aspetta', en: 'The friend who waits' },
        body: {
          it: '[[franky|Franky]] chiede a Brook che cosa lo spinga ad andare avanti dopo tanti anni alla deriva. Brook gli parla di [[laboon|Lovon]], una giovane balena che la sua ciurma ha dovuto lasciare all’imbocco della Rotta Maggiore. Le hanno promesso di tornare. Franky ripete la storia a bordo della Sunny, dove alcuni Cappello di Paglia riconoscono la balena che hanno incontrato proprio lì.',
          en: '[[franky|Franky]] asks Brook what keeps him going after so many years adrift. Brook tells him about [[laboon|Laboon]], a young whale his crew had to leave behind at the entrance to the Grand Line. They promised to come back for him. Franky repeats the story aboard the Sunny, where several of the Straw Hats recognise the whale they met there.',
        },
      },
    },
    {
      episode: 362,
      chapter: 467,
      value: {
        title: { it: 'L’ombra che torna a casa', en: 'The shadow comes home' },
        body: {
          it: 'Nel laboratorio di [[hogback|Hogback]], Brook sfida [[ryuma|Ryuma]], lo zombie samurai che porta la sua stessa ombra rubata, e perde di nuovo: Ryuma conosce ogni suo trucco, lo umilia colpo su colpo e sta per tagliargli via l’afro come trofeo finale quando un tremore della nave gli fa perdere la presa. [[roronoa-zoro|Zoro]] arriva, blocca il colpo diretto a Brook e prende il suo posto nel duello promettendo di riprendersi la spada del morto. Quando Zoro lo sconfigge sul tetto, Ryuma lascia che l’ombra se ne vada: torna a incastrarsi in Brook mentre il corpo che l’aveva portata brucia in cenere.',
          en: 'In [[hogback|Hogback]]’s laboratory, Brook challenges [[ryuma|Ryuma]], the samurai zombie carrying his own stolen shadow, and loses again: Ryuma knows every one of his tricks, humiliates him blow after blow, and is about to cut off his afro as a final trophy when a tremor through the ship makes him lose his grip. [[roronoa-zoro|Zoro]] arrives, blocks the strike meant for Brook and takes his place in the duel, promising to win back the dead man’s sword. When Zoro defeats him on the roof, Ryuma lets the shadow go: it slots back into Brook as the body that carried it burns to ash.',
        },
      },
    },
    {
      episode: 380,
      value: {
        title: {
          it: 'Cantacela un’ultima volta',
          en: 'Play it for us one last time',
        },
        body: {
          it: 'Cinquant’anni prima, il capitano [[yorki|Yooki]] e altri dieci Pirati di Rumbar si ammalano di un male che il loro medico non sa curare. Per non contagiare il resto della ciurma, Yooki ordina ai sani di prendere una nuova nave e decide di attraversare la Cintura della Calma con i malati, verso una morte quasi certa. Prima di separarsi, tiene la mano di Brook e gli chiede una cosa sola: che la loro nave parta al suono della loro canzone preferita. Brook imbraccia il violino e suona Binks’ Sake mentre il capitano si allontana per sempre, ridendo fino all’ultimo.',
          en: 'Fifty years earlier, Captain [[yorki|Yorki]] and ten other Rumbar Pirates fall ill with a disease their own doctor cannot cure. To spare the rest of the crew, Yorki orders the healthy ones to take a new ship and decides to cross the Calm Belt with the sick, toward an almost certain death. Before they part, he takes Brook’s hand and asks for only one thing: that their ship set off to the sound of their favorite song. Brook picks up his violin and plays Binks’ Sake as the captain sails away for good, laughing until the very end.',
        },
      },
    },
    {
      episode: 381,
      value: {
        title: { it: 'La canzone per Lovon', en: 'The song for Laboon' },
        body: {
          it: 'Prima di morire, Brook era il musicista dei Pirati di Rumbar. La ciurma aveva promesso a una balena di nome [[laboon|Lovon]] che sarebbe tornata, ma il veleno e le battaglie li hanno presi uno dopo l’altro. Grazie al suo frutto Brook torna alla nave quando è ormai ossa, conserva l’ultima registrazione di Binks’ Sake e scopre che Lovon aspetta ancora. Quando [[monkey-d-luffy|Rufy]] gli offre un posto, sale a bordo: vuole portare quella canzone alla balena.',
          en: 'Before he died, Brook was the musician of the Rumbar Pirates. The crew promised a whale called [[laboon|Laboon]] that they would return, but poison and battle took them one by one. Thanks to his fruit Brook returns to the ship when he is already bones, keeps their final recording of Binks’ Sake, and learns that Laboon is still waiting. When [[monkey-d-luffy|Luffy]] offers him a place, he boards: he wants to carry that song to the whale.',
        },
      },
    },
    {
      episode: 421,
      value: {
        title: {
          it: 'Il demonio di Harahettania',
          en: 'The demon of Harahettania',
        },
        body: {
          it: 'Separato dalla ciurma dall’attacco di [[bartholomew-kuma|Orso]], Brook precipita su Namakura, nella povera Harahettania, proprio al centro di un rito: una setta sta evocando Satana per vendicarsi della Tribù dei Bracci Lunghi. Quando lo scheletro atterra tra loro, i fedeli non hanno dubbi: il demone è arrivato. Brook pensa solo a ritrovare la ciurma, finché una ragazza spaventata non attira il suo sguardo e lui le chiede di vedere le sue mutandine. Per paura che il demone torni da dove è venuto, l’intera setta gliele porta, uomini compresi, e Brook resta di sasso.',
          en: 'Blown away from the crew by [[bartholomew-kuma|Kuma]]’s attack, Brook crashes onto Namakura, in the poor land of Harahettania, right in the middle of a ritual: a cult is summoning Satan for revenge against the Longarm Tribe. When the skeleton lands among them, the faithful have no doubt: the demon has arrived. Brook only wants to find his crew again, until a frightened girl catches his eye and he asks to see her panties. Afraid the demon will go back where he came from, the whole cult brings him theirs, men included, and Brook is left stunned.',
        },
      },
    },
    {
      episode: 515,
      value: {
        title: { it: 'Una canzone dalla gabbia', en: 'A song from the cage' },
        body: {
          it: 'Separato dalla ciurma, Brook cade sull’isola di Namakura in mezzo a una setta che lo prende per il demone che stava evocando, e lui la aiuta. Poi la Tribù dei Bracci Lunghi lo rapisce e lo espone in gabbia come attrazione da baraccone nel regno di Tehna Gehna. È da quella gabbia che legge il giornale con il messaggio di [[monkey-d-luffy|Rufy]]: non devono ritrovarsi subito, devono diventare più forti. Brook accetta le sbarre, prende il violino e canta una canzone nuova. Per due anni, la promessa a [[laboon|Lovon]] aspetterà.',
          en: 'Separated from the crew, Brook falls onto the island of Namakura among a cult that takes him for the demon it was summoning, and he helps them. Then the Longarm Tribe kidnaps him and puts him on show in a cage as a sideshow freak in the kingdom of Tehna Gehna. It is from that cage that he reads the newspaper carrying [[monkey-d-luffy|Luffy]]’s message: they must not meet again yet, they must become stronger. Brook accepts the bars, picks up his violin and sings a new song. For two years, the promise to [[laboon|Laboon]] will wait.',
        },
      },
    },
    {
      episode: 517,
      value: {
        title: { it: 'Il Soul King', en: 'The Soul King' },
        body: {
          it: 'Due anni dopo essere stato messo in mostra come fenomeno da baraccone, Brook è un fenomeno di tutt’altro genere: la Tribù dei Bracci Lunghi che lo aveva rapito ora lavora per lui, come manager di un tour mondiale che lo ha reso una rockstar. Il pubblico lo acclama come il Soul King, chitarra a forma di squalo, occhiali da sole e mantello di piume. Sceglie l’Arcipelago Sabaody come ultima tappa del tour: è lì che, due anni prima, la ciurma si era dispersa, ed è lì che il musicista scheletro conta di ritrovarla.',
          en: 'Two years after being put on display as a sideshow freak, Brook has become a very different kind of attraction: the Longarm Tribe that once kidnapped him now works for him, managing a world tour that has turned him into a rock star. Crowds cheer him as the Soul King, shark-shaped guitar, sunglasses and a feather boa. He picks the Sabaody Archipelago as his tour’s final stop: it is where, two years earlier, the crew was scattered, and where the skeleton musician expects to find them again.',
        },
      },
    },
    {
      episode: 566,
      value: {
        title: { it: 'L’anima, non le ossa', en: 'The soul, not the bones' },
        body: {
          it: 'Nel duello contro [[zeo|Zeo]], la catena del fish-man gli stacca di netto la testa, ma il cranio di Brook torna a incastrarsi da solo: a tenerlo in piedi non sono ossa né muscoli, spiega, ma la sua anima, l’unica cosa che il suo frutto lascia restare in questo mondo. Due anni di allenamento gli hanno insegnato la vera natura di quel potere: può riversare l’energia dell’anima in un oggetto, e la fa scorrere nella lama finché non diventa gelida come l’aldilà. Con un solo fendente attraversa lo spazio in cui Zeo giura di poterlo stritolare, e lo abbatte gelandogli il sangue nelle vene.',
          en: 'In his duel against [[zeo|Zeo]], the fish-man’s chain snaps his head clean off, but Brook’s skull locks itself back onto his spine: what keeps him standing, he explains, is neither bone nor muscle but his soul, the one thing his fruit lets remain in this world. Two years of training have taught him the true nature of that power: he can pour his soul’s energy into an object, and he pours it into his blade until it turns as cold as the underworld. With a single stroke he crosses the space Zeo swears will crush him, and cuts him down, freezing the blood in his veins.',
        },
      },
    },
    {
      episode: 653,
      value: {
        title: {
          it: 'Il quadro che aveva una spada',
          en: 'The painting with a sword',
        },
        body: {
          it: '[[jora|Jora]] sale sulla Thousand Sunny e trasforma la nave, [[nami|Nami]], [[tony-tony-chopper|Chopper]] e Brook stesso in arte astratta. Brook sta al gioco: loda il suo lavoro, si offre come assistente e chiede soltanto che al suo strumento e alla sua lama venga ridata la forma giusta, per poter suonare accanto a lei. Lei glieli rimette a posto. Lui la abbatte con un colpo solo, e la nave, la ciurma e tutto quello che aveva dipinto tornano com’erano in un istante. Quando lei si fa quadro di se stessa per un ultimo attacco, Nami la butta giù.',
          en: '[[jora|Jora]] boards the Thousand Sunny and turns the ship, [[nami|Nami]], [[tony-tony-chopper|Chopper]] and Brook himself into abstract art. Brook plays along: he praises her work, offers himself as her assistant, and asks only that his instrument and his blade be given their proper shapes back so that he can play alongside her. She restores them. He cuts her down with a single stroke, and the ship, the crew and everything else she had painted come back at once. When she makes a painting of herself for one last attack, Nami knocks her down.',
        },
      },
    },
    {
      episode: 820,
      chapter: 853,
      value: {
        title: { it: 'Nelle mani di Big Mom', en: 'In Big Mom’s hands' },
        body: {
          it: 'Brook è entrato nella Stanza del Tesoro per copiare i Poneglyph di [[charlotte-linlin|Big Mom]], e lei lo ha trovato lì. Lui si è rialzato più volte sotto i colpi dei suoi homie, il sole [[prometheus|Prometheus]] e la nuvola [[zeus|Zeus]], ma non può batterli, e Big Mom lo cattura. I soldati degli scacchi frugano tra i suoi vestiti e riferiscono che non ha rubato niente. Big Mom, di buon umore, si complimenta con lui per come ha affrontato i suoi soldati e lo coccola come un animaletto.',
          en: 'Brook has got into the Room of Treasure to copy [[charlotte-linlin|Big Mom]]’s Poneglyphs, and she has found him there. He has got up again and again under the blows of her homies, the sun [[prometheus|Prometheus]] and the cloud [[zeus|Zeus]], but he cannot beat them, and Big Mom captures him. The chess soldiers go through his clothes and report that he has stolen nothing. Big Mom, in a good mood, praises him for the way he handled her soldiers and pets him like an animal of hers.',
        },
      },
    },
    {
      episode: 823,
      chapter: 855,
      value: {
        title: { it: 'Il sosia di Brook', en: 'Brook’s double' },
        body: {
          it: 'Da uno specchio [[nami|Nami]], [[tony-tony-chopper|Chopper]], [[carrot|Carrot]], [[pedro|Pedro]] e [[jinbe|Jinbe]] vedono Brook tra le braccia di [[charlotte-linlin|Big Mom]], che dorme. Per sostituirlo preparano un sosia: uno scheletro della sala delle esecuzioni, con delle alghe al posto dei capelli. Chopper, Carrot e Pedro ci provano uno dopo l’altro, e ognuno deve tornare indietro di corsa. Poi Nami raggiunge Brook e lo sveglia. Lui vede il sosia e urla, Big Mom scaglia contro di loro [[prometheus|Prometheus]], e Jinbe riporta tutti e due nel Mirro-World appena in tempo.',
          en: 'Through a mirror [[nami|Nami]], [[tony-tony-chopper|Chopper]], [[carrot|Carrot]], [[pedro|Pedro]] and [[jinbe|Jinbe]] see Brook in the arms of [[charlotte-linlin|Big Mom]], who is asleep. They make a double to take his place: a skeleton from the execution room, with seaweed for hair. Chopper, Carrot and Pedro try one after another, and each has to run back. Then Nami reaches Brook and wakes him. He sees the double and screams, Big Mom hurls [[prometheus|Prometheus]] at them, and Jinbe gets them both back into the Mirro-World just in time.',
        },
      },
    },
    {
      episode: 827,
      value: {
        title: { it: 'Una copia nel cranio', en: 'A copy in his skull' },
        body: {
          it: 'Nel castello di Whole Cake Island Brook affronta una forza che non può battere: [[charlotte-linlin|Big Mom]] lo sopraffà, lo perquisisce e, non trovando nulla, decide di tenerlo come animale da compagnia. Lui sopporta, e resta galante. Il vero scopo era un altro: entrare nella stanza del Road Poneglyph e copiarne il testo per [[monkey-d-luffy|Rufy]]. Quando la ciurma si ricompone, Brook tira fuori dal cranio i fogli che nessuno aveva trovato. Per una volta, il musicista ha battuto un’Imperatrice in casa sua.',
          en: 'In Whole Cake Island’s castle Brook faces a force he cannot beat: [[charlotte-linlin|Big Mom]] overpowers him, searches him and, finding nothing, decides to keep him as her pet. He endures it, and stays gallant. His real purpose was different: enter the Road Poneglyph room and copy its text for [[monkey-d-luffy|Luffy]]. When the crew comes back together, Brook pulls out of his skull the rubbings nobody had found. For once, the musician has beaten an Emperor in her own house.',
        },
      },
    },
    {
      episode: 834,
      value: {
        title: {
          it: 'Il quadro che spezza Big Mom',
          en: 'The portrait that breaks Big Mom',
        },
        body: {
          it: 'Travestito tra gli invitati al matrimonio, Brook individua un vecchio ritratto che [[charlotte-linlin|Big Mom]] custodisce come una reliquia: il volto di una donna del suo passato, mai nominata. Senza esitare lo riduce in pezzi. Big Mom vacilla, colta da un panico che nessuno sa spiegare, come se quell’immagine tenesse a bada qualcosa di più vecchio della sua rabbia. Poi Brook si toglie la maschera. Lei lo riconosce, e il terrore si trasforma in furia: invece di urlare, si scaglia contro gli ospiti del banchetto, e la festa si rovescia in battaglia.',
          en: 'Disguised among the wedding guests, Brook finds an old portrait [[charlotte-linlin|Big Mom]] keeps like a relic: the face of a woman from her past, never named. Without hesitation he smashes it to pieces. Big Mom staggers, gripped by a panic no one can explain, as though that image were holding back something older than her rage. Then Brook pulls off his mask. She recognizes him, and the terror turns to fury: instead of screaming, she turns on the wedding guests, and the banquet collapses into battle.',
        },
      },
    },
    {
      episode: 929,
      value: {
        title: {
          it: 'Un Poneglyph, ma non rosso',
          en: 'A Poneglyph, but not a red one',
        },
        body: {
          it: 'Mentre [[nico-robin|Robin]] si confonde tra le geishe al banchetto dello shogun, Brook lascia il corpo e attraversa come anima i muri della residenza di [[kurozumi-orochi|Orochi]]. Dietro una porta stranamente rinforzata trova la pietra che Robin sta cercando: un Poneglyph. Poi i ninja scoprono Robin, e lui fluttua nella sala del banchetto per spaventarli nei panni di un fantasma, finché non si accorgono che non attacca mai davvero. Il fulmine di [[zeus|Zeus]], liberato da [[nami|Nami]], si abbatte sullo shogun, e in una baita innevata lontano dalla capitale Brook racconta la sua scoperta: un Poneglyph, sì, ma non di quelli rossi.',
          en: 'While [[nico-robin|Robin]] passes as a geisha at the shogun’s banquet, Brook leaves his body behind and drifts through the walls of [[kurozumi-orochi|Orochi]]’s mansion as a soul. Behind a strangely reinforced door he finds the stone Robin is looking for: a Poneglyph. Then the ninjas expose Robin, and he floats into the banquet hall to terrify them as a ghost, until they notice he never actually attacks. [[zeus|Zeus]], let loose by [[nami|Nami]], brings a thunderbolt down on the shogun, and in a snowy cottage far from the capital Brook reports his find: a Poneglyph, yes, but not one of the red ones.',
        },
      },
    },
    {
      episode: 998,
      chapter: 989,
      value: {
        title: { it: 'Zeus tagliato in due', en: 'Zeus cut in two' },
        body: {
          it: 'A Onigashima [[charlotte-linlin|Big Mom]] non ha dimenticato chi le ha fatto a pezzi l’unico ritratto al matrimonio, né chi le ha rovinato la torta. [[nami|Nami]] sta scappando con [[zeus|Zeus]], la nuvola del tuono che ha lasciato l’Imperatrice per lei, quando Big Mom si accorge che manca e lo riacciuffa. In quel momento [[franky|Franky]] irrompe sulla sua moto con Brook, i due che cantano a squarciagola, e le passa sopra la faccia, gettandola a terra. Brook salta giù, e la sua spada taglia Zeus in due. Nami, che già temeva di perdere la sua nuvola, si ritrova accanto due compagni appena in tempo.',
          en: 'On Onigashima [[charlotte-linlin|Big Mom]] has not forgotten who smashed her only portrait at the wedding, or who ruined her cake. [[nami|Nami]] is running off with [[zeus|Zeus]], the thundercloud who left the Emperor for her, when Big Mom notices him missing and snatches him back. At that moment [[franky|Franky]] roars in on his motorcycle with Brook, the two of them singing at the top of their lungs, and drives right over her face, knocking her flat. Brook leaps off, and his sword cuts Zeus in two. Nami, who was about to lose her cloud, finds two crewmates beside her just in time.',
        },
      },
    },
  ],
  'gecko-moria': [
    {
      episode: 349,
      chapter: 455,
      value: {
        title: {
          it: 'Il nome che fa tremare Thriller Bark',
          en: 'The name that makes Thriller Bark tremble',
        },
        body: {
          it: 'Nella foresta di Thriller Bark, un vecchio zombie senza più la propria ombra ferma la ciurma di [[monkey-d-luffy|Rufy]] e li implora di sconfiggere chi gliel’ha rubata prima che tocchi a loro: Moria, un membro della Flotta dei Sette che ruba le ombre ai vivi e le cuce sui cadaveri, condannando chi ne resta privo a bruciare al primo sole. Poco dopo la ciurma scopre che l’isola su cui camminano non è terra ma una nave enorme, con l’albero maestro come dimora del suo padrone. Quella notte Moria si sveglia da un sonno di quattro giorni. Più tardi, quella stessa notte, quando i suoi tre ufficiali si radunano davanti a lui con Rufy catturato, lo si vede finalmente per intero: un gigante pallido, con due corna e un sorriso pieno di denti aguzzi.',
          en: 'In the Thriller Bark forest, an old zombie with no shadow of his own stops [[monkey-d-luffy|Luffy]]’s crew and begs them to defeat whoever took it before it’s their turn: Moria, a Warlord of the Sea who steals the shadows of the living and sews them onto corpses, leaving whoever is left without one to burn at first sunlight. Soon after, the crew discovers the island they are walking on is no island at all but an enormous ship, its mainmast the home of its master. That night Moria wakes from a four-day sleep. Later that night, when his three officers gather before him with Luffy captured, he is finally seen whole: a pale giant with two horns and a grin full of pointed teeth.',
        },
      },
    },
    {
      episode: 350,
      chapter: 456,
      value: {
        title: {
          it: 'Re dei Pirati senza alzare un dito',
          en: 'Pirate King without lifting a finger',
        },
        body: {
          it: 'Moria stacca l’ombra di [[monkey-d-luffy|Rufy]] con le sue forbici mentre uno dei fantasmi di [[perona|Perona]] lo tiene troppo abbattuto per reagire, e la solleva come un trofeo: un’ombra così forte, dice, lo avvicina al trono di Re dei Pirati e gli avrebbe risparmiato la sua peggior sconfitta nel New World, se l’avesse già avuta allora. Non ha bisogno di combattere lui stesso: gli basta rubare la forza degli altri e cucirla su un esercito di morti che ubbidiscono senza fare domande. Porta l’ombra fino al congelatore dove tiene il cadavere più grande che possiede, pronto a dargli un corpo nuovo.',
          en: 'Moria cuts off [[monkey-d-luffy|Luffy]]’s shadow with his scissors while one of [[perona|Perona]]’s ghosts keeps him too dejected to fight back, and lifts it like a trophy: a shadow this strong, he says, brings him closer to the throne of Pirate King, and would have spared him his worst defeat in the New World, had he owned it back then. He doesn’t need to fight himself; it’s enough to steal other people’s strength and sew it onto an army of the dead who obey without asking questions. He carries the shadow down to the freezer holding the largest corpse he owns, ready to give it a new body.',
        },
      },
    },
    {
      episode: 371,
      chapter: 477,
      value: {
        title: { it: 'Kage Kakumei', en: 'Kage Kakumei' },
        body: {
          it: 'Dentro lo stomaco di [[oars|Ozu]], seduto al posto di comando, Moria rivela ai fratelli di paglia la vera natura del suo potere: Kage Kakumei, la capacità di rimodellare l’ombra dentro il gigante e con essa il suo stesso corpo, allungandogli le braccia come gomma o gonfiandolo a piacere. Quando [[nico-robin|Robin]] riesce a immobilizzarlo con le sue braccia fiorite, Moria ammette che fa male, ma non si ferma: fa emergere Doppelman dall’ombra di Ozu e le stacca l’ombra a sua volta con le forbici, restando poi senza uno zombie in cui infilarla.',
          en: 'Inside [[oars|Oars]]’s stomach, seated at the controls, Moria reveals to the straw-hatted crew the true nature of his power: Kage Kakumei, the ability to reshape the giant’s shadow and, through it, his own body, stretching his arms like rubber or swelling him at will. When [[nico-robin|Robin]] manages to pin him down with her flowering arms, Moria admits it hurts, but doesn’t stop: he makes Doppelman rise from Oars’s shadow and cuts off her shadow too with his scissors, left with no zombie to put it into.',
        },
      },
    },
    {
      episode: 374,
      chapter: 482,
      value: {
        title: {
          it: 'Mille ombre, un solo pugno',
          en: 'A thousand shadows, one punch',
        },
        body: {
          it: 'Dopo che [[monkey-d-luffy|Rufy]] abbatte [[oars|Ozu]] spezzandogli la spina dorsale, Moria emerge dal suo interno e si rifiuta di arrendersi: attiva Shadow’s Asgard, strappa via le ombre di mille zombie e le prende su di sé, gonfiandosi in una forma enorme e deforme. Rufy lo travolge comunque con la velocità del Gear Second e la mole del Gear Third, e Moria, incapace di controllare tutte quelle ombre insieme, comincia a vomitarle una dopo l’altra a ogni colpo. Stretto contro l’albero maestro che crolla su di lui, sviene mentre le ombre rubate tornano finalmente libere.',
          en: 'After [[monkey-d-luffy|Luffy]] brings down [[oars|Oars]] by shattering his spine, Moria emerges from inside him and refuses to give up: he activates Shadow’s Asgard, tears the shadows off a thousand zombies and takes them into himself, swelling into an enormous, misshapen form. Luffy overwhelms him anyway with Gear Second’s speed and Gear Third’s bulk, and Moria, unable to control all those shadows at once, starts spitting them up one after another with every hit. Pinned against the mainmast as it topples onto him, he passes out as the stolen shadows are finally set free.',
        },
      },
    },
    {
      episode: 468,
      chapter: 559,
      value: {
        title: { it: 'Un solo colpo di Jinbe', en: 'One blow from Jinbe' },
        body: {
          it: 'A Marineford, Moria vede [[monkey-d-luffy|Rufy]] cadere dal cielo insieme agli evasi di Impel Down e cerca di rianimare il corpo di un gigante caduto con la sua stessa ombra, ma [[jinbe|Jinbe]] disperde i suoi zombie con un getto d’acqua salata prima che possa riuscirci. Moria allora sceglie di combattere di persona: assorbe altre ombre per farsi più forte e si lancia contro il Cavaliere del Mare. Basta un solo colpo di Jinbe a stenderlo, e Moria resta a terra mentre la guerra intorno a lui continua senza di lui.',
          en: 'At Marineford, Moria watches [[monkey-d-luffy|Luffy]] fall from the sky with the Impel Down escapees and tries to reanimate a fallen giant’s corpse with his own shadow, but [[jinbe|Jinbe]] scatters his zombies with a blast of salt water before he can. Moria decides to fight in person instead: he absorbs more shadows to make himself stronger and charges at the Knight of the Sea. It takes only one blow from Jinbe to put him down, and Moria stays on the ground while the war rages on without him.',
        },
      },
    },
    {
      episode: 1156,
      chapter: 1126,
      value: {
        title: { it: 'Libero da Hachinosu', en: 'Free from Hachinosu' },
        body: {
          it: 'Anni dopo aver perso il titolo di Signore della Guerra, Moria finisce rinchiuso nella prigione di Hachinosu. Poco prima che i Marine la assaltino, [[perona|Perona]] si infiltra e libera [[koby|Koby]] in cambio del suo aiuto per far evadere anche lui. Il piano funziona: quando [[avalo-pizarro|Pizarro]] lo conferma a [[marshall-d-teach|Barbanera]], è ormai certo che Moria è di nuovo un uomo libero, uscito da una prigione che avrebbe dovuto tenerlo per sempre grazie all’aiuto di una vecchia sottoposta e di un marine che non aveva mai incontrato prima.',
          en: 'Years after losing his Warlord title, Moria ends up locked away in the Hachinosu prison. Shortly before the Marines raid it, [[perona|Perona]] sneaks in and frees [[koby|Koby]] in exchange for his help getting Moria out too. The plan works: when [[avalo-pizarro|Pizarro]] confirms it to [[marshall-d-teach|Blackbeard]], it is certain that Moria is a free man again, out of a prison that was meant to hold him forever, thanks to a former subordinate and a Marine he had never met before.',
        },
      },
    },
  ],
  'hildon': [
    {
      episode: 339,
      value: {
        title: { it: 'Una voce alle spalle', en: 'A voice from behind' },
        body: {
          it: 'Dopo essere scappati da [[cerberus-thriller-bark|Cerbero]] ed essersi nascosti su un albero, [[nami|Nami]], [[usopp|Usop]] e [[tony-tony-chopper|Chopper]] sentono una voce alle loro spalle. Un uomo dall’aspetto di vampiro, appeso a testa in giù a un ramo, si presenta: si chiama Hildon. Li ha visti inseguiti, dice, e li ha seguiti di nascosto per proteggerli in caso di pericolo. Con il calare della notte la foresta diventerà pericolosa: forse farebbero meglio a salire sulla sua carrozza e a farsi portare alla villa di un famoso dottore. Quando Hildon ne pronuncia il nome, Chopper sobbalza.',
          en: 'After running from [[cerberus-thriller-bark|Cerberus]] and hiding up a tree, [[nami|Nami]], [[usopp|Usopp]] and [[tony-tony-chopper|Chopper]] hear a voice behind them. A vampire-looking man is hanging upside down from a branch, and he introduces himself as Hildon. He saw them being chased, he says, and followed them in secret to protect them in case of trouble. With night falling, the forest will soon turn dangerous: perhaps they had better ride in his carriage to the mansion of a famous doctor. When Hildon says the doctor’s name, Chopper jumps in shock.',
        },
      },
    },
    {
      episode: 340,
      chapter: 452,
      value: {
        title: {
          it: 'La carrozza nel cimitero',
          en: 'The carriage in the graveyard',
        },
        body: {
          it: 'In carrozza, [[tony-tony-chopper|Chopper]] chiede se potrà davvero incontrare il dottor [[hogback|Hogback]], e Hildon gli assicura che il celebre chirurgo vive proprio nella villa. Poi [[nami|Nami]] guarda dal finestrino e urla: un leone con la faccia di un uomo, e una foresta piena di creature strane che spariscono appena si sbatte le palpebre. Sono solo illusioni della nebbia, dice Hildon. Quando i tre decidono di tornare indietro, lui li prega di aspettare dentro mentre parla con il cocchiere. Passano alcuni minuti. [[usopp|Usop]] si affaccia: fuori non c’è nessuno, e la carrozza è ferma in mezzo a un cimitero, dove i morti cominciano a uscire dalla terra.',
          en: 'In the carriage, [[tony-tony-chopper|Chopper]] asks whether he can really meet Dr. [[hogback|Hogback]], and Hildon assures him the famous surgeon lives in the mansion. Then [[nami|Nami]] looks out of the window and screams: a lion with a man’s face, and a forest full of strange creatures that are gone the moment anyone blinks. Only illusions made by the fog, Hildon says. When the three decide to turn back, he tells them to wait inside while he speaks to the driver. Minutes pass. [[usopp|Usopp]] looks out: there is nobody there, and the carriage stands in the middle of a graveyard, where the dead are starting to rise from the earth.',
        },
      },
    },
    {
      episode: 341,
      chapter: 447,
      value: {
        title: {
          it: 'Appeso al lampadario',
          en: 'Hanging from the chandelier',
        },
        body: {
          it: 'Di ritorno dal bagno, [[nami|Nami]], [[usopp|Usop]] e [[tony-tony-chopper|Chopper]] entrano nella sala da pranzo buia; le luci si accendono, e Hildon è lì, appeso a testa in giù al lampadario. Il dottore e la sua cameriera sono già andati a dormire, dice. Usop è furioso per essere stato abbandonato nel cimitero; Hildon si scusa e si offre di accompagnarli nelle loro stanze, ma Nami e Usop non credono più a una sola parola e annunciano che se ne vanno. Una voce da un ritratto lo prende in giro per il rifiuto, e tutta la stanza si anima intorno a loro.',
          en: 'Back from the bath, [[nami|Nami]], [[usopp|Usopp]] and [[tony-tony-chopper|Chopper]] walk into the dark dining room; the lights come on, and there is Hildon, hanging upside down from the chandelier. The doctor and his maid have already gone to bed, he says. Usopp is furious at being left in the graveyard; Hildon apologises and offers to guide them to their rooms, but Nami and Usopp no longer believe a word he says and announce that they are leaving. A voice from a portrait mocks him for being turned down, and the whole room comes to life around them.',
        },
      },
    },
    {
      episode: 348,
      value: {
        title: {
          it: 'Il messaggero del padrone',
          en: 'The master’s messenger',
        },
        body: {
          it: 'Mentre [[perona|Perona]] svuota la Thousand Sunny di quel poco che contiene, Hildon arriva in volo con un messaggio: Moria convoca una riunione. Porta l’avviso anche ad [[absalom|Absalom]], e con l’avviso una notizia che preoccupa entrambi: [[brook|Brook]] è sull’isola, e nessuno lo tiene d’occhio. Nessuno di loro sa che [[nami|Nami]], [[usopp|Usop]] e [[tony-tony-chopper|Chopper]] sono nascosti dentro [[kumashi|Kumacy]], lì accanto, e ascoltano ogni parola.',
          en: 'While [[perona|Perona]] empties the Thousand Sunny of what little it holds, Hildon flies in with a message: Moria is calling a meeting. He brings the summons to [[absalom|Absalom]] too, and with it a piece of news that worries them both: [[brook|Brook]] is on the island, and on the loose. None of them knows that [[nami|Nami]], [[usopp|Usopp]] and [[tony-tony-chopper|Chopper]] are hidden inside [[kumashi|Kumashi]], standing right beside them, listening to every word.',
        },
      },
    },
  ],
  'cerberus-thriller-bark': [
    {
      episode: 339,
      value: {
        title: { it: 'Il cane dell’inferno', en: 'The hound of hell' },
        body: {
          it: 'Andati a sbattere contro l’argine nella nebbia, [[nami|Nami]], [[usopp|Usop]] e [[tony-tony-chopper|Chopper]] finiscono in un fossato profondissimo tra il mare e l’isola, il fondo coperto di teschi e ossa. Dal buio spunta un cane a tre teste, e Chopper grida che dev’essere Cerbero, il cane da guardia dell’inferno. La bestia li insegue lungo il fossato; Chopper si accorge che una delle tre teste è di volpe, non di cane, e questo la fa infuriare ancora di più. In cima a una grande scalinata, nella foresta, bastano una stella fumogena di Usop e un albero per seminarla: con tutte quelle teste, ha un pessimo fiuto.',
          en: 'Crashing into the embankment in the fog, [[nami|Nami]], [[usopp|Usopp]] and [[tony-tony-chopper|Chopper]] tumble into a very deep ditch between the sea and the island, its floor covered in skulls and bones. Out of the dark comes a three-headed dog, and Chopper cries that it must be Cerberus, the guard dog of hell. The beast chases them along the ditch; Chopper notices that one of the three heads is a fox’s, not a dog’s, which only makes it angrier. At the top of a great staircase, in the forest, a smoke star from Usopp and a tree are enough to lose it: for all those heads, its nose is poor.',
        },
      },
    },
    {
      episode: 341,
      chapter: 447,
      value: {
        title: { it: 'Addomesticato con un pugno', en: 'Tamed with a punch' },
        body: {
          it: 'Il resto della ciurma sbarca sull’isola e trova Cerbero ai piedi della scalinata. Prova a fare paura, ma [[monkey-d-luffy|Rufy]] si lecca le labbra, [[sanji|Sanji]] si chiede se sia buono da mangiare, e la bestia perde coraggio. Rufy vuole addomesticarlo: gli si avvicina per accarezzarlo, e tutte e tre le teste lo azzannano. Lui gli dice con calma di mollare la presa, poi lo scaraventa contro la parete con un pugno. Da quel momento Cerbero cammina a testa bassa e porta Rufy attraverso la foresta, mentre [[nico-robin|Robin]] prova pena per lui e Sanji si domanda chi possa aver fabbricato una cosa simile.',
          en: 'The rest of the crew set foot on the island and find Cerberus at the foot of the staircase. It tries to be frightening, but [[monkey-d-luffy|Luffy]] licks his lips, [[sanji|Sanji]] wonders whether it is any good to eat, and the beast loses its nerve. Luffy wants to tame it: he walks up to pet it, and all three heads bite down on him. He tells it calmly to let go, then punches it into the wall. From then on Cerberus walks with its heads held low and carries Luffy through the forest, while [[nico-robin|Robin]] feels sorry for it and Sanji wonders who could have built such a thing.',
        },
      },
    },
  ],
  'buhichuck': [
    {
      episode: 341,
      value: {
        title: { it: 'Il trofeo sulla parete', en: 'The trophy on the wall' },
        body: {
          it: 'Nella sala da pranzo buia, [[nami|Nami]], [[usopp|Usop]] e [[tony-tony-chopper|Chopper]] rifiutano l’offerta di [[hildon|Hildon]] di accompagnarli nelle stanze, e la sala si anima: una donna esce dal suo ritratto e afferra Chopper, e la testa di maiale appesa alla parete comincia a parlare. È Grunfchuck, e annuncia di essere il capo degli zombie di quella stanza. Lancia contro Usop una delle spade appese sotto di lui, lo manca e colpisce il tappeto di pelle d’orso, che si alza dando la colpa a Usop. Usop risponde a colpi di candele, dà fuoco agli zombie e i tre scappano, ma trovano la porta chiusa a chiave.',
          en: 'In the dark dining room, [[nami|Nami]], [[usopp|Usopp]] and [[tony-tony-chopper|Chopper]] turn down [[hildon|Hildon]]’s offer to guide them to their rooms, and the room comes alive: a woman climbs out of her portrait and grabs Chopper, and the pig’s head mounted on the wall begins to talk. It is Buhichuck, and he announces that he is the leader of the zombies in this room. He throws one of the swords hanging beneath him at Usopp, misses, and hits the bear-skin rug, which rises up blaming Usopp. Usopp answers with candles, sets the zombies alight and the three run, only to find the door locked.',
        },
      },
    },
    {
      episode: 344,
      chapter: 450,
      value: {
        title: { it: 'Una guida per la villa', en: 'A guide to the mansion' },
        body: {
          it: '[[monkey-d-luffy|Rufy]], [[roronoa-zoro|Zoro]], [[sanji|Sanji]], [[nico-robin|Robin]] e [[franky|Franky]] entrano nella villa cercando Moria, e la stessa sala tende loro la sua sorpresa: Grunfchuck ride del loro coraggio e scatena contro di loro i ritratti e il tappeto d’orso. Durano pochi istanti; Rufy mette fuori combattimento il tappeto, e Grunfchuck resta solo sulla sua parete, sconvolto. Messo alle strette, giura che i tre compagni scomparsi dormono tranquilli al piano di sopra. Poi Franky si accorge che anche Sanji è sparito, e Robin decide che il maiale farà loro da guida per la villa.',
          en: '[[monkey-d-luffy|Luffy]], [[roronoa-zoro|Zoro]], [[sanji|Sanji]], [[nico-robin|Robin]] and [[franky|Franky]] walk into the mansion looking for Moria, and the same room springs its surprise: Buhichuck laughs at their nerve and sends the portraits and the bear rug at them. They last a few moments; Luffy knocks the rug out, and Buhichuck is left alone on his wall, in shock. Cornered, he swears the three missing crewmates are sleeping safely upstairs. Then Franky notices that Sanji has vanished too, and Robin decides the pig will serve as their guide to the mansion.',
        },
      },
    },
    {
      episode: 346,
      value: {
        title: { it: 'La parete che si chiude', en: 'The wall that closes' },
        body: {
          it: 'Portato in giro come guida, Grunfchuck continua a ridere e a giurare di non sapere nulla, mentre dopo [[sanji|Sanji]] sparisce anche [[roronoa-zoro|Zoro]]. Conduce [[monkey-d-luffy|Rufy]], [[nico-robin|Robin]] e [[franky|Franky]] in una sala che sembra un’arena, dove un cavaliere in armatura si lancia su Franky: è un general zombie. Mentre combattono, Grunfchuck si vanta che i general zombie reggono molti più colpi degli altri; poi una parete si chiude alle sue spalle e lui sparisce, lasciando i tre davanti a un intero plotone di zombie corazzati.',
          en: 'Carried around as a guide, Buhichuck keeps laughing and swearing he knows nothing, while after [[sanji|Sanji]], [[roronoa-zoro|Zoro]] vanishes from the group too. He leads [[monkey-d-luffy|Luffy]], [[nico-robin|Robin]] and [[franky|Franky]] into a hall that looks like an arena, where a knight in armour dives at Franky: a General Zombie. While they fight, Buhichuck boasts that the General Zombies can take far more punishment than the rest; then a wall closes behind him and he is gone, leaving the three facing a whole platoon of armoured zombies.',
        },
      },
    },
  ],
  'kumashi': [
    {
      episode: 345,
      chapter: 462,
      value: {
        title: { it: 'Zitto, Kumacy', en: 'Don’t talk, Kumashi' },
        body: {
          it: 'Quando i fantasmi di [[perona|Perona]] tornano alla villa, un enorme orso di pezza le dà il bentornato, e lei gli ordina di tacere: con quell’aspetto ha una voce troppo profonda, e chi non è carino non è degno di lavorare per lei. Più tardi, nella sua stanza, gli dà gli ordini: la bara con dentro [[nami|Nami]], [[usopp|Usop]] e [[tony-tony-chopper|Chopper]], messi fuori combattimento da [[ryuma|Ryuma]], va portata nella sala da ballo, mentre lei va a svuotare la Thousand Sunny. Kumacy risponde di sì e viene sgridato per aver parlato; la saluta con un borbottio, e viene sgridato di nuovo.',
          en: 'When [[perona|Perona]]’s ghosts drift back to the mansion, a huge patchwork bear welcomes her home, and she tells him to shut up: with that look his voice is far too deep, and anyone who is not cute is not fit to work for her. Later, in her room, she gives him his orders: the coffin holding [[nami|Nami]], [[usopp|Usopp]] and [[tony-tony-chopper|Chopper]], knocked out by [[ryuma|Ryuma]], is to go to the dance hall, while she goes to empty the Thousand Sunny. Kumashi answers yes and is scolded for speaking; he waves her off with a mumble, and is scolded again.',
        },
      },
    },
    {
      episode: 349,
      chapter: 455,
      value: {
        title: {
          it: 'Tre clandestini nell’orso',
          en: 'Three stowaways in the bear',
        },
        body: {
          it: 'Per nascondersi da [[absalom|Absalom]] nelle stanze di [[perona|Perona]], [[nami|Nami]], [[usopp|Usop]] e [[tony-tony-chopper|Chopper]] trovano una cerniera sulla schiena di Kumacy e ci si infilano dentro. Lui non arriva alla cerniera, e quando Absalom passa a chiedere degli intrusi prova a spiegargli che sono proprio lì, dentro di lui; Absalom lo interrompe, e Perona lo sgrida per aver parlato. Alla riunione di [[gecko-moria|Moria]] ci riprova, e lei lo zittisce di nuovo. Da dentro l’orso, i tre guardano Moria tagliare con un paio di forbici giganti l’ombra di [[monkey-d-luffy|Rufy]].',
          en: 'Hiding from [[absalom|Absalom]] in [[perona|Perona]]’s rooms, [[nami|Nami]], [[usopp|Usopp]] and [[tony-tony-chopper|Chopper]] find a zipper on Kumashi’s back and climb inside. He cannot reach the zipper, and when Absalom comes asking after the intruders he tries to explain that they are right there, inside him; Absalom talks over him, and Perona scolds him for speaking. At [[gecko-moria|Moria]]’s meeting he tries once more, and she shushes him again. From inside the bear, the three watch Moria cut [[monkey-d-luffy|Luffy]]’s shadow off with a giant pair of scissors.',
        },
      },
    },
    {
      episode: 360,
      chapter: 465,
      value: {
        title: { it: 'Sale in bocca', en: 'Salt in the mouth' },
        body: {
          it: 'Quando [[usopp|Usop]] si mette a inseguire [[perona|Perona]], Kumacy gli va dietro infuriato e cerca di schiacciarlo, spaccando il pavimento a ogni colpo; una palla di fuoco e una scia d’olio in fiamme lo trattengono per un po’. Poi, mentre i piccoli fantasmi di Perona esplodono intorno a Usop, l’orso lo ritrova e lo colpisce ancora e ancora, piantandolo nel pavimento. Quando la sconfitta sembra certa, Usop indossa la maschera di Sogeking e gli spara del sale dritto in bocca: Kumacy crolla, purificato, e non si muove più.',
          en: 'When [[usopp|Usopp]] goes after [[perona|Perona]], Kumashi comes after him in a rage and tries to crush him, cracking the floor with every blow; a ball of fire and a trail of burning oil hold him back for a while. Then, as Perona’s little ghosts explode around Usopp, the bear finds him again and hits him again and again, driving him into the floor. When defeat seems certain, Usopp puts on the mask of Sogeking and shoots salt straight into his mouth: Kumashi falls, purified, and moves no more.',
        },
      },
    },
  ],
  'john': [
    {
      episode: 345,
      value: {
        title: {
          it: 'L’ultimo a uscire dalla porta',
          en: 'The last one out of the door',
        },
        body: {
          it: 'Mentre comincia la caccia notturna, [[absalom|Absalom]] fa uscire i generali zombie dalle bare e da sotto terra e li manda dietro ai Cappello di Paglia. Uno di loro se la prende comoda: il Capitano John, un pirata famigerato finché era vivo, si trascina oltre le porte con il singhiozzo e la bottiglia in mano, due spade ancora conficcate nella pancia. Absalom gli dice che la fama che si era fatto in vita starà piangendo a vederlo così, e si dispera finché John non riesce finalmente a uscire.',
          en: 'As the night hunt begins, [[absalom|Absalom]] calls the General Zombies out of their coffins and out of the ground and sends them after the Straw Hats. One of them takes his time: Captain John, a pirate who was notorious while he lived, shuffles through the doors hiccuping over his bottle, two swords still stuck in his belly. Absalom tells him the reputation he built in life must be weeping to see him like this, and despairs of him until John finally makes it outside.',
        },
      },
    },
    {
      episode: 424,
      chapter: 527,
      value: {
        title: { it: 'Il segno sul bracciale', en: 'The mark on the armband' },
        body: {
          it: 'A Impel Down, [[buggy|Bagy]] nota il bracciale che [[nami|Nami]] ha lasciato tenere a [[monkey-d-luffy|Rufy]] dal tesoro trovato su Thriller Bark, e non riesce a staccargli gli occhi di dosso. È finito in questa prigione proprio per il tesoro del Capitano John: aveva scavato nella grotta dove doveva trovarsi senza trovare niente, prima che la Marina lo catturasse. Quel bracciale è la chiave per arrivarci. Rufy gliel’ha promesso in cambio del suo aiuto per arrivare da [[portgas-d-ace|Ace]], e glielo consegna pur sapendo che potrebbe scappare: e Bagy scappa con il bracciale, convinto che il tesoro sia finalmente suo, finché un colpo d’ascia non lo fa precipitare al livello di sotto dietro a Rufy.',
          en: 'In Impel Down, [[buggy|Buggy]] notices the armband [[nami|Nami]] let [[monkey-d-luffy|Luffy]] keep from the treasure found on Thriller Bark, and cannot take his eyes off it. He landed in this prison chasing Captain John’s treasure: he had dug through the cave where it was meant to lie and found nothing before the Marines caught him. That armband is the key to finding it. Luffy has promised it to him in return for his help reaching [[portgas-d-ace|Ace]], and hands it over knowing he may run: Buggy bolts with it, sure the treasure is finally his, until an axe blow sends him tumbling down to the level below after Luffy.',
        },
      },
    },
  ],
  'spoil': [
    {
      episode: 375,
      value: {
        title: {
          it: 'Soltanto un vecchio ferito',
          en: 'Only an injured old man',
        },
        body: {
          it: 'Con le ombre rubate tornate ai loro proprietari, il vecchio con la lanterna che la ciurma di [[monkey-d-luffy|Rufy]] aveva incontrato al cimitero va a cercarla. Non è affatto uno zombie, solo un anziano malconcio e pieno di ferite, e ringrazia i Cappello di Paglia per aver finalmente sconfitto [[gecko-moria|Moria]]. [[lola|Laura]] lo riconosce: è Spoil, il presidente onorario dell’Associazione vittime del furto d’ombra, la gente senza ombra che si nascondeva nella foresta. Anche Laura ringrazia la ciurma, poi chiede un marito, e riceve un rifiuto.',
          en: 'With the stolen shadows back with their owners, the old man with the lantern whom [[monkey-d-luffy|Luffy]]’s crew met at the graveyard comes looking for them. He is no zombie at all, just an elderly, badly injured man, and he thanks the Straw Hats for finally defeating [[gecko-moria|Moria]]. [[lola|Lola]] recognises him: he is Spoil, the honorary president of the Thriller Bark Victims’ Association, the shadowless people who hid in the forest. Lola thanks the crew too, then asks for a husband, and is turned down.',
        },
      },
    },
  ],
  'gyoro-nin-and-bao': [
    {
      episode: 350,
      value: {
        title: { it: 'Gyoro! Nin! Bao!', en: 'Gyoro! Nin! Bao!' },
        body: {
          it: 'Con l’ombra di [[monkey-d-luffy|Rufy]] appena tagliata, [[gecko-moria|Moria]] chiama per nome i suoi tre piccoli servitori: Gyoro, Nin e Bao. «Sì, padrone!» Sono gli stessi tre zombie che a mezzanotte lo avevano svegliato per la caccia notturna dopo quattro giorni di sonno, con l’arciere che gli faceva scoppiare con una freccia la bolla al naso. Ora Moria li manda ad aprire la porta della cella frigorifera speciale, dove lo aspetta il cadavere gigantesco che [[hogback|Hogback]] ha preparato proprio per un giorno come questo, e li segue dentro per dargli l’ombra appena presa.',
          en: 'With [[monkey-d-luffy|Luffy]]’s shadow freshly cut away, [[gecko-moria|Moria]] calls his three little servants by name: Gyoro, Nin and Bao. “Yes, Master!” They are the same three zombies who woke him at midnight for the night hunt after four days of sleep, the archer popping the bubble at his nose with an arrow. Now Moria sends them to open the door of the special freezer, where the giant corpse [[hogback|Hogback]] built for a day just like this one lies waiting, and follows them in to give it the shadow he has just taken.',
        },
      },
    },
    {
      episode: 369,
      value: {
        title: { it: 'Un ospite inatteso', en: 'An unexpected guest' },
        body: {
          it: 'Thriller Bark è uscita dalla nebbia, e Gyoro, Nin e Bao corrono in preda al panico da [[gecko-moria|Moria]]: dopo tutto questo tempo l’isola ha lasciato le acque nebbiose, ed è tutta colpa di [[oars|Ozu]]. Moria li zittisce. A un pirata non importa in che punto del mare si trovi, e lui ha un ospite fuori dal comune: [[bartholomew-kuma|Orso]], l’unico membro della Flotta dei Sette che esegue gli ordini del Governo. Orso è venuto a riferire chi occuperà il posto lasciato libero da [[crocodile|Crocodile]]: un pirata chiamato [[marshall-d-teach|Barbanera]], la cui taglia originale era pari a zero.',
          en: 'Thriller Bark has slipped out of the fog, and Gyoro, Nin and Bao run to [[gecko-moria|Moria]] in a panic: after all this time the island has left the foggy waters, and it is all the fault of [[oars|Oars]]. Moria tells them to hush. A pirate hardly cares where on the sea he is, and he has an unusual guest: [[bartholomew-kuma|Kuma]], the only Warlord who does the Government’s bidding. Kuma has come to report who will fill the seat left empty by [[crocodile|Crocodile]]: a pirate called [[marshall-d-teach|Blackbeard]], whose original bounty was zero.',
        },
      },
    },
  ],
  'jigoro': [
    {
      episode: 346,
      value: {
        title: { it: 'La mossa di un altro', en: 'Someone else’s move' },
        body: {
          it: 'Circondati dai general zombie in armatura in una sala della villa, [[monkey-d-luffy|Rufy]], [[franky|Franky]] e [[nico-robin|Robin]] tengono testa finché un fendente volante che Rufy riconosce subito non arriva dritto su di lui. È una mossa di [[roronoa-zoro|Zoro]], e lo spadaccino che l’ha lanciata ripete persino la frase di Zoro: una ferita sulla schiena è la vergogna di uno spadaccino, anche se lui di cicatrici è coperto. Rufy gli chiede se è Zoro. Lui risponde di chiamarsi Jigoro, e dichiara Rufy suo nemico. In quell’attimo di confusione gli zombie afferrano Rufy e lo portano via chiuso in una bara.',
          en: 'Surrounded by armoured General Zombies in a hall of the mansion, [[monkey-d-luffy|Luffy]], [[franky|Franky]] and [[nico-robin|Robin]] hold their own until a flying slash Luffy recognises at once comes straight at him. It is [[roronoa-zoro|Zoro]]’s move, and the swordsman who threw it even repeats Zoro’s line: a wound on the back is a swordsman’s shame, though he himself is covered in scars. Luffy asks if he is Zoro. He answers that his name is Jigoro, and declares Luffy his enemy. In that moment of confusion the zombies seize Luffy and carry him off shut inside a coffin.',
        },
      },
    },
    {
      episode: 363,
      value: {
        title: { it: 'Salta dalla finestra', en: 'Jump out of the window' },
        body: {
          it: 'Per ordine di [[hogback|Hogback]], Jigoro e uno zombie con la faccia da pinguino fanno la guardia al dottore, e [[tony-tony-chopper|Chopper]] e [[nico-robin|Robin]] capiscono presto quali ombre portano dentro: il pinguino combatte come [[sanji|Sanji]], lo spadaccino come [[roronoa-zoro|Zoro]]. Insieme li mettono al tappeto, e della ciurma non ricordano più nulla. Ma quando Hogback ordina di togliere di mezzo i seccatori che stanno per far mangiare il sale a [[victoria-cindry|Cindry]], un fendente di Jigoro sfiora il compagno, e i due cominciano a litigare come acqua e olio. Robin ne approfitta: spinge Hogback a gridare di saltare dalla finestra, e i due zombie, convinti che l’ordine sia per loro, si buttano giù dalla torre.',
          en: 'On [[hogback|Hogback]]’s orders, Jigoro and a penguin-faced zombie stand guard over the doctor, and [[tony-tony-chopper|Chopper]] and [[nico-robin|Robin]] soon work out whose shadows they carry: the penguin fights like [[sanji|Sanji]], the swordsman like [[roronoa-zoro|Zoro]]. Together the two beat them down, and neither remembers anything of the crew. But when Hogback orders them to take out the pests about to feed salt to [[victoria-cindry|Cindry]], one of Jigoro’s slashes nearly hits his partner, and the two start fighting like water and oil. Robin seizes the moment: she goads Hogback into shouting at them to jump out of the window, and both zombies, taking the order as their own, throw themselves off the tower.',
        },
      },
    },
    {
      episode: 373,
      chapter: 481,
      value: {
        title: {
          it: 'L’ombra restituita al padrone',
          en: 'The shadow called home',
        },
        body: {
          it: '[[monkey-d-luffy|Rufy]] ha abbattuto [[oars|Ozu]], ma [[gecko-moria|Moria]] si rialza e si rifiuta di restituire le ombre rubate. Le richiama invece tutte a sé, ogni ombra di Thriller Bark, e le ombre escono dagli zombie che le portavano per volare dentro il loro padrone. Tocca anche a Jigoro: l’ombra che aveva preso in prestito da [[roronoa-zoro|Zoro]] lascia il suo corpo, e lo spadaccino crolla dove si trova, di nuovo soltanto un cadavere, insieme a [[victoria-cindry|Cindry]] e agli altri zombie della villa.',
          en: '[[monkey-d-luffy|Luffy]] has brought [[oars|Oars]] down, but [[gecko-moria|Moria]] gets back up and refuses to return the stolen shadows. Instead he calls them all to himself, every shadow on Thriller Bark, and they pour out of the zombies that wore them and fly into their master. Jigoro is one of them: the shadow he had borrowed from [[roronoa-zoro|Zoro]] leaves his body, and the swordsman drops where he stands, only a corpse once more, together with [[victoria-cindry|Cindry]] and the other zombies of the mansion.',
        },
      },
    },
  ],
  'tararan': [
    {
      episode: 349,
      value: {
        title: {
          it: 'La scimmia-ragno sul ponte',
          en: 'The spider monkey on the bridge',
        },
        body: {
          it: 'Sul ponte fra le due ville, una gigantesca scimmia-ragno sbarra la strada a [[franky|Franky]] e [[nico-robin|Robin]] proprio mentre la bara di [[monkey-d-luffy|Rufy]] scivola via sopra le loro teste. Si vanta che la ragnatela che tiene prigioniera la Sunny sia opera sua, e che i fantasmi di [[perona|Perona]] abbiano spiato ogni loro mossa. Franky fa crollare il ponte, ma lo zombie risale sulla propria tela, e i suoi topi-ragno immobilizzano Robin e inchiodano Franky a terra. Poi arriva una canzone, e [[brook|Brook]] lo attraversa con un solo fendente. Il colpo sembra non fare nulla, finché dalla bocca dello zombie esce un’ombra nera che vola via. I topi-ragno gridano il nome del capitano Tararan, ma il loro capitano non si muove più.',
          en: 'On the bridge between the two mansions, a giant spider monkey blocks [[franky|Franky]] and [[nico-robin|Robin]] just as the coffin holding [[monkey-d-luffy|Luffy]] slides away overhead. He boasts that the web holding the Sunny is his work, and that [[perona|Perona]]’s ghosts have watched their every move. Franky brings the bridge down, but the zombie climbs back up on his own webbing, and his spider mice truss Robin up and pin Franky to the ground. Then a song drifts in, and [[brook|Brook]] cuts through him in a single stroke. The cut seems to do nothing, until a black shadow pours out of the zombie’s mouth and flies away. The spider mice cry out for Captain Tararan, but their captain no longer moves.',
        },
      },
    },
  ],
  'risky-brothers': [
    {
      episode: 370,
      chapter: 476,
      value: {
        title: {
          it: 'Cento ombre in un corpo solo',
          en: 'A hundred shadows in one body',
        },
        body: {
          it: 'Mentre corre verso la villa, [[monkey-d-luffy|Rufy]] viene sgambettato nella foresta da due sconosciuti che lo cercano da ore. Sono i fratelli Risky dei Pirati di Rolling, la ciurma di [[lola|Laura]], che gli chiede subito di sposarla e si sente dire di no. Come tutti gli altri membri dell’Associazione delle Vittime nascosti in quel bosco, vivono senza ombra da tre anni. Spiegano a Rufy che [[gecko-moria|Moria]] se ne sta dentro la pancia di [[oars|Ozu]], e gli mostrano cosa hanno scoperto: l’ombra di uno zombie purificato si può catturare e infilare in un corpo vivo, che per dieci minuti ne prende la forza. Con venti minuti di notte ancora davanti, gli infilano dentro tutte le ombre che hanno raccolto, e Rufy si rialza traboccante di potenza.',
          en: 'Racing back to the mansion, [[monkey-d-luffy|Luffy]] is tripped in the forest by two strangers who have been searching for him. They are the Risky Brothers of the Rolling Pirates, the crew of [[lola|Lola]], who proposes to him on the spot and is turned down. Like everyone in the Victim Association hiding in these woods, they have lived three years without shadows. They tell Luffy that [[gecko-moria|Moria]] is sitting inside the belly of [[oars|Oars]], and show him what they have learned: the shadow of a purified zombie can be caught and pushed into a living body, which takes on its strength for ten minutes. With twenty minutes of night left, they push in every shadow they have collected, and Luffy stands up bursting with power.',
        },
      },
    },
    {
      episode: 378,
      chapter: 486,
      value: {
        title: {
          it: 'Una storia da tenere per sé',
          en: 'A story to keep to themselves',
        },
        body: {
          it: 'Con le ombre ritrovate e un banchetto pronto, i Cappello di Paglia si chiedono perché [[monkey-d-luffy|Rufy]] scoppi di energia mentre [[roronoa-zoro|Zoro]] è costretto a letto. I due fratelli hanno visto tutto e muoiono dalla voglia di raccontarlo. [[sanji|Sanji]] li porta in disparte e li fa parlare: [[bartholomew-kuma|Orso]] ha spinto fuori dal corpo di Rufy tutto il suo dolore, e Zoro se l’è preso addosso fino all’ultimo, anche se già un piccolo assaggio lo aveva fatto urlare. I fratelli vogliono raccontare a tutti la storia eroica. Sanji li ferma: Zoro non l’ha fatto per farsi ringraziare, e Rufy soprattutto non deve sapere che il suo dolore ha ferito un amico. Commossi, i due tacciono.',
          en: 'With the shadows back and a feast laid out, the Straw Hats wonder why [[monkey-d-luffy|Luffy]] is bursting with energy while [[roronoa-zoro|Zoro]] lies bedridden. The two brothers saw everything and are dying to tell. [[sanji|Sanji]] takes them aside and makes them talk: [[bartholomew-kuma|Kuma]] pushed all of Luffy’s pain out of his body, and Zoro took every bit of it on himself, although even a small taste had made him scream. The brothers want to tell everyone the heroic story. Sanji stops them: Zoro did not do it to be thanked, and Luffy above all must never learn that his pain hurt a friend. Moved, the two keep quiet.',
        },
      },
    },
  ],
  'ryuma': [
    {
      episode: 345,
      chapter: 462,
      value: {
        title: { it: 'Un taglio che arriva dopo', en: 'A cut that lands late' },
        body: {
          it: 'Nella villa di [[hogback|Hogback]], un samurai zombie insegue [[nami|Nami]], [[usopp|Usop]] e [[tony-tony-chopper|Chopper]] per i corridoi e con un solo fendente li sbatte dentro il laboratorio del dottore. Nami ha appena trovato il necrologio della cameriera, [[victoria-cindry|Cindry]], e Hogback ordina a Cindry e al samurai di sbarazzarsi dei tre. Ryuma ride con la risata di [[brook|Brook]] e vuole vedere le mutandine di Nami, proprio come Brook. Hogback spiega che è un Generale Zombie con il corpo di un guerriero del Paese di Wano, e che una leggenda tramandata da secoli racconta che abbatté un drago volante. Ryuma sguaina la spada ed è già oltre i tre prima che possano muoversi. Chiede a Cindry qualcosa da mangiare; i tre corrono verso la porta, poi crollano a terra. Li ha colpiti con il dorso della lama, e sono soltanto svenuti.',
          en: 'In [[hogback|Hogback]]’s mansion, a zombie samurai chases [[nami|Nami]], [[usopp|Usopp]] and [[tony-tony-chopper|Chopper]] through the corridors and knocks them into the doctor’s laboratory with one slash. Nami has just found the obituary of the maid, [[victoria-cindry|Cindry]], and Hogback orders Cindry and the samurai to get rid of the three. Ryuma laughs [[brook|Brook]]’s laugh and wants to see Nami’s panties, just as Brook did. Hogback explains that he is a General Zombie with the body of a warrior from Wano Country, and that a legend handed down for centuries says he cut down a flying dragon. Ryuma draws his sword and is past them before they can move. He asks Cindry for something to eat; the three run for the door, then drop. He struck them with the back of the blade, and they are only knocked out.',
        },
      },
    },
  ],
  'perona': [
    {
      episode: 343,
      chapter: 449,
      value: {
        title: { it: 'I fantasmi tornano a casa', en: 'The ghosts come home' },
        body: {
          it: 'Un fantasma compare alle spalle di [[roronoa-zoro|Zoro]] e [[tony-tony-chopper|Chopper]] sulla Thousand Sunny, e più tardi un altro si presenta davanti a tutta la ciurma; [[brook|Brook]] li avverte che la nave è sorvegliata. Su Thriller Bark, nella foresta, dei fantasmi attraversano [[monkey-d-luffy|Rufy]], [[franky|Franky]] e Zoro, e ognuno cade in ginocchio, dispiaciuto di essere al mondo. Un fantasma riferisce al dottore della villa e ad [[absalom|Absalom]] le taglie dei nuovi arrivati: trecento milioni sul loro capitano. Quando comincia l’attacco notturno, i fantasmi tornano in volo in una stanza della villa e ridiventano una ragazza. Un grosso orso rattoppato la accoglie, e lei gli dice di stare zitto: chi non è carino non merita di lavorare per lei. Si chiama Perona, e raduna i suoi zombie.',
          en: 'A ghost floats up behind [[roronoa-zoro|Zoro]] and [[tony-tony-chopper|Chopper]] on the Thousand Sunny, and later another appears before the whole crew; [[brook|Brook]] warns them that the ship is being watched. On Thriller Bark, ghosts pass through [[monkey-d-luffy|Luffy]], [[franky|Franky]] and Zoro in the forest, and each of them drops to his knees, sorry to be alive. One ghost reports the newcomers’ bounties to the doctor of the mansion and [[absalom|Absalom]]: three hundred million on their captain. When the night attack begins, the ghosts fly home to a room in the mansion and become a girl again. A big patchwork bear greets her, and she tells him to keep quiet: whoever is not cute does not deserve to work for her. Her name is Perona, and she rallies her zombies.',
        },
      },
    },
  ],
  // The Thriller Bark leads and seat holders that had no chronicle (#2133).
  'absalom': [
    {
      episode: 343,
      chapter: 449,
      value: {
        title: { it: 'Fuori dalle tombe', en: 'Up from the graves' },
        body: {
          it: 'Qualcosa di invisibile sale a bordo della nave della ciurma di Cappello di Paglia: getta l’ancora, tira la faccia di [[monkey-d-luffy|Rufy]], prende una delle spade di [[roronoa-zoro|Zoro]], ributta a bordo [[sanji|Sanji]] quando prova ad andarsene e si avventa su [[nico-robin|Robin]], ringhiando come una bestia. Più tardi, nel bagno della villa del dottore, un uomo invisibile blocca [[nami|Nami]] contro il muro e le annuncia che sarà la sua sposa. [[usopp|Usop]] e [[tony-tony-chopper|Chopper]] irrompono nella stanza, Chopper lo trova con il fiuto e Usop lo attacca, ma l’intruso riesce a fuggire. Al cimitero Absalom, ancora invisibile, richiama i soldati zombie fuori dalle tombe. Mentre il suo corpo torna visibile, loro scandiscono il suo nome e subito dopo gli danno del pervertito. Poi li manda a caccia della ciurma di Cappello di Paglia.',
          en: 'Something unseen boards the Straw Hats’ ship: it drops the anchor, pulls at [[monkey-d-luffy|Luffy]]’s face, takes one of [[roronoa-zoro|Zoro]]’s swords, throws [[sanji|Sanji]] back aboard when he tries to leave and goes for [[nico-robin|Robin]], growling like a beast. Later, in the bathroom of the doctor’s mansion, an invisible man pins [[nami|Nami]] against the wall and tells her she will be his bride. [[usopp|Usopp]] and [[tony-tony-chopper|Chopper]] burst in, Chopper sniffs him out and Usopp attacks, but the intruder gets away. In the graveyard, Absalom, still unseen, calls the soldier zombies up out of their graves. As his body becomes visible they chant his name, and in the same breath they call him a pervert. Then he sends them out after the Straw Hats.',
        },
      },
    },
    {
      episode: 347,
      chapter: 453,
      value: {
        title: { it: 'La sposa che ha scelto', en: 'The bride he has chosen' },
        body: {
          it: 'Absalom sveglia anche i Generali Zombie e li manda a caccia della ciurma di Cappello di Paglia. Mentre partono, una zombie facocero insiste perché lui la sposi. Absalom rifiuta: ha già scelto la sua sposa, ed è [[nami|Nami]]. La facocero si mette a cercare Nami, e Absalom prova a fermarla. In un giardino pieno di zombie animali lei attacca Nami, finché uno zombie pinguino che si comporta proprio come [[sanji|Sanji]] le spezza l’ascia. Absalom si rende invisibile e porta via Nami, ma lei lo colpisce con una scarica del suo Clima-Tact e si libera. Lui scambia la scossa per amore. Quando gli zombie del giardino ignorano il suo ordine di lasciare stare Nami, li zittisce con un ruggito, e spazza via lo zombie pinguino alzando una mano.',
          en: 'Absalom wakes the General Zombies too, and sends them after the Straw Hats. As they set out, a warthog zombie insists that he marry her. He refuses: he has already chosen his bride, and she is [[nami|Nami]]. The warthog sets off after Nami, with Absalom trying to stop her. In a garden full of animal zombies she attacks Nami, until a penguin zombie who acts very like [[sanji|Sanji]] breaks her axe. Absalom turns invisible and carries Nami off, but she hits him with a charge from her Clima-Tact and gets free. He mistakes the jolt for love. When the garden’s zombies ignore his order to leave Nami alone, he roars them into silence, and he blasts the penguin zombie aside with a raised hand.',
        },
      },
    },
    {
      episode: 351,
      chapter: 457,
      value: {
        title: { it: 'La sposa sparisce', en: 'The bride vanishes' },
        body: {
          it: 'Absalom, [[hogback|Hogback]] e [[perona|Perona]] si presentano davanti a [[gecko-moria|Moria]]; nella stessa stanza c’è [[monkey-d-luffy|Rufy]], chiuso in una gabbia. Quando si parla dei tre compagni di Rufy che non sono mai arrivati, Absalom se la prende con Hogback, convinto che abbia fatto del male alla sua sposa, e [[victoria-cindry|Cindry]] si intromette con una frecciata. Moria taglia via l’ombra di Rufy. Absalom ordina di riportare il corpo di Rufy sulla sua nave, poi viene a sapere che [[tararan|Tararan]] è stato sconfitto da [[brook|Brook]]. Nella cella frigorifera Moria mette l’ombra di Rufy dentro il cadavere di un gigante, e mentre il gigante si sveglia [[usopp|Usop]], [[tony-tony-chopper|Chopper]] e [[nami|Nami]] vengono scoperti e scappano. Absalom li raggiunge, dà fuoco a Usop e Chopper e sparisce con Nami prima che Usop riesca a fermarlo.',
          en: 'Absalom, [[hogback|Hogback]] and [[perona|Perona]] come before [[gecko-moria|Moria]], with [[monkey-d-luffy|Luffy]] held in a cage in the same room. When talk turns to the three of Luffy’s crew who never arrived, Absalom rounds on Hogback, sure that he has hurt his bride, and [[victoria-cindry|Cindry]] cuts in with a put-down. Moria cuts off Luffy’s shadow. Absalom orders Luffy’s body taken back to his ship, then hears that [[tararan|Tararan]] has been beaten by [[brook|Brook]]. In the freezer, Moria puts Luffy’s shadow into the corpse of a giant, and as the giant wakes, [[usopp|Usopp]], [[tony-tony-chopper|Chopper]] and [[nami|Nami]] are found out and run. Absalom catches up with them, sets Usopp and Chopper on fire and vanishes with Nami before Usopp can stop him.',
        },
      },
    },
    {
      episode: 358,
      chapter: 463,
      value: {
        title: { it: 'Il bacio mancato', en: 'The kiss that misses' },
        body: {
          it: 'Absalom fa vestire da sposa [[nami|Nami]], ancora priva di sensi, e ordina che la cerimonia cominci subito. All’altare si china per baciarla, ma il bacio va a vuoto perché tutta la nave trema: il gigante zombie sta giocando con il timone. Absalom manda i Generali Zombie a fermarlo, e il gigante li schiaccia tutti in un colpo. Poi arriva [[sanji|Sanji]] a riprendersi Nami. Absalom gli spara contro e capisce che lo zombie pinguino deve avere l’ombra di Sanji, ma Sanji lo prende a calci da una parte all’altra della sala, e lo trova anche quando diventa invisibile.',
          en: 'Absalom has the unconscious [[nami|Nami]] put in a wedding dress and orders the ceremony to start at once. At the altar he leans in to kiss her, but the kiss misses because the whole ship is shaking: the giant zombie is playing with the rudder. Absalom sends the General Zombies to stop him, and the giant crushes them all at once. Then [[sanji|Sanji]] arrives for Nami. Absalom fires at him and works out that the penguin zombie must carry Sanji’s shadow, but Sanji kicks him back and forth across the hall, and finds him even when he turns invisible.',
        },
      },
    },
    {
      episode: 359,
      chapter: 464,
      value: {
        title: { it: 'Il sogno rubato', en: 'The stolen dream' },
        body: {
          it: '[[sanji|Sanji]] dice ad Absalom che gli ha rubato un sogno. Riconosce il Frutto Suke Suke: il potere di diventare invisibili, che Sanji ha sempre desiderato per spiare le donne. Absalom gli dà del pervertito e si prende un altro calcio. Si toglie il cappotto, diventa invisibile e picchia Sanji, che non vuole mettere giù [[nami|Nami]], finché un colpo a tradimento lo costringe a lasciarla. Sanji lo afferra e lo scaraventa a calci contro il muro.',
          en: '[[sanji|Sanji]] tells Absalom that he has stolen his dream. He names the Clear-Clear Fruit: the power to turn invisible, which Sanji always wanted for peeping. Absalom calls him a pervert and gets kicked again. He throws off his coat, turns invisible and beats Sanji, who will not put [[nami|Nami]] down, until a sneak attack forces him to drop her. Sanji grabs him and kicks him into the wall.',
        },
      },
    },
    {
      episode: 366,
      chapter: 471,
      value: {
        title: { it: 'Le nozze interrotte', en: 'The wedding crashed' },
        body: {
          it: 'Mentre il gigante zombie, nella sua furia, distrae [[sanji|Sanji]], Absalom, invisibile, gli porta via di nuovo [[nami|Nami]] per finire la cerimonia. Questa volta Nami si sveglia e schiva ogni bacio. Poi irrompe [[lola|Laura]], furiosa con Nami, e la attacca senza mai colpirla. Absalom perde la pazienza e abbatte Laura con un colpo. Nami si rivolta contro di lui e lo mette fuori combattimento con una scarica del suo Clima-Tact.',
          en: 'While the giant zombie’s rampage distracts [[sanji|Sanji]], Absalom, invisible, takes [[nami|Nami]] from him again to finish the ceremony. This time Nami wakes up and dodges every kiss. Then [[lola|Lola]] bursts in, furious with Nami, and swings at her without ever landing a blow. Absalom loses patience and blasts Lola down. Nami turns on him and knocks him out with a charge from her Clima-Tact.',
        },
      },
    },
    {
      episode: 378,
      chapter: 486,
      value: {
        title: { it: 'Via da Thriller Bark', en: 'Away from Thriller Bark' },
        body: {
          it: 'Dopo la sconfitta di [[gecko-moria|Moria]], Hogback trova Absalom e lo sveglia con la notizia che il loro padrone ha perso. I due lasciano Thriller Bark portando con sé Moria, ancora privo di sensi. Lungo la strada parlano delle ultime notizie: un pirata chiamato [[marshall-d-teach|Barbanera]] ha sconfitto [[portgas-d-ace|Ace]] ed è entrato nella Flotta dei Sette.',
          en: 'After [[gecko-moria|Moria]]’s defeat, Hogback finds Absalom and wakes him with the news that their master has lost. The two of them leave Thriller Bark, taking the unconscious Moria with them. On the way they go over the latest news: a pirate called [[marshall-d-teach|Blackbeard]] has defeated [[portgas-d-ace|Ace]] and become one of the Seven Warlords of the Sea.',
        },
      },
    },
    KILLED_FOR_HIS_POWER,
  ],
  'hogback': [
    {
      episode: 340,
      chapter: 452,
      value: {
        title: { it: 'A cena dal dottore', en: 'Dinner with the doctor' },
        body: {
          it: '[[usopp|Usop]], [[nami|Nami]] e [[tony-tony-chopper|Chopper]] arrivano a una villa nella foresta di Thriller Bark, dove una cameriera tira piatti contro Usop e lascia entrare solo gli altri due. Un uomo dice che anche Usop può entrare, spiega perché la cameriera odia i piatti e si presenta: è il dottor Hogback. Chopper è emozionatissimo, perché conosce Hogback come un grande chirurgo sparito senza lasciare traccia. A cena Hogback racconta di essere venuto a Thriller Bark per studiare gli zombie. Quando Chopper chiede di vedere il suo laboratorio, Hogback gli risponde che lì non può entrare. La cameriera serve il dolce senza piatti, e quando Usop chiede se è passato di lì uno scheletro, Hogback, nervoso, risponde di no.',
          en: '[[usopp|Usopp]], [[nami|Nami]] and [[tony-tony-chopper|Chopper]] reach a mansion in the forest of Thriller Bark, where a maid throws plates at Usopp and lets only the other two in. A man calls out that Usopp may come in too, explains why the maid hates plates and introduces himself as Dr. Hogback. Chopper is starstruck, because he knows Hogback as a great surgeon who vanished without a trace. Over dinner, Hogback says he came to Thriller Bark to study the zombies. When Chopper asks to see his laboratory, Hogback tells him it is off limits. The maid serves dessert without plates, and when Usopp asks whether a skeleton has passed by, Hogback nervously says no.',
        },
      },
    },
    {
      episode: 344,
      chapter: 452,
      value: {
        title: { it: 'Il laboratorio', en: 'The laboratory' },
        body: {
          it: 'Fuori dalla villa, [[absalom|Absalom]] dice a Hogback che vuole [[nami|Nami]] come sposa. Hogback non gliela cede, perché ha una taglia, e quando sente che quella di [[monkey-d-luffy|Rufy]] vale trecento milioni decide di fare sul serio. Nel suo laboratorio ammira il nuovo zombie che ha sul tavolo, mentre [[victoria-cindry|Cindry]] spera che non funzioni e rovescia la zuppa che gli serve. Nami, [[usopp|Usop]] e [[tony-tony-chopper|Chopper]] lo stanno spiando, finché una figura che ride come [[brook|Brook]] li fa piombare dentro attraverso la porta. Hogback li avverte che l’attacco notturno sta per cominciare. Nami lo accusa di riportare in vita i morti, e gli dice di sapere che Cindry è morta dieci anni fa. Hogback ordina a Cindry e al samurai zombie di farli fuori, e il samurai li abbatte tutti e tre con un solo colpo.',
          en: 'Outside the mansion, [[absalom|Absalom]] tells Hogback he wants [[nami|Nami]] as his bride. Hogback will not hand her over, because she has a bounty, and when he hears that [[monkey-d-luffy|Luffy]]’s is three hundred million he resolves to go all out. In his laboratory he admires the new zombie on his table, while [[victoria-cindry|Cindry]] hopes it fails and spills the soup she serves him. Nami, [[usopp|Usopp]] and [[tony-tony-chopper|Chopper]] are spying on him, until a figure who laughs like [[brook|Brook]] sends them crashing through the door. Hogback warns them that the night attack is about to begin. Nami accuses him of bringing the dead back, and tells him she knows Cindry died ten years ago. Hogback orders Cindry and the samurai zombie to finish them off, and the samurai brings all three down with one stroke.',
        },
      },
    },
    {
      episode: 351,
      chapter: 457,
      value: {
        title: { it: 'Il Numero 900', en: 'Number 900' },
        body: {
          it: 'Hogback, [[absalom|Absalom]] e [[perona|Perona]] si presentano davanti a [[gecko-moria|Moria]] per vedere [[monkey-d-luffy|Rufy]], prigioniero nella stessa stanza, perdere la sua ombra. Hogback ammira la forza di Rufy. Quando Absalom lo accusa di aver fatto del male alla sua sposa, [[victoria-cindry|Cindry]] si intromette con una frecciata. Tagliata l’ombra, Hogback parla del Numero 900, il corpo che ha conservato per questo momento. Arriva la notizia che [[tararan|Tararan]] è stato sconfitto da [[brook|Brook]], e Hogback si allarma: Brook sa come purificare gli zombie. Nella cella frigorifera si racconta la leggenda del gigante che vi giace: in vita guidava un paese di malvagi. Moria gli mette dentro l’ombra di Rufy, e Hogback ammira il suo capolavoro mentre si sveglia. Mentre scappa, [[tony-tony-chopper|Chopper]] capisce che il medico che ammirava non è affatto un vero medico.',
          en: 'Hogback, [[absalom|Absalom]] and [[perona|Perona]] come before [[gecko-moria|Moria]] to watch [[monkey-d-luffy|Luffy]], a prisoner in the same room, lose his shadow. Hogback admires Luffy’s strength. When Absalom accuses him of hurting his bride, [[victoria-cindry|Cindry]] cuts in with a put-down. Once the shadow is cut, Hogback talks about Number 900, the body he has preserved for this. News comes that [[tararan|Tararan]] has been beaten by [[brook|Brook]], and Hogback is alarmed: Brook knows how to purify zombies. In the freezer they hear the legend of the giant lying there: in life he led a country of villains. Moria puts Luffy’s shadow inside him, and Hogback admires his masterpiece as it wakes. As he flees, [[tony-tony-chopper|Chopper]] understands that the doctor he admired is no real doctor at all.',
        },
      },
    },
    {
      episode: 363,
      chapter: 468,
      value: {
        title: { it: 'Nessun vero medico', en: 'No real doctor' },
        body: {
          it: 'Hogback e [[victoria-cindry|Cindry]] si trovano davanti [[monkey-d-luffy|Rufy]], [[tony-tony-chopper|Chopper]] e [[nico-robin|Robin]]. Chopper manda avanti Rufy e resta con Robin ad affrontare Hogback. Hogback chiama [[jigoro|Jigoro]] e uno zombie pinguino, che portano le ombre di [[roronoa-zoro|Zoro]] e di [[sanji|Sanji]], e ride perché non ricordano più chi erano. Chopper capisce che Hogback non ha mai fatto niente per il bene degli altri. Hogback butta a terra Cindry con un calcio e le fa leccare il pavimento, poi racconta la sua storia: era fidanzata con un altro, e quando morì in un incidente [[gecko-moria|Moria]] gli offrì di riportarla in vita. Chopper gli dice che crea soltanto mostri. Hogback scatena Cindry e i due zombie, ma Robin lo inganna finché lui non ordina agli zombie di buttarsi dalla torre. Poi Cindry smette di muoversi, e piange.',
          en: 'Hogback and [[victoria-cindry|Cindry]] run into [[monkey-d-luffy|Luffy]], [[tony-tony-chopper|Chopper]] and [[nico-robin|Robin]]. Chopper sends Luffy ahead and stays with Robin to face Hogback. Hogback calls [[jigoro|Jigoro]] and a penguin zombie, who carry the shadows of [[roronoa-zoro|Zoro]] and [[sanji|Sanji]], and laughs that they no longer remember who they were. Chopper realises that Hogback has never done anything for the good of others. Hogback kicks Cindry to the floor and makes her lick it, then tells her story: she was engaged to another man, and when she died in an accident, [[gecko-moria|Moria]] offered to bring her back. Chopper tells him that all he makes is monsters. Hogback sets Cindry and the two zombies on them, but Robin tricks him into ordering the zombies to jump out of the tower. Then Cindry stops moving, and she is crying.',
        },
      },
    },
    {
      episode: 364,
      chapter: 469,
      value: {
        title: { it: 'Calpestato', en: 'Trampled' },
        body: {
          it: 'Hogback lascia che [[victoria-cindry|Cindry]] trattenga [[tony-tony-chopper|Chopper]] e [[nico-robin|Robin]] mentre lui scappa, ma Robin la immobilizza e Chopper lo acchiappa. Robin solleva tutti e due in alto perché Chopper possa scaraventare Hogback a terra. Prima che ci riesca, il gigante zombie piomba su di loro e li interrompe. Hogback finisce sotto i piedi del gigante, e Cindry, ancora una volta, non riesce a muoversi.',
          en: 'Hogback leaves [[victoria-cindry|Cindry]] to hold off [[tony-tony-chopper|Chopper]] and [[nico-robin|Robin]] while he escapes, but Robin pins her down and Chopper catches him. Robin lifts the two of them high into the air so that Chopper can slam Hogback down. Before he can, the giant zombie crashes in and cuts it short. Hogback ends up under the giant’s foot, and Cindry, once again, cannot move.',
        },
      },
    },
    {
      episode: 378,
      chapter: 486,
      value: {
        title: { it: 'Via da Thriller Bark', en: 'Away from Thriller Bark' },
        body: {
          it: 'Dopo la sconfitta di [[gecko-moria|Moria]], Hogback trova Absalom e lo sveglia con la notizia che il loro padrone ha perso. I due lasciano Thriller Bark portando con sé Moria, ancora privo di sensi. Lungo la strada parlano delle ultime notizie: un pirata chiamato [[marshall-d-teach|Barbanera]] ha sconfitto [[portgas-d-ace|Ace]] ed è entrato nella Flotta dei Sette.',
          en: 'After [[gecko-moria|Moria]]’s defeat, Hogback finds Absalom and wakes him with the news that their master has lost. The two of them leave Thriller Bark, taking the unconscious Moria with them. On the way they go over the latest news: a pirate called [[marshall-d-teach|Blackbeard]] has defeated [[portgas-d-ace|Ace]] and become one of the Seven Warlords of the Sea.',
        },
      },
    },
  ],
  'oars': [
    {
      episode: 358,
      chapter: 472,
      value: {
        title: { it: 'Prima la carne', en: 'Meat first' },
        body: {
          it: 'Nella cella frigorifera, [[gecko-moria|Moria]] mette l’ombra di [[monkey-d-luffy|Rufy]] dentro il cadavere di un gigante antico, e Ozu si sveglia chiedendo carne a gran voce. Gli zombie gli portano montagne di cibo, e lui dice che non basta ancora. Ozu si rifiuta di servire Moria: ha un sogno, e vuole andare per mare. Sfonda la parete della cella con un Gom Gom Pistol e dichiara che diventerà il Re dei Pirati. Dall’albero maestro scopre che Thriller Bark è una nave, poi salta giù per salpare e atterra davanti a [[roronoa-zoro|Zoro]] e [[franky|Franky]]. Si mette in testa un pezzo di macerie come cappello da pirata e se ne va a giocare con il timone. Quando gli mandano contro i Generali Zombie, li schiaccia tutti in un colpo.',
          en: 'In the freezer, [[gecko-moria|Moria]] puts [[monkey-d-luffy|Luffy]]’s shadow into the corpse of an ancient giant, and Oars wakes up shouting for meat. The zombies bring him piles of food, and he says it is still not enough. Oars refuses to serve Moria: he has a dream, and he wants to go out to sea. He punches through the freezer wall with a Gum-Gum Pistol and declares that he will be the Pirate King. From the main mast he finds that Thriller Bark is a ship, then jumps down to set sail and lands in front of [[roronoa-zoro|Zoro]] and [[franky|Franky]]. He puts a chunk of rubble on his head as a pirate hat and walks off to play with the rudder. When the General Zombies are sent to stop him, he crushes them all at once.',
        },
      },
    },
    {
      episode: 366,
      chapter: 472,
      value: {
        title: { it: 'Il servo di Moria', en: 'Moria’s servant' },
        body: {
          it: '[[gecko-moria|Moria]] ordina a Ozu di sconfiggere la ciurma di Cappello di Paglia, sotto gli occhi di [[monkey-d-luffy|Rufy]]. Moria se la svigna e Rufy gli corre dietro. Ozu si apre la strada attraverso la villa, calpesta [[hogback|Hogback]] senza accorgersene e arriva nel cortile chiamando la ciurma a battersi. [[sanji|Sanji]], [[usopp|Usop]], [[roronoa-zoro|Zoro]], [[franky|Franky]], [[brook|Brook]], [[nico-robin|Robin]] e [[tony-tony-chopper|Chopper]] lo affrontano insieme. Il calcio di Sanji alla testa non serve a niente, e Usop deve colpirlo con un proiettile di fuoco per salvarlo. Ozu scaccia Zoro con un calcio, non si cura dei colpi di Franky e abbatte i punti dove si trovano gli altri, finché tutta la ciurma non è a terra, sconfitta. Allora se ne va a cercare i tre che mancano ancora. Alle sue spalle, la ciurma si rimette in piedi.',
          en: '[[gecko-moria|Moria]] orders Oars to defeat the Straw Hats, right in front of [[monkey-d-luffy|Luffy]]. Moria slips away and Luffy chases him. Oars smashes his way through the mansion, tramples [[hogback|Hogback]] without noticing and comes out into the courtyard calling for the Straw Hats to fight. [[sanji|Sanji]], [[usopp|Usopp]], [[roronoa-zoro|Zoro]], [[franky|Franky]], [[brook|Brook]], [[nico-robin|Robin]] and [[tony-tony-chopper|Chopper]] take him on together. Sanji’s kick to the head gets nowhere, and Usopp has to hit him with a fire shot to save him. Oars kicks Zoro away, shrugs off Franky’s shots and brings down the places where the others stand, until the whole crew lies beaten on the ground. Then he goes off to look for the three still missing. Behind him, the crew gets back on its feet.',
        },
      },
    },
    {
      episode: 368,
      chapter: 473,
      value: {
        title: { it: 'Le corna nel terreno', en: 'Horns in the ground' },
        body: {
          it: '[[franky|Franky]], [[tony-tony-chopper|Chopper]], [[usopp|Usop]], [[roronoa-zoro|Zoro]] e [[sanji|Sanji]] si uniscono nel Big Emperor, e Ozu guarda tutto emozionato, ma [[nico-robin|Robin]] si rifiuta di unirsi a loro perché è troppo imbarazzante, e Ozu ci resta male. Allora fanno sul serio. L’olio di Usop lo fa scivolare, Zoro, lanciato da Sanji, gli colpisce un braccio con i nunchaku di Franky, Robin gli blocca un braccio, e Franky e Chopper lo colpiscono alla testa. Sanji gli spazza via la gamba su cui si regge, e Ozu cade. Le sue corna restano piantate nel terreno, e la ciurma lo picchia mentre lui non può muoversi. Ozu si libera, ma Usop e Chopper lo distraggono mentre Zoro e Franky lo colpiscono alle spalle. Zoro e Sanji decidono di non aspettare [[monkey-d-luffy|Rufy]]: vogliono battere Ozu da soli.',
          en: '[[franky|Franky]], [[tony-tony-chopper|Chopper]], [[usopp|Usopp]], [[roronoa-zoro|Zoro]] and [[sanji|Sanji]] combine into the Big Emperor, and Oars watches in excitement, but [[nico-robin|Robin]] refuses to join in because it is too embarrassing, and Oars is disappointed. Then they fight in earnest. Usopp’s oil makes him slip, Zoro, launched by Sanji, hits one of his arms with Franky’s nunchucks, Robin holds an arm down, and Franky and Chopper strike his head. Sanji kicks away the leg he is standing on, and Oars falls. His horns get stuck in the ground, and the crew beats him while he cannot move. He breaks free, but Usopp and Chopper distract him while Zoro and Franky strike him from behind. Zoro and Sanji decide not to wait for [[monkey-d-luffy|Luffy]]: they mean to beat Oars themselves.',
        },
      },
    },
    {
      episode: 370,
      chapter: 475,
      value: {
        title: { it: 'Moria nella pancia', en: 'Moria in the belly' },
        body: {
          it: 'Thriller Bark comincia a tremare per quello che Ozu ha fatto al timone, e la ciurma scopre che [[gecko-moria|Moria]] siede in uno scompartimento dentro la pancia di Ozu. [[usopp|Usop]] corre a cercare il sale, e [[brook|Brook]] lo salva dal pugno di Ozu con un sacco pieno. Il fuoco di Usop, le macerie lanciate a calci da [[sanji|Sanji]] e il cannone di [[franky|Franky]] non servono, ma il fulmine di [[nami|Nami]] ferma Ozu per un momento. Lui si rialza e distrugge il suo nascondiglio con un Gom Gom Pistol che arriva fino a lei.',
          en: 'Thriller Bark starts to shake because of what Oars did to the rudder, and the crew finds out that [[gecko-moria|Moria]] is sitting in a compartment inside Oars’ belly. [[usopp|Usopp]] runs for salt, and [[brook|Brook]] saves him from Oars’ fist with a bag of it. Usopp’s fire, the rubble [[sanji|Sanji]] kicks at him and [[franky|Franky]]’s cannon all fail, but [[nami|Nami]]’s lightning stops Oars for a moment. He gets up and smashes her hiding place with a Gum-Gum Pistol that stretches all the way to her.',
        },
      },
    },
    {
      episode: 371,
      chapter: 477,
      value: {
        title: { it: 'Il braccio destro', en: 'The right arm' },
        body: {
          it: 'Con il potere delle ombre, [[gecko-moria|Moria]] fa allungare Ozu come [[monkey-d-luffy|Rufy]] e lo trasforma perfino in una palla, finché Ozu non gli chiede di lasciarlo combattere da solo. La spada di [[brook|Brook]], carica di fulmini, trapassa Ozu, e Ozu lo abbatte a sua volta. Quando [[nico-robin|Robin]] afferra Moria, Ozu smette di allungarsi, finché Moria non ruba l’ombra di Robin. [[tony-tony-chopper|Chopper]] scopre che Ozu è morto congelato, e con [[sanji|Sanji]] colpisce il suo braccio destro. Ozu li travolge di pugni tutti e due. In piedi restano solo [[nami|Nami]], [[roronoa-zoro|Zoro]] e [[usopp|Usop]].',
          en: 'With his shadow power, [[gecko-moria|Moria]] makes Oars stretch like [[monkey-d-luffy|Luffy]] and even rolls him into a ball, until Oars asks to be left to fight on his own. [[brook|Brook]]’s lightning-charged sword runs Oars through, and Oars knocks him down in return. When [[nico-robin|Robin]] grabs Moria, Oars stops stretching, until Moria takes Robin’s shadow. [[tony-tony-chopper|Chopper]] finds that Oars froze to death, and he and [[sanji|Sanji]] strike Oars’ right arm. Oars pummels them both. Only [[nami|Nami]], [[roronoa-zoro|Zoro]] and [[usopp|Usopp]] are left standing.',
        },
      },
    },
    {
      episode: 372,
      chapter: 479,
      value: {
        title: { it: 'Un solo Rufy', en: 'Only one Luffy' },
        body: {
          it: '[[roronoa-zoro|Zoro]] colpisce il braccio destro di Ozu e finisce scagliato contro un edificio. [[usopp|Usop]] gli spara in bocca un sacco di sale, e l’ombra di Rufy comincia a uscire, ma l’ombra di [[gecko-moria|Moria]] afferra il sale e lo rilancia indietro. Ozu calpesta Usop e [[nami|Nami]], finché non compare [[monkey-d-luffy|Rufy]], gonfio di ombre che non sono sue, con i due compagni in salvo. Blocca con una mano il pugno di Ozu, gli dice che esiste un solo Rufy e lo scaraventa lontano. Lo taglia con una spada, colpisce Moria con un pugno, e con una raffica di pugni li manda a schiantarsi tutti e due. Le ombre lasciano Rufy, e [[lola|Laura]] esulta.',
          en: '[[roronoa-zoro|Zoro]] slashes at Oars’ right arm and is knocked into a building. [[usopp|Usopp]] fires a bag of salt into Oars’ mouth, and Luffy’s shadow starts to come out, but [[gecko-moria|Moria]]’s shadow catches the salt and throws it back. Oars stamps on Usopp and [[nami|Nami]], until [[monkey-d-luffy|Luffy]] appears, swollen with shadows that are not his own, with the two of them safe. He blocks Oars’ punch with one hand, tells him there is only one Luffy and sends him flying. He cuts him with a sword, punches Moria, and with a storm of punches sends them both crashing down. The shadows leave Luffy, and [[lola|Lola]] cheers.',
        },
      },
    },
    {
      episode: 373,
      chapter: 481,
      value: {
        title: { it: 'La spina dritta', en: 'A straight spine' },
        body: {
          it: 'Ozu si rialza. Mentre [[brook|Brook]] porta [[monkey-d-luffy|Rufy]] in cima all’albero maestro, la ciurma si mette al lavoro: la pioggia di [[nami|Nami]] inzuppa Ozu, [[franky|Franky]] gli congela le gambe, la catena del timone gli viene avvolta intorno, e [[roronoa-zoro|Zoro]] e [[sanji|Sanji]] gli raddrizzano la spina dorsale. [[tony-tony-chopper|Chopper]] spiega che una spina dorsale dritta prende in pieno la forza di un colpo. Brook lancia Rufy giù dall’alto, e Rufy spezza la spina dorsale di Ozu con un pugno gigante. Ozu cade e non riesce più a muoversi. Poi [[gecko-moria|Moria]], gonfio di ombre rubate, gli strappa via l’ombra di Rufy, e il corpo del gigante torna immobile.',
          en: 'Oars gets up again. While [[brook|Brook]] carries [[monkey-d-luffy|Luffy]] to the top of the mast, the crew gets to work: [[nami|Nami]]’s rain soaks Oars, [[franky|Franky]] freezes his legs, the rudder chain is wrapped around him, and [[roronoa-zoro|Zoro]] and [[sanji|Sanji]] force his spine straight. [[tony-tony-chopper|Chopper]] explains that a straight spine takes the full force of a blow. Brook throws Luffy down from above, and Luffy shatters Oars’ spine with a giant punch. Oars falls and cannot move. Then [[gecko-moria|Moria]], swelling with stolen shadows, pulls Luffy’s shadow back out of him, and the giant’s body lies still once more.',
        },
      },
    },
  ],
} satisfies Record<string, Timeline<Story>>
