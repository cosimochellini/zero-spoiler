import type { Story } from '~/data/types'

/**
 * The scenes of the fifth story from chapter 100 to chapter 107.
 * A scene several characters share links none of them; what the film tells in
 * another way is left out of it, or waits for an entry with no `film`.
 */
export const PHOENIX_ARRIVAL_SCENES = {
  PH1_MUTTERING: {
    title: {
      en: 'The elf who talks to himself',
      it: 'L’elfo che parla da solo',
    },
    body: {
      en: 'Kreacher is the old house-elf of the Black family. At Grimmauld Place [[harry-potter|Harry]] hears him muttering to himself as he goes about the house. He insults the guests. For him Muggle-borns are scum, and so are the wizards who take their side. He also speaks to the portrait of [[sirius-black|Sirius]]’s mother, his old mistress.',
      it: 'Kreacher è il vecchio elfo domestico della famiglia Black. A Grimmauld Place [[harry-potter|Harry]] lo sente borbottare tra sé mentre gira per la casa. Insulta gli ospiti. Per lui chi è nato da Babbani è feccia, e lo sono anche i maghi che stanno dalla loro parte. Parla anche con il ritratto della madre di [[sirius-black|Sirius]], la sua vecchia padrona.',
    },
  },
  PH1_FAMILYTREE: {
    title: { en: 'A family on the wall', it: 'Una famiglia sul muro' },
    body: {
      en: 'In a room at Grimmauld Place the whole Black family tree covers a wall. Sirius shows it to [[harry-potter|Harry]]. He points to [[mrs-lestrange|Bellatrix Lestrange]], his cousin, who is a Death Eater. Sirius hated them all, he says. His parents were obsessed with pure blood, and thought that it made the Blacks better than anyone else. He never believed it, and the family disowned him.',
      it: 'In una stanza di Grimmauld Place l’albero genealogico dei Black copre tutta una parete. Sirius lo mostra a [[harry-potter|Harry]]. Gli indica [[mrs-lestrange|Bellatrix Lestrange]], sua cugina, che è una Mangiamorte. Li odiava tutti, dice. I suoi genitori erano fissati con il sangue puro, e pensavano che rendesse i Black migliori di chiunque altro. Lui non ci ha mai creduto, e la famiglia lo ha ripudiato.',
    },
  },
  PH1_MARRIEDOUT: {
    title: { en: 'A burn on the tapestry', it: 'Una bruciatura sull’arazzo' },
    body: {
      en: 'Andromeda comes from the Black family, which cares only about pure blood. Her two sisters marry pure-blood wizards, and the family is pleased. Andromeda marries Ted, who was born to Muggles. So her name is burnt off the family tapestry. [[sirius-black|Sirius]] shows [[harry-potter|Harry]] the place where it was. She is his favourite cousin, and she is the mother of [[nymphadora-tonks|Tonks]].',
      it: 'Andromeda viene dalla famiglia Black, a cui importa solo il sangue puro. Le sue due sorelle sposano maghi Purosangue, e la famiglia è contenta. Andromeda sposa Ted, che è nato da Babbani. Così il suo nome viene bruciato via dall’arazzo di famiglia. [[sirius-black|Sirius]] mostra a [[harry-potter|Harry]] il punto in cui si trovava. È la sua cugina preferita, ed è la madre di [[nymphadora-tonks|Tonks]].',
    },
  },
  PH1_UNCLEGOLD: {
    title: { en: 'Gold for a runaway', it: 'L’oro per chi è scappato' },
    body: {
      en: 'At sixteen [[sirius-black|Sirius]] cannot bear his family any longer and runs away from home. [[james-potter|James Potter]]’s parents take him in. Then his uncle Alphard leaves him a good sum of gold, and Sirius can live on his own. Alphard’s name has been burnt off the family tapestry as well. Sirius thinks that the gold is the reason. He tells [[harry-potter|Harry]] about it in front of the tapestry.',
      it: 'A sedici anni [[sirius-black|Sirius]] non sopporta più la sua famiglia e scappa di casa. I genitori di [[james-potter|James Potter]] lo accolgono. Poi lo zio Alphard gli lascia una bella somma d’oro, e Sirius può vivere da solo. Anche il nome di Alphard è stato bruciato via dall’arazzo di famiglia. Secondo Sirius il motivo è proprio l’oro. Lo racconta a [[harry-potter|Harry]] davanti all’arazzo.',
    },
  },
  PH1_YOUNGERBROTHER: {
    title: { en: 'The better son', it: 'Il figlio migliore' },
    body: {
      en: 'Regulus is [[sirius-black|Sirius]]’s younger brother. He believes what their parents say about pure blood, and they always tell Sirius that Regulus is a much better son. Regulus joins the Death Eaters, and his parents are proud of him. Then, Sirius says, he found out what [[lord-voldemort|Voldemort]] wanted him to do. He was frightened and tried to get out. But nobody can simply leave Voldemort, and Regulus was killed.',
      it: 'Regulus è il fratello minore di [[sirius-black|Sirius]]. Crede a quello che i genitori dicono sul sangue puro, e loro ripetono a Sirius che Regulus è un figlio molto migliore. Regulus si unisce ai Mangiamorte, e i genitori sono fieri di lui. Poi, racconta Sirius, scoprì che cosa voleva da lui [[lord-voldemort|Voldemort]]. Si spaventò e cercò di tirarsi indietro. Ma nessuno può lasciare Voldemort così facilmente, e Regulus fu ucciso.',
    },
  },
  PH1_BLACKAUNTS: {
    title: { en: 'Two relatives of Sirius', it: 'Due parenti di Sirius' },
    body: {
      en: '[[sirius-black|Sirius]] tells [[harry-potter|Harry]] about some of his relatives. One is his aunt Elladora. When a house-elf grew too old to carry a tea tray, she had its head cut off. It became a family custom, and the heads still hang on a wall at Grimmauld Place. Another is Araminta Meliflua, a cousin of Sirius’s mother. She tried to push through a law that would let wizards hunt Muggles.',
      it: '[[sirius-black|Sirius]] racconta a [[harry-potter|Harry]] di alcuni suoi parenti. Una è la zia Elladora. Quando un elfo domestico diventava troppo vecchio per portare il vassoio del tè, lei gli faceva tagliare la testa. Divenne un’usanza di famiglia, e le teste sono ancora appese a una parete di Grimmauld Place. Un’altra è Araminta Meliflua, una cugina della madre di Sirius. Cercò di far approvare una legge che permettesse ai maghi di dare la caccia ai Babbani.',
    },
  },
  PH1_THREELESTRANGES: {
    title: {
      en: 'The crime of the two brothers',
      it: 'Il delitto dei due fratelli',
    },
    body: {
      en: 'After the fall of [[lord-voldemort|Voldemort]], most people hope for peace. Rabastan and Rodolphus Lestrange want their master back. With Rodolphus’s wife [[mrs-lestrange|Bellatrix]] and [[mr-crouchs-son|Mr Crouch’s son]], they capture [[frank-longbottom|Frank Longbottom]] and his wife. They torture them to learn where Voldemort is, but the two know nothing. All four are sent to Azkaban for life. Beside the family tapestry [[sirius-black|Sirius]] tells [[harry-potter|Harry]] that Bellatrix is his cousin.',
      it: 'Dopo la caduta di [[lord-voldemort|Voldemort]] quasi tutti sperano nella pace. Rabastan e Rodolphus Lestrange rivogliono il loro padrone. Con [[mrs-lestrange|Bellatrix]], la moglie di Rodolphus, e con il [[mr-crouchs-son|figlio del signor Crouch]], catturano [[frank-longbottom|Frank Paciock]] e sua moglie. Li torturano per sapere dov’è Voldemort, ma i due non sanno niente. Tutti e quattro vengono condannati ad Azkaban a vita. Davanti all’arazzo di famiglia [[sirius-black|Sirius]] dice a [[harry-potter|Harry]] che Bellatrix è sua cugina.',
    },
  },
  PH1_DOXYWAR: {
    title: { en: 'War on the curtains', it: 'Guerra alle tende' },
    body: {
      en: 'Nobody has looked after [[sirius-black|Sirius]]’s family home for years, and it is full of pests. Molly decides to clean it from top to bottom, and everyone has to help. One morning they attack the drawing-room curtains, where the Doxies live: small winged creatures that bite. Molly, Ginny and the others spray them with a black potion that leaves them stunned. Then they take them away before they wake up. The cleaning goes on for days.',
      it: 'Da anni nessuno si prende cura della casa di famiglia di [[sirius-black|Sirius]], che è piena di creature fastidiose. Molly decide di pulirla da cima a fondo, e tutti devono aiutare. Una mattina attaccano le tende del salotto, dove vivono i Doxy: piccole creature alate che mordono. Molly, Ginny e gli altri li spruzzano con una pozione nera che li stordisce. Poi li portano via prima che si sveglino. Le pulizie vanno avanti per giorni.',
    },
  },
  PH1_PURPLEROBES: {
    title: { en: 'Forgiven, or almost', it: 'Perdonato, o quasi' },
    body: {
      en: 'Mundungus brings a load of stolen cauldrons to Grimmauld Place, and wants to keep them there. [[molly-weasley|Molly]] shouts at him: the headquarters of the Order is not a place to hide stolen goods. A few days later Ron is helping to clean the house. An old set of purple robes comes to life and tries to strangle him. It is Mundungus who sets him free. After that Molly is a little less angry with him.',
      it: 'Mundungus porta a Grimmauld Place un carico di calderoni rubati, e vuole tenerli lì. [[molly-weasley|Molly]] gli urla contro: il quartier generale dell’Ordine non è un posto per nascondere merce rubata. Qualche giorno dopo Ron aiuta a pulire la casa. Una vecchia veste viola prende vita e cerca di strangolarlo. È Mundungus a liberarlo. Da quel momento Molly è un po’ meno arrabbiata con lui.',
    },
  },
  PH1_SICKSWEETS: {
    title: {
      en: 'Sweets for boring lessons',
      it: 'Caramelle per lezioni noiose',
    },
    body: {
      en: 'Fred and George have a new invention, the Skiving Snackboxes. They are sweets with two halves of different colours. Eat one half in class and you are sick, so the teacher sends you out. Then you eat the other half, and you are well again. The twins try everything on themselves first. They want to open a joke shop, and [[harry-potter|Harry]] has given them the money to start. [[molly-weasley|Molly]] knows nothing about it.',
      it: 'Fred e George hanno una nuova invenzione, le Merendine Marinare. Sono caramelle con due metà di colore diverso. Mangi una metà in classe e stai male, così l’insegnante ti manda fuori. Poi mangi l’altra metà, e sei di nuovo in forma. I gemelli provano prima tutto su di sé. Vogliono aprire un negozio di scherzi, e [[harry-potter|Harry]] ha dato loro i soldi per cominciare. [[molly-weasley|Molly]] non ne sa niente.',
    },
  },
  PH1_LIFTBOX: {
    title: {
      en: 'Something alive in the box',
      it: 'Qualcosa di vivo nella scatola',
    },
    body: {
      en: '[[arthur-weasley|Arthur]] takes [[harry-potter|Harry]] to the Ministry of Magic on the morning of his hearing. By the lifts they meet Bob, who is carrying a box. Inside there is a chicken. It looks like any other chicken, except that it breathes fire. Bob works at the Ministry, like Arthur. For Harry it is one more strange thing in a place that he has never seen before.',
      it: '[[arthur-weasley|Arthur]] accompagna [[harry-potter|Harry]] al Ministero della Magia la mattina della sua udienza. Vicino agli ascensori incontrano Bob, che porta una scatola. Dentro c’è un pollo. Sembra un pollo come tutti gli altri, solo che sputa fuoco. Bob lavora al Ministero, come Arthur. Per Harry è un’altra cosa strana in un posto che non ha mai visto prima.',
    },
  },
  PH1_FRONTDESK: {
    title: {
      en: 'The man at the security desk',
      it: 'L’uomo al banco della sicurezza',
    },
    body: {
      en: 'Every visitor to the Ministry of Magic has to stop at Eric’s desk. He is badly shaven, wears bright blue robes and sounds very bored. He checks [[harry-potter|Harry]] with a thin golden rod and puts his wand on a strange pair of scales. Then he reads the name, and sees the scar. Suddenly he is not bored any more. But [[arthur-weasley|Arthur]] thanks him and pulls Harry away before he can ask anything.',
      it: 'Ogni visitatore del Ministero della Magia deve fermarsi al banco di Eric. È mal rasato, porta una veste azzurra sgargiante e ha la voce molto annoiata. Controlla [[harry-potter|Harry]] con una sottile asta dorata e mette la sua bacchetta su una strana bilancia. Poi legge il nome, e vede la cicatrice. All’improvviso non si annoia più. Ma [[arthur-weasley|Arthur]] lo ringrazia e trascina via Harry prima che possa chiedere qualcosa.',
    },
  },
  PH1_COURTROOMTEN: {
    title: { en: 'Five minutes late', it: 'Cinque minuti di ritardo' },
    body: {
      en: '[[harry-potter|Harry]]’s hearing is at nine, so he waits in Arthur’s office at the Ministry. Suddenly old Perkins, who works with Arthur, runs in out of breath. An urgent message has come: the time and place have been changed. The hearing starts at eight, in the old Courtroom Ten. It has already begun. Arthur and Harry race for the lift and then down the stairs. At the door Arthur has to stop. Harry must go in alone.',
      it: 'L’udienza di [[harry-potter|Harry]] è alle nove, e lui aspetta nell’ufficio di Arthur al Ministero. All’improvviso il vecchio Perkins, che lavora con Arthur, entra senza fiato. È arrivato un messaggio urgente: l’ora e il luogo sono cambiati. L’udienza comincia alle otto, nella vecchia aula numero dieci. È già iniziata. Arthur e Harry corrono all’ascensore e poi giù per le scale. Davanti alla porta Arthur deve fermarsi. Harry deve entrare da solo.',
    },
  },
  PH1_QUESTIONS: {
    title: { en: 'Awkward questions', it: 'Domande scomode' },
    body: {
      en: 'Tonks leads a double life. At the Ministry she is an Auror like the others, and nobody must learn that she also works for the Order of the Phoenix. On the morning of [[harry-potter|Harry]]’s hearing she has some news. Scrimgeour has been asking strange questions, to her and to [[kingsley-shacklebolt|Kingsley]]. She tells [[remus-lupin|Lupin]] that they will all have to be more careful. If the Ministry finds out, they could lose their jobs.',
      it: 'Tonks fa una doppia vita. Al Ministero è un’Auror come gli altri, e nessuno deve sapere che lavora anche per l’Ordine della Fenice. La mattina dell’udienza di [[harry-potter|Harry]] porta una notizia. Scrimgeour fa strane domande, a lei e a [[kingsley-shacklebolt|Kingsley]]. Lei dice a [[remus-lupin|Lupin]] che dovranno stare tutti più attenti. Se il Ministero lo scopre, potrebbero perdere il lavoro.',
    },
  },
  PH1_HEARING: {
    title: { en: 'In front of the Wizengamot', it: 'Davanti al Wizengamot' },
    body: {
      en: 'Harry has to explain why he did magic near a Muggle. The whole Wizengamot is there to judge him. [[cornelius-fudge|Cornelius Fudge]] keeps interrupting him, and does not believe that there were Dementors. Then Dumbledore arrives to defend him. The law, he says, allows magic when a life is in danger. Amelia Bones asks for a vote. She and most of the others vote for Harry, and he can go back to Hogwarts.',
      it: 'Harry deve spiegare perché ha fatto una magia vicino a un Babbano. A giudicarlo c’è tutto il Wizengamot. [[cornelius-fudge|Cornelius Caramell]] lo interrompe di continuo, e non crede che ci fossero dei Dissennatori. Poi arriva Silente a difenderlo. La legge, dice, permette la magia quando una vita è in pericolo. Amelia Bones chiede di votare. Lei e quasi tutti gli altri votano a favore di Harry, che può tornare a Hogwarts.',
    },
  },
  PH1_OLDWITNESS: {
    title: { en: 'The only witness', it: 'L’unica testimone' },
    body: {
      en: 'At [[harry-potter|Harry]]’s hearing nobody believes that Dementors came to Little Whinging. Then [[albus-dumbledore|Dumbledore]] calls a witness, and Mrs Figg walks in. She is nervous, and at first she does not make a good impression. [[amelia-bones|Amelia Bones]] asks her to describe the attack. Mrs Figg says that everything went cold, as if all the happiness had gone from the world. [[cornelius-fudge|Cornelius Fudge]] still does not want to believe her, but her words help Harry.',
      it: 'All’udienza di [[harry-potter|Harry]] nessuno crede che i Dissennatori siano arrivati a Little Whinging. Poi [[albus-dumbledore|Silente]] chiama una testimone, ed entra la signora Figg. È nervosa, e all’inizio non fa una bella impressione. [[amelia-bones|Amelia Bones]] le chiede di descrivere l’attacco. La signora Figg dice che tutto è diventato freddo, come se dal mondo fosse sparita ogni felicità. [[cornelius-fudge|Cornelius Caramell]] continua a non volerle credere, ma le sue parole aiutano Harry.',
    },
  },
  PH1_SWEETVOICE: {
    title: {
      en: 'A question in a sweet voice',
      it: 'Una domanda con voce dolce',
    },
    body: {
      en: 'At [[harry-potter|Harry]]’s hearing [[albus-dumbledore|Dumbledore]] says that the Dementors did not come to Little Whinging by chance. A witch sitting near [[cornelius-fudge|Cornelius Fudge]] speaks for the first time. It is Dolores Umbridge, and her voice is high and girlish. She must have misunderstood, she says. It sounded as if the Ministry itself had ordered an attack on the boy. Dumbledore answers politely that the Ministry should look into it. In the end she votes against Harry.',
      it: 'All’udienza di [[harry-potter|Harry]], [[albus-dumbledore|Silente]] dice che i Dissennatori non sono arrivati a Little Whinging per caso. Una strega seduta vicino a [[cornelius-fudge|Cornelius Caramell]] prende la parola per la prima volta. È Dolores Umbridge, e ha una voce acuta, da bambina. Deve aver capito male, dice. Sembrava quasi che fosse stato il Ministero a ordinare un attacco contro il ragazzo. Silente risponde con cortesia che il Ministero dovrebbe indagare. Alla fine lei vota contro Harry.',
    },
  },
  PH1_SCRIBE: {
    title: { en: 'The boy who would not look', it: 'Chi non alza lo sguardo' },
    body: {
      en: 'At [[harry-potter|Harry]]’s hearing somebody has to write down every word. It is Percy. Harry has spent whole summers in his family’s house, and expects at least a nod. Percy keeps his eyes on his parchment, as if they had never met. When [[cornelius-fudge|Cornelius Fudge]] makes a joke, he is ready to laugh. Afterwards he walks past Harry and his own father [[arthur-weasley|Arthur]] without a word.',
      it: 'All’udienza di [[harry-potter|Harry]] qualcuno deve scrivere ogni parola. È Percy. Harry ha passato intere estati a casa della sua famiglia, e si aspetta almeno un cenno. Percy tiene gli occhi sulla pergamena, come se non si fossero mai conosciuti. Quando [[cornelius-fudge|Cornelius Caramell]] fa una battuta, lui è pronto a ridere. Alla fine passa davanti a Harry e a suo padre [[arthur-weasley|Arthur]] senza una parola.',
    },
  },
  PH1_OLDPHOTO: {
    title: { en: 'The first Order', it: 'Il primo Ordine' },
    body: {
      en: '[[harry-potter|Harry]] is shown an old photograph of the first Order of the Phoenix. His parents are in it, among many smiling faces. Marlene McKinnon is there too. Two weeks after the picture was taken she was killed, and so was her whole family. Beside them are Frank and Alice, the parents of [[neville-longbottom|Neville]]. They did not die, but Death Eaters tortured them, and their fate was worse than death.',
      it: 'A [[harry-potter|Harry]] viene mostrata una vecchia fotografia del primo Ordine della Fenice. Ci sono i suoi genitori, in mezzo a tante facce sorridenti. C’è anche Marlene McKinnon. Due settimane dopo la foto fu uccisa, e con lei tutta la sua famiglia. Con loro ci sono Frank e Alice, i genitori di [[neville-longbottom|Neville]]. Non morirono, ma i Mangiamorte li torturarono, e il loro destino fu peggiore della morte.',
    },
  },
  PH1_BROTHERS: {
    title: { en: 'Five against two', it: 'Cinque contro due' },
    body: {
      en: 'Gideon and Fabian Prewett are brothers, and both belong to the first Order of the Phoenix. During the war against [[lord-voldemort|Voldemort]] the Death Eaters come for them. It takes five of them to kill the two brothers, who fight like heroes. Many years later [[alastor-moody|Moody]] shows [[harry-potter|Harry]] an old photograph. Gideon is still there, among his friends.',
      it: 'Gideon e Fabian Prewett sono fratelli, e fanno parte tutti e due del primo Ordine della Fenice. Durante la guerra contro [[lord-voldemort|Voldemort]] i Mangiamorte vengono a cercarli. Ce ne vogliono cinque per uccidere i due fratelli, che combattono da eroi. Molti anni dopo [[alastor-moody|Moody]] mostra a [[harry-potter|Harry]] una vecchia fotografia. Gideon è ancora lì, in mezzo ai suoi amici.',
    },
  },
  PH1_FACES: {
    title: {
      en: 'The faces in the photograph',
      it: 'I volti nella fotografia',
    },
    body: {
      en: 'At a party Moody takes [[harry-potter|Harry]] aside and shows him an old photograph of the first Order of the Phoenix. He points to the faces and says what happened to each. Edgar Bones, the brother of [[amelia-bones|Amelia Bones]], was killed with his whole family. Of Benjy Fenwick they found only pieces. Caradoc Dearborn disappeared, and his body was never found. [[lord-voldemort|Voldemort]] killed Dorcas Meadowes himself. In the picture they all smile and wave. Harry does not want to look at it any longer.',
      it: 'Durante una festa Moody prende da parte [[harry-potter|Harry]] e gli mostra una vecchia fotografia del primo Ordine della Fenice. Indica i volti e dice che fine ha fatto ciascuno. Edgar Bones, il fratello di [[amelia-bones|Amelia Bones]], fu ucciso con tutta la famiglia. Di Benjy Fenwick trovarono solo dei pezzi. Caradoc Dearborn sparì, e il suo corpo non fu mai trovato. [[lord-voldemort|Voldemort]] uccise di persona Dorcas Meadowes. Nella foto sorridono tutti e salutano con la mano. Harry non vuole più guardarla.',
    },
  },
  PH1_BADGES: {
    title: { en: 'Two badges', it: 'Due distintivi' },
    body: {
      en: 'On the last day of the holidays the letters from Hogwarts arrive. A badge falls out of Ron’s: he is a Gryffindor prefect. He can hardly believe it, and neither can anybody else. Hermione has one too. She runs in, sure that the other prefect is [[harry-potter|Harry]]. [[molly-weasley|Molly]] is so proud that she promises Ron a new broom. Harry congratulates them, but he is hurt. Later he learns that his father was not a prefect either, and feels better.',
      it: 'L’ultimo giorno di vacanza arrivano le lettere da Hogwarts. Da quella di Ron cade un distintivo: è prefetto di Grifondoro. Quasi non ci crede, e nemmeno gli altri. Anche Hermione ne ha uno. Entra di corsa, sicura che l’altro prefetto sia [[harry-potter|Harry]]. [[molly-weasley|Molly]] è così fiera che promette a Ron una scopa nuova. Harry si congratula con loro, ma ci resta male. Più tardi scopre che nemmeno suo padre era prefetto, e si sente meglio.',
    },
  },
  PH1_WORSTFEAR: {
    title: { en: 'In the drawing room', it: 'Nel salotto' },
    body: {
      en: 'A Boggart is hiding in a desk at Grimmauld Place, and Molly goes up alone to get rid of it. A Boggart takes the shape of what a person fears most. [[harry-potter|Harry]] finds her in tears. In front of her lies [[ron-weasley|Ron]], dead on the floor, and then the others in her family, one after another. At last Harry sees himself. Lupin arrives and drives the Boggart away. He tells Molly that this time the Order is better prepared.',
      it: 'In una scrivania di Grimmauld Place si nasconde un Molliccio, e Molly sale da sola a liberarsene. Un Molliccio prende la forma di ciò che una persona teme di più. [[harry-potter|Harry]] la trova in lacrime. Davanti a lei c’è [[ron-weasley|Ron]], morto sul pavimento, e poi gli altri della famiglia, uno dopo l’altro. Alla fine Harry vede se stesso. Arriva Lupin e scaccia il Molliccio. Dice a Molly che questa volta l’Ordine è più preparato.',
    },
  },
  PH1_SINGERSTORY: {
    title: {
      en: 'The singer and the murderer',
      it: 'Il cantante e l’assassino',
    },
    body: {
      en: 'On the train [[harry-potter|Harry]] reads a strange article in The Quibbler. Doris Purkiss says that [[sirius-black|Sirius Black]] is innocent, because he is really somebody else: Stubby Boardman, the singer of the Hobgoblins. Stubby left the stage after a turnip hit him on the ear at a concert. On the night of the murders, Doris claims, he was having a candlelit dinner with her. Harry knows that Sirius is innocent, but not for this reason. The story is nonsense.',
      it: 'In treno [[harry-potter|Harry]] legge uno strano articolo sul Cavillo. Doris Purkiss sostiene che [[sirius-black|Sirius Black]] è innocente, perché in realtà è un altro: Stubby Boardman, il cantante degli Hobgoblins. Stubby lasciò le scene dopo che una rapa lo colpì all’orecchio durante un concerto. La notte degli omicidi, dice Doris, lui era a una cena romantica con lei. Harry sa che Sirius è innocente, ma non per questo motivo. La storia è una sciocchezza.',
    },
  },
  PH1_UPSIDEDOWN: {
    title: {
      en: 'The girl with the magazine',
      it: 'La ragazza con la rivista',
    },
    body: {
      en: 'On the way to Hogwarts [[harry-potter|Harry]] meets Luna, a girl with fair hair who is reading a magazine upside down. At the station he sees something new. Strange animals are pulling the carriages to the castle. [[ron-weasley|Ron]] and [[hermione-granger|Hermione]] see nothing at all, and Harry is afraid that something is wrong with him. Luna tells him not to worry. She can see them too, and he is just as sane as she is.',
      it: 'Nel viaggio verso Hogwarts [[harry-potter|Harry]] conosce Luna, una ragazza dai capelli chiari che legge una rivista al contrario. Alla stazione vede qualcosa di nuovo. Strani animali tirano le carrozze che portano al castello. [[ron-weasley|Ron]] e [[hermione-granger|Hermione]] non vedono proprio niente, e Harry teme di avere qualcosa che non va. Luna gli dice di non preoccuparsi. Li vede anche lei, e lui è sano di mente proprio quanto lei.',
    },
  },
  PH1_STINKSAP: {
    title: { en: 'A plant with boils', it: 'Una pianta piena di bolle' },
    body: {
      en: 'For his birthday Neville gets a very rare plant. His great-uncle Algie has brought it back from Assyria. It looks like a small grey cactus, with boils instead of spines. On the train Neville is proud to show it to [[harry-potter|Harry]], [[ginny-weasley|Ginny]] and [[luna-lovegood|Luna]]. He pokes it with his quill to show what it can do. Thick, smelly green juice squirts over everyone. Just then [[cho-chang|Cho]] opens the door to say hello. Ginny cleans it all up with a spell.',
      it: 'Per il compleanno Neville riceve una pianta molto rara. Il prozio Algie l’ha portata dall’Assiria. Sembra un piccolo cactus grigio, con le bolle al posto delle spine. In treno Neville la mostra tutto fiero a [[harry-potter|Harry]], [[ginny-weasley|Ginny]] e [[luna-lovegood|Luna]]. La punge con la piuma per far vedere che cosa sa fare. Un liquido verde, denso e puzzolente schizza addosso a tutti. Proprio allora [[cho-chang|Cho]] apre la porta per salutare. Ginny ripulisce tutto con un incantesimo.',
    },
  },
  PH1_BLACKDOG: {
    title: { en: 'A dog on the platform', it: 'Un cane sul binario' },
    body: {
      en: '[[alastor-moody|Moody]] wants a guard for [[harry-potter|Harry]] on the way to the train. Tonks goes with him, disguised as an old woman. Sirius has not left Grimmauld Place for weeks, and cannot bear it any longer. He turns into a big black dog and comes along, though [[molly-weasley|Molly]] thinks that it is a bad idea. Harry is happy to have him there. But on the train [[draco-malfoy|Draco]] makes a remark about dogs, and Harry begins to worry.',
      it: '[[alastor-moody|Moody]] vuole una scorta per [[harry-potter|Harry]] fino al treno. Tonks va con lui, travestita da vecchia. Sirius non esce da Grimmauld Place da settimane, e non ce la fa più. Si trasforma in un grosso cane nero e li accompagna, anche se per [[molly-weasley|Molly]] è una pessima idea. Harry è felice di averlo lì. Ma in treno [[draco-malfoy|Draco]] fa una battuta sui cani, e Harry comincia a preoccuparsi.',
    },
  },
  PH1_PREFECTS: {
    title: { en: 'The new prefects', it: 'I nuovi prefetti' },
    body: {
      en: 'On the train [[ron-weasley|Ron]] and [[hermione-granger|Hermione]] come back from the prefects’ carriage and tell [[harry-potter|Harry]] who the others are. Ravenclaw has Anthony Goldstein and Padma Patil, and Hufflepuff has Ernie Macmillan and Hannah Abbott. For Slytherin there are Draco Malfoy and Pansy Parkinson, and nobody is pleased about that. Prefects can punish other students. Soon Draco comes to the compartment to enjoy his new power.',
      it: 'In treno [[ron-weasley|Ron]] e [[hermione-granger|Hermione]] tornano dalla carrozza dei prefetti e dicono a [[harry-potter|Harry]] chi sono gli altri. Per Corvonero ci sono Anthony Goldstein e Padma Patil, per Tassorosso Ernie Macmillan e Hannah Abbott. Per Serpeverde ci sono Draco Malfoy e Pansy Parkinson, e nessuno ne è contento. I prefetti possono punire gli altri studenti. Poco dopo Draco arriva nello scompartimento a godersi il suo nuovo potere.',
    },
  },
  PH1_FIRSTANDLAST: {
    title: { en: 'The Hat gives a warning', it: 'L’avvertimento del Cappello' },
    body: {
      en: 'Before the Sorting the Hat always sings. This year its song is different. Danger is coming from outside, it says, and the four houses must stand together. Then [[minerva-mcgonagall|Professor McGonagall]] calls the new students. The first is Euan Abercrombie, a frightened boy with big ears, who goes to Gryffindor. The last is Rose Zeller, who goes to Hufflepuff. At the table [[harry-potter|Harry]] smiles at Euan. The boy has heard the stories in the newspaper, and looks terrified.',
      it: 'Prima dello Smistamento il Cappello canta sempre. Quest’anno la sua canzone è diversa. Il pericolo viene da fuori, dice, e le quattro Case devono restare unite. Poi la [[minerva-mcgonagall|professoressa McGranitt]] chiama i nuovi studenti. Il primo è Euan Abercrombie, un bambino spaventato con le orecchie grandi, che va a Grifondoro. L’ultima è Rose Zeller, che va a Tassorosso. A tavola [[harry-potter|Harry]] sorride a Euan. Il bambino ha sentito le storie del giornale, e sembra terrorizzato.',
    },
  },
  PH1_WELCOMESPEECH: {
    title: { en: 'A very long speech', it: 'Un discorso molto lungo' },
    body: {
      en: 'At the welcome feast [[albus-dumbledore|Dumbledore]] presents the new teacher of Defence Against the Dark Arts. It is Dolores Umbridge, who works for the Ministry. She decides to make a speech of her own, and talks to the students as if they were small children. Progress for its own sake must be discouraged, she says, and some practices should be forbidden. Most of the school stops listening. At the end only a few people clap.',
      it: 'Al banchetto di benvenuto [[albus-dumbledore|Silente]] presenta la nuova insegnante di Difesa contro le Arti Oscure. È Dolores Umbridge, che lavora per il Ministero. Lei decide di fare un discorso tutto suo, e parla agli studenti come se fossero bambini piccoli. Il progresso fine a se stesso va scoraggiato, dice, e certe pratiche andrebbero proibite. Quasi tutta la scuola smette di ascoltare. Alla fine applaudono in pochi.',
    },
  },
  PH1_ROOMMATES: {
    title: { en: 'The quarrel with Seamus', it: 'La lite con Seamus' },
    body: {
      en: 'On the first evening at Hogwarts Seamus is cold to Harry. His mother did not want him to come back to school, because of Harry and [[albus-dumbledore|Dumbledore]]. She believes what the Daily Prophet writes about them. Seamus does not know what to believe about the night [[cedric-diggory|Cedric]] died. Harry loses his temper and insults Seamus’s mother, and the two boys shout at each other. Ron comes in and takes Harry’s side: he believes him.',
      it: 'La prima sera a Hogwarts Seamus è freddo con Harry. Sua madre non voleva che tornasse a scuola, per colpa di Harry e di [[albus-dumbledore|Silente]]. Lei crede a quello che la Gazzetta del Profeta scrive di loro. Seamus non sa che cosa credere sulla notte in cui è morto [[cedric-diggory|Cedric]]. Harry perde la calma e insulta la madre di Seamus, e i due si urlano contro. Arriva Ron e si schiera con Harry: lui gli crede.',
    },
  },
  PH1_CANCELLED: {
    title: { en: 'No more newspaper', it: 'Basta con il giornale' },
    body: {
      en: 'In the dormitory [[seamus-finnigan|Seamus]] has just called [[harry-potter|Harry]] a liar. [[ron-weasley|Ron]] asks if anybody else has a problem with Harry. Dean answers that his parents are Muggles: they know nothing about it, and he will not tell them. Neville says that his grandmother believes Harry. It is the Daily Prophet that has gone wrong, in her opinion, so she has stopped buying it. If [[albus-dumbledore|Dumbledore]] says that [[lord-voldemort|Voldemort]] is back, then he is back.',
      it: 'In dormitorio [[seamus-finnigan|Seamus]] ha appena dato del bugiardo a [[harry-potter|Harry]]. [[ron-weasley|Ron]] chiede se qualcun altro ha problemi con Harry. Dean risponde che i suoi genitori sono Babbani: non ne sanno niente, e lui non glielo dirà. Neville dice che sua nonna crede a Harry. Secondo lei è la Gazzetta del Profeta a essere peggiorata, così non la compra più. Se [[albus-dumbledore|Silente]] dice che [[lord-voldemort|Voldemort]] è tornato, allora è tornato.',
    },
  },
  PH1_EXAMNERVES: {
    title: { en: 'The year of the exams', it: 'L’anno degli esami' },
    body: {
      en: '[[harry-potter|Harry]], [[ron-weasley|Ron]] and [[hermione-granger|Hermione]] will take their O.W.L. exams this year. [[fred-weasley|Fred]] and [[george-weasley|George]] remember how it was in their own year. People were crying and losing their tempers. Patricia Stimpson kept feeling faint. Kenneth Towler came out in boils, and everyone thought that it was nerves. But then Fred remembers the truth: he had put a powder in Kenneth’s pyjamas.',
      it: 'Quest’anno [[harry-potter|Harry]], [[ron-weasley|Ron]] e [[hermione-granger|Hermione]] daranno gli esami dei G.U.F.O. [[fred-weasley|Fred]] e [[george-weasley|George]] ricordano com’è andata al loro anno. C’era chi piangeva e chi perdeva la calma. Patricia Stimpson si sentiva sempre svenire. Kenneth Towler si riempì di bolle, e sembrava colpa dei nervi. Ma poi Fred ricorda la verità: gli aveva messo una polvere nel pigiama.',
    },
  },
  PH1_NOSPELLS: {
    title: {
      en: 'A lesson without spells',
      it: 'Una lezione senza incantesimi',
    },
    body: {
      en: 'In Umbridge’s first lesson the students will only read about defence. Hermione points out that the textbook says nothing about using spells. Umbridge answers that they do not need them: nobody wants to attack children. Harry says that [[lord-voldemort|Voldemort]] does. Umbridge tells the class that his return is a lie. Harry says that he saw him, and gets a detention. He asks her how [[cedric-diggory|Cedric]] died, then. A tragic accident, she says. Harry shouts that it was murder.',
      it: 'Nella prima lezione della Umbridge gli studenti dovranno solo leggere testi sulla difesa. Hermione fa notare che il libro non dice niente sull’uso degli incantesimi. La Umbridge risponde che non ne hanno bisogno: nessuno vuole attaccare dei ragazzi. Harry dice che [[lord-voldemort|Voldemort]] lo vuole. La Umbridge dice alla classe che il suo ritorno è una bugia. Harry risponde di averlo visto, e finisce in punizione. Allora le chiede com’è morto [[cedric-diggory|Cedric]]. Un tragico incidente, dice lei. Harry grida che è stato un omicidio.',
    },
  },
  PH1_SLINKHARD: {
    title: {
      en: 'The book that nobody wants to read',
      it: 'Il libro che nessuno vuole leggere',
    },
    body: {
      en: 'Wilbert Slinkhard has written a book on Defence Against the Dark Arts, and the Ministry approves of it. [[dolores-umbridge|Umbridge]] makes [[harry-potter|Harry]]’s class read it in silence, chapter by chapter. Slinkhard would rather avoid any kind of fight. His pages never explain how to use a spell to defend yourself. [[hermione-granger|Hermione]] does not open her copy: she puts her hand up and waits.',
      it: 'Wilbert Slinkhard ha scritto un libro di Difesa contro le Arti Oscure, e il Ministero lo approva. La [[dolores-umbridge|Umbridge]] lo fa leggere in silenzio alla classe di [[harry-potter|Harry]], un capitolo alla volta. Slinkhard preferisce evitare ogni tipo di scontro. Le sue pagine non spiegano mai come usare un incantesimo per difendersi. [[hermione-granger|Hermione]] non apre la sua copia: alza la mano e aspetta.',
    },
  },
  PH1_DREAMBOOK: {
    title: { en: 'Homework while you sleep', it: 'Compiti da fare dormendo' },
    body: {
      en: 'In Divination Professor Trelawney has put a book on every table. It is The Dream Oracle by Inigo Imago, and it explains how to read the future in dreams. Dreams may well come up in the exam, she says. The students have to tell each other their latest dream and look for its meaning in the book. Then she gives them homework: a dream diary for a whole month. [[harry-potter|Harry]] and [[ron-weasley|Ron]] are not happy.',
      it: 'In Divinazione la professoressa Cooman ha messo un libro su ogni tavolo. È L’Oracolo dei sogni di Inigo Imago, e spiega come leggere il futuro nei sogni. Dice che i sogni potrebbero benissimo uscire all’esame. Gli studenti devono raccontarsi a vicenda l’ultimo sogno e cercarne il significato nel libro. Poi lei assegna i compiti: un diario dei sogni per un mese intero. [[harry-potter|Harry]] e [[ron-weasley|Ron]] non sono contenti.',
    },
  },
  PH1_MUSTNOTLIE: {
    title: { en: 'Lines without ink', it: 'Righe senza inchiostro' },
    body: {
      en: 'Harry has said in class that [[lord-voldemort|Voldemort]] is back, and now he goes to Umbridge’s office for his detention. He has to write “I must not tell lies”, and she gives him a special quill. She does not give him any ink. As soon as he writes, he feels a sharp pain. The words are cutting into the back of his hand, and he is writing with his own blood. Umbridge watches him and smiles. Harry says nothing, because he does not want her to see that it hurts.',
      it: 'Harry ha detto in classe che [[lord-voldemort|Voldemort]] è tornato, e ora va nell’ufficio della Umbridge per la punizione. Deve scrivere “Non devo dire bugie”, e lei gli dà una piuma speciale. Non gli dà l’inchiostro. Appena scrive, sente un dolore acuto. Le parole gli si incidono sul dorso della mano, e sta scrivendo con il suo stesso sangue. La Umbridge lo guarda e sorride. Harry non dice niente, perché non vuole farle vedere che gli fa male.',
    },
  },
  PH1_KEEPERTRIAL: {
    title: { en: 'Three good candidates', it: 'Tre buoni candidati' },
    body: {
      en: 'Gryffindor needs a new Keeper, and Angelina, the new captain, holds a trial. Vicky Frobisher and Geoffrey Hooper both fly very well. But Vicky belongs to many clubs, and says that the Charms Club would come before Quidditch. Geoffrey complains about everything. So Angelina chooses [[ron-weasley|Ron]], who was not as good as either of them. She tells [[harry-potter|Harry]] so herself. She hopes that he will improve with practice.',
      it: 'A Grifondoro serve un nuovo Portiere, e Angelina, la nuova capitana, organizza una prova. Vicky Frobisher e Geoffrey Hooper volano tutti e due molto bene. Ma Vicky fa parte di tanti club, e dice che il Club di Incantesimi verrebbe prima del Quidditch. Geoffrey si lamenta di tutto. Così Angelina sceglie [[ron-weasley|Ron]], che non è stato bravo quanto loro due. Lo dice lei stessa a [[harry-potter|Harry]]. Spera che con l’allenamento migliori.',
    },
  },
  PH1_HIDINGPLACE: {
    title: { en: 'Behind a statue', it: 'Dietro una statua' },
    body: {
      en: 'Late one evening [[harry-potter|Harry]] is walking along the seventh floor. Somebody is hiding behind the statue of Lachlan the Lanky. It is Ron, with his new broom in his hand. He has been practising in secret, because he wants to become Gryffindor’s new Keeper. He was hiding from [[fred-weasley|Fred]] and [[george-weasley|George]], who would only laugh at him. Harry does not laugh. He thinks that it is a great idea.',
      it: 'Una sera tardi [[harry-potter|Harry]] cammina per il settimo piano. Qualcuno si nasconde dietro la statua di Lachlan the Lanky. È Ron, con in mano la scopa nuova. Si allena di nascosto, perché vuole diventare il nuovo Portiere di Grifondoro. Si nascondeva da [[fred-weasley|Fred]] e [[george-weasley|George]], che riderebbero di lui. Harry non ride. Gli sembra un’ottima idea.',
    },
  },
  PH1_TESTERS: {
    title: { en: 'Volunteers for a test', it: 'Volontari per una prova' },
    body: {
      en: 'In the common room some first-years suddenly faint, one after another. Fred, George and Lee have paid them to try their new sweets, and are taking notes. Hermione is a prefect, and she is furious. The twins say that there is no danger, because they have tried them on themselves. They do not seem afraid of a punishment. So Hermione finds something better: she will write to [[molly-weasley|their mother]]. The twins go pale and give in.',
      it: 'Nella sala comune alcuni studenti del primo anno svengono all’improvviso, uno dopo l’altro. Fred, George e Lee li hanno pagati per provare le loro nuove caramelle, e prendono appunti. Hermione è prefetto, ed è furiosa. I gemelli dicono che non c’è pericolo, perché le hanno provate su di sé. Una punizione non sembra spaventarli. Così Hermione trova di meglio: scriverà a [[molly-weasley|loro madre]]. I gemelli impallidiscono e cedono.',
    },
  },
  PH1_HAGRIDGONE: {
    title: { en: 'The missing teacher', it: 'L’insegnante che manca' },
    body: {
      en: 'Professor Grubbly-Plank is teaching Care of Magical Creatures again. She shows the class some Bowtruckles, small creatures that look like twigs. [[harry-potter|Harry]] asks her where [[rubeus-hagrid|Hagrid]] is, and she tells him that it is none of his business. Draco has heard, and he enjoys it. Perhaps Hagrid will be sacked even if he does come back, he says. His father has told him so. Harry has to make a great effort not to answer.',
      it: 'La professoressa Caporal insegna di nuovo Cura delle Creature Magiche. Mostra alla classe degli Asticelli, piccole creature che sembrano rametti. [[harry-potter|Harry]] le chiede dov’è [[rubeus-hagrid|Hagrid]], e lei risponde che la cosa non lo riguarda. Draco ha sentito, e si diverte. Forse Hagrid verrà licenziato anche se torna, dice. Glielo ha detto suo padre. Harry deve fare un grande sforzo per non rispondere.',
    },
  },
} satisfies Record<string, Story>
