import type { Story, Timeline } from '~/data/types'

import { AZKABAN_OPENING_SCENES } from './prisoner-of-azkaban-opening.scenes'
import { AZKABAN_SCHOOL_SCENES } from './prisoner-of-azkaban-school.scenes'
import { NOT_SHOWN } from './saga'

/**
 * The scenes of the last chapters of the third story.
 * A scene several characters share links none of them; what the film tells in
 * another way is left out of it, or waits for an entry with no `film`.
 */
const AZKABAN_ENDING_SCENES = {
  SMACK: {
    title: {
      en: 'The blow nobody expected',
      it: 'Il colpo che nessuno si aspettava',
    },
    body: {
      en: '[[rubeus-hagrid|Hagrid]] is in despair over [[buckbeak|Buckbeak]], who has been sentenced to death. Draco finds it very funny, and makes fun of it in front of his friends. [[harry-potter|Harry]] and [[ron-weasley|Ron]] are there too, but it is Hermione who loses her temper. She walks up to Draco and hits him in the face. He is so stunned that he does not fight back, and goes off with his friends. Ron has never admired her so much.',
      it: '[[rubeus-hagrid|Hagrid]] è disperato per [[buckbeak|Fierobecco]], che è stato condannato a morte. Draco lo trova molto divertente, e ci scherza sopra davanti ai suoi amici. Ci sono anche [[harry-potter|Harry]] e [[ron-weasley|Ron]], ma è Hermione a perdere la calma. Va dritta da Draco e lo colpisce in faccia. Lui è così sbalordito che non reagisce, e se ne va con i suoi amici. Ron non l’ha mai ammirata tanto.',
    },
  },
  WALKOUT: {
    title: { en: 'A pupil walks out', it: 'Un’allieva se ne va' },
    body: {
      en: 'Trelawney’s class is learning to see the future in a crystal ball. [[hermione-granger|Hermione]] has never believed in the subject, and she does not hide it. Trelawney tells her that she has no gift for it at all, and is not kind about it. Hermione has had enough. She picks up her things and walks out of the classroom. She never comes back to Divination. She is the best student in her year, and this is the only subject she cannot stand.',
      it: 'La classe della Cooman impara a vedere il futuro in una sfera di cristallo. [[hermione-granger|Hermione]] non ha mai creduto in questa materia, e non lo nasconde. La Cooman le dice che non è per niente portata, e non usa parole gentili. Hermione ne ha abbastanza. Prende le sue cose ed esce dall’aula. Non torna più a Divinazione. È la migliore studentessa del suo anno, e questa è l’unica materia che non sopporta.',
    },
  },
  ROUGHPLAY: {
    title: {
      en: 'Chasers who do not play fair',
      it: 'Cacciatori che giocano sporco',
    },
    body: {
      en: 'Warrington and Montague are Chasers for Slytherin in the match that decides the Cup. [[lee-jordan|Lee Jordan]], who is commentating, says that the captain has picked his players for size and not for skill. Warrington is hit by a Bludger and loses the ball, and Gryffindor scores. Montague flies at [[katie-bell|Katie Bell]] and grabs her head instead of the ball. Katie manages to stay on her broom, and Gryffindor gets a penalty.',
      it: 'Warrington e Montague sono Cacciatori di Serpeverde nella partita che decide la Coppa. [[lee-jordan|Lee Jordan]], che fa la telecronaca dagli spalti, dice che il capitano ha scelto i giocatori per la stazza e non per la bravura. Warrington viene colpito da un Bolide e perde la palla, e Grifondoro segna. Montague si lancia su [[katie-bell|Katie Bell]] e le afferra la testa invece della palla. Katie riesce a restare sulla scopa, e Grifondoro ottiene un rigore.',
    },
  },
  CLUBS: {
    title: { en: 'Two clubs in the air', it: 'Due mazze per aria' },
    body: {
      en: 'Derrick and Bole are Slytherin’s Beaters in the final against Gryffindor. They fly at [[harry-potter|Harry]] from both sides with their clubs raised. Harry shoots upwards at the last moment, and the two crash into each other. Bole also hits [[alicia-spinnet|Alicia Spinnet]], and claims that he mistook her for a Bludger. Later both of them aim at [[oliver-wood|Oliver Wood]], when the rules do not allow it. For each of these two fouls Gryffindor is given a penalty.',
      it: 'Derrick e Bole sono i Battitori di Serpeverde nella finale contro Grifondoro. Si lanciano su [[harry-potter|Harry]] da due lati con le mazze alzate. Harry schizza verso l’alto all’ultimo momento, e i due si scontrano. Bole colpisce anche [[alicia-spinnet|Alicia Spinnet]], e sostiene di averla scambiata per un Bolide. Più tardi tutti e due prendono di mira [[oliver-wood|Oliver Baston]], quando le regole non lo permettono. Per ognuno di questi due falli Grifondoro ottiene un rigore.',
    },
  },
  CUP: {
    title: { en: 'The Cup at last', it: 'Finalmente la Coppa' },
    body: {
      en: 'Gryffindor and Slytherin play for the Quidditch Cup. To win it, Gryffindor must be more than fifty points ahead before Harry catches the Snitch. Oliver has told him so a hundred times. Slytherin commits one foul after another, and Gryffindor pulls ahead. Then Harry sees that [[draco-malfoy|Draco]] is almost on the Snitch. He dives, and gets there first. The crowd pours on to the pitch. Oliver, in tears, hands Harry the Cup.',
      it: 'Grifondoro e Serpeverde si giocano la Coppa del Quidditch. Per vincerla Grifondoro deve avere più di cinquanta punti di vantaggio prima che Harry prenda il Boccino. Oliver glielo ha ripetuto cento volte. Serpeverde commette un fallo dopo l’altro, e Grifondoro va avanti. Poi Harry vede che [[draco-malfoy|Draco]] ha quasi preso il Boccino. Si lancia in picchiata e arriva per primo. La folla invade il campo. Oliver, in lacrime, consegna la Coppa a Harry.',
    },
  },
  TRANCE: {
    title: { en: 'A voice that is not hers', it: 'Una voce che non è la sua' },
    body: {
      en: '[[harry-potter|Harry]] is alone with Trelawney in her classroom. All at once she goes stiff and begins to speak in a harsh voice that is not her own. She says that a servant will break free that very night and go back to his master. She does not say who he is. Harry had never taken her predictions seriously, but this one frightens him.',
      it: '[[harry-potter|Harry]] è solo con la Cooman nella sua aula. All’improvviso lei si irrigidisce e comincia a parlare con una voce aspra che non è la sua. Dice che quella notte stessa un servo si libererà e tornerà dal suo padrone. Non dice chi sia. Harry non aveva mai preso sul serio le sue previsioni, ma questa gli fa paura.',
    },
  },
  SUNSET: {
    title: { en: 'The evening of the axe', it: 'La sera dell’ascia' },
    body: {
      en: 'The day set for Buckbeak’s execution has come. [[harry-potter|Harry]], [[ron-weasley|Ron]] and [[hermione-granger|Hermione]] go to keep Hagrid company in his hut. Buckbeak is tied up outside. Then they see the Minister, [[albus-dumbledore|Dumbledore]] and Macnair, the executioner with his axe, coming down from the castle. Hagrid sends the three away by the back. From a distance they hear the axe come down, and all three are shaken.',
      it: 'È arrivato il giorno fissato per l’esecuzione di Fierobecco. [[harry-potter|Harry]], [[ron-weasley|Ron]] e [[hermione-granger|Hermione]] vanno a fare compagnia a Hagrid nella sua capanna. Fierobecco è legato lì fuori. Poi vedono scendere dal castello il Ministro, [[albus-dumbledore|Silente]] e Macnair, il boia con l’ascia. Hagrid manda via i tre ragazzi dal retro. Da lontano sentono il colpo dell’ascia, e tutti e tre restano sconvolti.',
    },
  },
  FOUNDRAT: {
    title: { en: 'Alive after all', it: 'Vivo, dopotutto' },
    body: {
      en: '[[ron-weasley|Ron]] has given Scabbers up for dead, and has blamed [[hermione-granger|Hermione]]’s cat for months. On the evening of [[buckbeak|Buckbeak]]’s execution the three friends are in [[rubeus-hagrid|Hagrid]]’s hut. There, of all places, the rat turns up alive. Ron owes Hermione an apology. He takes Scabbers back, but the rat struggles and wants to get away.',
      it: '[[ron-weasley|Ron]] dà Crosta per morto, e da mesi incolpa il gatto di [[hermione-granger|Hermione]]. La sera dell’esecuzione di [[buckbeak|Fierobecco]] i tre amici sono nella capanna di [[rubeus-hagrid|Hagrid]]. Proprio lì il topo salta fuori, vivo. Ron deve delle scuse a Hermione. Riprende con sé Crosta, ma il topo si agita e vuole scappare.',
    },
  },
  DRAGGED: {
    title: { en: 'Under the tree', it: 'Sotto l’albero' },
    body: {
      en: '[[scabbers|Scabbers]] slips out of Ron’s hands, and Ron runs after him. He has just caught him when a huge black dog leaps out of the dark. The dog seizes Ron and drags him into a hole among the roots of the Whomping Willow. Ron’s leg is badly hurt. [[harry-potter|Harry]] and [[hermione-granger|Hermione]] get past the branches and follow him down a tunnel. It comes out in the Shrieking Shack, and there they find Ron.',
      it: '[[scabbers|Crosta]] scivola dalle mani di Ron, che gli corre dietro. Lo ha appena ripreso quando dal buio salta fuori un enorme cane nero. Il cane afferra Ron e lo trascina in un buco tra le radici del Platano Picchiatore. Ron ha una gamba ferita gravemente. [[harry-potter|Harry]] e [[hermione-granger|Hermione]] superano i rami e lo seguono in una galleria. La galleria sbuca nella Stamberga Strillante, e lì trovano Ron.',
    },
  },
  PAWPRINTS: {
    title: { en: 'The man behind the door', it: 'L’uomo dietro la porta' },
    body: {
      en: '[[harry-potter|Harry]] and [[hermione-granger|Hermione]] reach the room where the dog has taken [[ron-weasley|Ron]]. It is a trap, Ron warns them. The dog is a man: Sirius Black, who can turn into an animal. Black says that only one person will die that night. Harry throws himself on him and points his wand at him. Before he can use it, [[remus-lupin|Lupin]] comes in and disarms Harry. Then he helps Black to his feet and embraces him like an old friend.',
      it: '[[harry-potter|Harry]] e [[hermione-granger|Hermione]] raggiungono la stanza dove il cane ha portato [[ron-weasley|Ron]]. È una trappola, li avverte Ron. Il cane è un uomo: Sirius Black, che sa trasformarsi in un animale. Black dice che quella notte morirà una persona sola. Harry gli si getta addosso e gli punta contro la bacchetta. Prima che possa usarla entra [[remus-lupin|Lupin]] e disarma Harry. Poi aiuta Black ad alzarsi e lo abbraccia come un vecchio amico.',
    },
  },
  ESSAYTRUTH: {
    title: {
      en: 'What Hermione had worked out',
      it: 'Quello che Hermione aveva capito',
    },
    body: {
      en: 'Hermione sees Lupin embrace [[sirius-black|Sirius Black]] and feels betrayed. She had been keeping a secret for him, and now she shouts it out: Lupin is a werewolf. That is why he was absent so often. She has known since Professor [[severus-snape|Snape]] set the class an essay on werewolves. Lupin does not deny it. He tells her that he has never met a witch of her age as clever as she is.',
      it: 'Hermione vede Lupin abbracciare [[sirius-black|Sirius Black]] e si sente tradita. Aveva mantenuto il suo segreto, e ora lo grida davanti a tutti: Lupin è un lupo mannaro. È per questo che si assentava così spesso. Lo sa da quando il professor [[severus-snape|Piton]] ha assegnato alla classe un tema sui lupi mannari. Lupin non nega. Le dice che non ha mai conosciuto una strega della sua età intelligente come lei.',
    },
  },
  KNOT: {
    title: { en: 'The cat and the black dog', it: 'Il gatto e il cane nero' },
    body: {
      en: '[[ron-weasley|Ron]] has been dragged under the Whomping Willow, and the branches keep [[harry-potter|Harry]] and [[hermione-granger|Hermione]] away. Crookshanks darts through them and presses a knot on the trunk. The tree stops moving at once. Hermione cannot believe it. Harry has already seen the cat with the black dog. In the Shrieking Shack the dog turns out to be [[sirius-black|Sirius Black]]. When Harry points his wand at him, Crookshanks gets in between.',
      it: '[[ron-weasley|Ron]] è stato trascinato sotto il Platano Picchiatore, e i rami tengono lontani [[harry-potter|Harry]] e [[hermione-granger|Hermione]]. Grattastinchi sguscia in mezzo e preme un nodo sul tronco. L’albero si ferma subito. Hermione non riesce a crederci. Harry ha già visto il gatto insieme al cane nero. Nella Stamberga Strillante si scopre che il cane è [[sirius-black|Sirius Black]]. Quando Harry gli punta contro la bacchetta, Grattastinchi si mette in mezzo.',
    },
  },
  FULLMOONS: {
    title: {
      en: 'Three friends who did not leave',
      it: 'Tre amici che non se ne andarono',
    },
    body: {
      en: 'Lupin was bitten by a werewolf when he was a small boy. [[albus-dumbledore|Dumbledore]] let him come to Hogwarts all the same. Once a month he was taken to the Shrieking Shack to change where nobody could be hurt. He was afraid that his friends would leave him if they found out. They did find out, and they learned to turn into animals to keep him company. Together they explored the whole area, and drew the Marauder’s Map.',
      it: 'Lupin fu morso da un lupo mannaro quando era molto piccolo. [[albus-dumbledore|Silente]] gli permise lo stesso di frequentare Hogwarts. Una volta al mese veniva portato nella Stamberga Strillante, per trasformarsi dove nessuno correva pericoli. Aveva paura che gli amici lo abbandonassero, se lo avessero scoperto. Lo scoprirono, e impararono a trasformarsi in animali per tenergli compagnia. Insieme esplorarono tutta la zona, e disegnarono la Mappa del Malandrino.',
    },
  },
  TRICK: {
    title: { en: 'A cruel joke', it: 'Uno scherzo crudele' },
    body: {
      en: 'When he was at school, Snape wanted to know where [[remus-lupin|Lupin]] disappeared to every month. [[sirius-black|Sirius]] told him, as a joke, how to get past the Whomping Willow. At the end of the tunnel Snape would have met a werewolf. James Potter heard of it and went after him. He pulled Snape back at the risk of his own life. Snape never forgave any of them. In his opinion James was only trying to save himself and his friends from being expelled.',
      it: 'Quando era a scuola, Piton voleva sapere dove sparisse [[remus-lupin|Lupin]] ogni mese. [[sirius-black|Sirius]] gli disse, per scherzo, come superare il Platano Picchiatore. In fondo alla galleria Piton avrebbe trovato un lupo mannaro. James Potter lo venne a sapere e gli corse dietro. Lo tirò via rischiando la propria vita. Piton non ha mai perdonato nessuno di loro. Secondo lui James voleva soltanto evitare l’espulsione a sé e ai suoi amici.',
    },
  },
  VENGEANCE: {
    title: { en: 'Revenge cut short', it: 'Una vendetta a metà' },
    body: {
      en: 'Snape has followed the others to the Shrieking Shack, and now he has [[sirius-black|Sirius Black]] in front of him. He has been waiting for this moment. He is going to hand him over to the [[dementors|Dementors]], and [[remus-lupin|Lupin]] too. He will not listen to a word of explanation. But [[harry-potter|Harry]] wants to hear the rest of the story. He casts a spell on his own teacher, and Snape is knocked out.',
      it: 'Piton ha seguito gli altri fino alla Stamberga Strillante, e ora ha davanti [[sirius-black|Sirius Black]]. Aspettava questo momento. Vuole consegnarlo ai [[dementors|Dissennatori]], e con lui anche [[remus-lupin|Lupin]]. Non vuole ascoltare nemmeno una parola di spiegazione. Ma [[harry-potter|Harry]] vuole sentire il resto della storia. Lancia un incantesimo contro il suo insegnante, e Piton finisce a terra svenuto.',
    },
  },
  MISSINGTOE: {
    title: { en: 'The missing toe', it: 'Il dito che manca' },
    body: {
      en: '[[ron-weasley|Ron]]’s rat has lived for twelve years, far too long for a rat, and he has a toe missing. [[sirius-black|Sirius]] and [[remus-lupin|Lupin]] use a spell on him, and a man appears in his place. He is Peter Pettigrew. It was he who betrayed the Potters to Voldemort. He cut off his own finger so that he would be taken for dead, and turned into a rat. All those years he hid with a family of wizards, and another man paid for what he had done.',
      it: 'Il topo di [[ron-weasley|Ron]] vive da dodici anni, troppi per un topo, e gli manca un dito. [[sirius-black|Sirius]] e [[remus-lupin|Lupin]] gli lanciano un incantesimo, e al suo posto compare un uomo. È Peter Minus. È stato lui a tradire i Potter e a consegnarli a Voldemort. Si tagliò un dito per farsi credere morto, e si trasformò in un topo. Per tutti quegli anni si è nascosto in una famiglia di maghi, e un altro ha pagato per quello che aveva fatto.',
    },
  },
  INNOCENT: {
    title: { en: 'Twelve years of waiting', it: 'Dodici anni di attesa' },
    body: {
      en: 'Sirius spent twelve years in Azkaban for crimes he did not commit. Everyone believed that he had betrayed [[james-potter|James]] and [[lily-potter|Lily]] and killed [[peter-pettigrew|Peter Pettigrew]]. Now Peter is in front of him, alive, and admits what he did. He asks what Sirius would have done in his place, with Voldemort threatening him. Sirius would have died rather than betray his friends. [[harry-potter|Harry]] understands that his godfather is innocent.',
      it: 'Sirius ha passato dodici anni ad Azkaban per delitti che non ha commesso. Tutti credevano che avesse tradito [[james-potter|James]] e [[lily-potter|Lily]] e ucciso [[peter-pettigrew|Peter Minus]]. Ora Peter è davanti a lui, vivo, e ammette quello che ha fatto. Gli chiede che cosa avrebbe fatto lui al suo posto, sotto la minaccia di Voldemort. Sirius sarebbe morto piuttosto che tradire i suoi amici. [[harry-potter|Harry]] capisce che il suo padrino è innocente.',
    },
  },
  SPARED: {
    title: { en: 'The life Harry spares', it: 'La vita che Harry risparmia' },
    body: {
      en: '[[sirius-black|Sirius]] and [[remus-lupin|Lupin]] raise their wands together to kill [[peter-pettigrew|Peter Pettigrew]], who betrayed Harry’s parents. Peter begs Harry for mercy. Harry stops them. He does not do it for Peter’s sake. He does not think that his father would have wanted his best friends to become murderers. He wants Peter to be taken to the castle and handed to the [[dementors|Dementors]]. And if he is alive, he can prove that Sirius is innocent.',
      it: '[[sirius-black|Sirius]] e [[remus-lupin|Lupin]] alzano insieme le bacchette per uccidere [[peter-pettigrew|Peter Minus]], che ha tradito i genitori di Harry. Peter implora la pietà di Harry. Harry li ferma. Non lo fa per Peter. Non crede che suo padre avrebbe voluto vedere i suoi migliori amici diventare assassini. Vuole che Peter sia portato al castello e consegnato ai [[dementors|Dissennatori]]. E da vivo può dimostrare che Sirius è innocente.',
    },
  },
  PHOTOGRAPH: {
    title: { en: 'The picture in the newspaper', it: 'La foto sul giornale' },
    body: {
      en: 'In Azkaban [[sirius-black|Sirius]] never lost his mind, because he knew that he was innocent. When it was too much for him, he turned into a dog, and the Dementors troubled him less. One day the Minister left him a newspaper. In it was a picture of the Weasleys in Egypt, and on [[ron-weasley|Ron]]’s shoulder he saw [[peter-pettigrew|Pettigrew]]. The rat would be at Hogwarts, close to [[harry-potter|Harry]]. Sirius slipped past the guards as a dog and swam to the mainland.',
      it: 'Ad Azkaban [[sirius-black|Sirius]] non è mai impazzito, perché sapeva di essere innocente. Quando non ce la faceva più, si trasformava in un cane, e i Dissennatori lo tormentavano meno. Un giorno il Ministro gli lasciò un giornale. C’era una foto dei Weasley in Egitto, e sulla spalla di [[ron-weasley|Ron]] vide [[peter-pettigrew|Minus]]. Il topo sarebbe stato a Hogwarts, vicino a [[harry-potter|Harry]]. Sirius passò tra le guardie in forma di cane e nuotò fino alla terraferma.',
    },
  },
  SWITCH: {
    title: {
      en: 'The friend nobody suspected',
      it: 'L’amico di cui nessuno sospettava',
    },
    body: {
      en: 'James and Lily had chosen [[sirius-black|Sirius]] to guard the secret of their hiding place. At the last moment Sirius suggested [[peter-pettigrew|Peter]] instead. Everyone would look for Sirius, he thought, and nobody would think of weak little Peter. They told no one about the change. But Peter was already a spy, and went straight to Voldemort. Then he blew up a street, killed twelve people and let Sirius take the blame.',
      it: 'James e Lily avevano scelto [[sirius-black|Sirius]] per custodire il segreto del loro nascondiglio. All’ultimo momento Sirius propose [[peter-pettigrew|Peter]] al suo posto. Tutti avrebbero cercato Sirius, pensava, e nessuno avrebbe pensato al piccolo e debole Peter. Non dissero a nessuno del cambio. Ma Peter era già una spia, e andò subito da Voldemort. Poi fece saltare in aria una strada, uccise dodici persone e lasciò la colpa a Sirius.',
    },
  },
  ALLY: {
    title: { en: 'The cat who knew', it: 'Il gatto che sapeva' },
    body: {
      en: 'Crookshanks had understood what Harry and his friends could not see. He knew that [[scabbers|Scabbers]] was not a rat, and that the black dog was not a dog. It took [[sirius-black|Sirius]] some time to win his trust. Then the cat tried to bring him the rat. When he failed, he stole the list of passwords from [[neville-longbottom|Neville]] and took it to Sirius, who used it to get into the tower. Sirius has never met a cleverer cat.',
      it: 'Grattastinchi aveva capito quello che Harry e i suoi amici non vedevano. Sapeva che [[scabbers|Crosta]] non era un topo, e che il cane nero non era un cane. A [[sirius-black|Sirius]] ci volle un po’ per conquistare la sua fiducia. Poi il gatto cercò di portargli il topo. Non ci riuscì, e allora rubò a [[neville-longbottom|Neville]] la lista delle parole d’ordine e la portò a Sirius, che la usò per entrare nella torre. Sirius non ha mai conosciuto un gatto più intelligente.',
    },
  },
  HOMEOFFER: {
    title: { en: 'A different home', it: 'Una casa diversa' },
    body: {
      en: 'They are taking their prisoner to the castle, and Sirius hopes to be a free man soon. On the way he talks to [[harry-potter|Harry]] alone. He tells him that his parents made him his godfather. If Harry ever wanted another home, he could come and live with him. Sirius says it timidly, as if he expected a no. For Harry it means never going back to the Dursleys. But the plan depends on [[peter-pettigrew|Peter Pettigrew]], and the night is not over.',
      it: 'Stanno portando il prigioniero al castello, e Sirius spera di essere presto un uomo libero. Lungo la strada parla da solo con [[harry-potter|Harry]]. Gli dice che i suoi genitori lo scelsero come padrino. Se Harry volesse un’altra casa, potrebbe andare a vivere con lui. Sirius lo dice con timidezza, come se si aspettasse un no. Per Harry vuol dire non tornare mai più dai Dursley. Ma tutto dipende da [[peter-pettigrew|Peter Minus]], e la notte non è finita.',
    },
  },
  MOONRISE: {
    title: { en: 'The clouds move away', it: 'Le nuvole si aprono' },
    body: {
      en: 'They are on the way to the castle with Peter as their prisoner when the full moon comes out. Lupin has not taken the potion that keeps him harmless. In front of everyone he turns into a werewolf. [[sirius-black|Sirius]] becomes a dog and fights him, to keep him away from [[harry-potter|Harry]] and the others. In the confusion Peter gets hold of a wand, turns into a rat and runs off. Lupin disappears into the forest.',
      it: 'Stanno andando al castello con Peter prigioniero quando spunta la luna piena. Lupin non ha preso la pozione che lo rende innocuo. Davanti a tutti si trasforma in un lupo mannaro. [[sirius-black|Sirius]] diventa un cane e lotta con lui, per tenerlo lontano da [[harry-potter|Harry]] e dagli altri. Nella confusione Peter prende una bacchetta, si trasforma in un topo e scappa. Lupin sparisce nella foresta.',
    },
  },
  LAKESIDE: {
    title: { en: 'Around the lake', it: 'Intorno al lago' },
    body: {
      en: '[[sirius-black|Sirius]] is lying hurt on the shore of a lake. The Dementors have been looking for him for a year, and now they come down on him in their dozens. [[harry-potter|Harry]] tries to drive them away, but there are too many, and his spell is too weak. One of them bends over him. Then a dazzling light comes from the far bank, and the Dementors flee. Harry sees someone over there, and loses consciousness.',
      it: '[[sirius-black|Sirius]] è a terra ferito sulla riva di un lago. I Dissennatori lo cercano da un anno, e ora piombano su di lui a decine. [[harry-potter|Harry]] prova a scacciarli, ma sono troppi, e il suo incantesimo è troppo debole. Uno di loro si china su di lui. Poi dalla riva opposta arriva una luce accecante, e i Dissennatori fuggono. Harry vede qualcuno laggiù, e perde i sensi.',
    },
  },
  THREETURNS: {
    title: { en: 'A hint to Hermione', it: 'Un suggerimento a Hermione' },
    body: {
      en: '[[harry-potter|Harry]] and [[hermione-granger|Hermione]] are in the hospital wing, and [[sirius-black|Sirius]] is locked in a tower. The [[dementors|Dementors]] are going to take his soul. Dumbledore believes the two when they say that he is innocent. But nobody will listen to them, and there is no proof. What is needed is more time. He tells Hermione that three turns should be enough, and that they must not be seen. More than one innocent life may be saved that night.',
      it: '[[harry-potter|Harry]] e [[hermione-granger|Hermione]] sono in infermeria, e [[sirius-black|Sirius]] è rinchiuso in una torre. I [[dementors|Dissennatori]] stanno per prendergli l’anima. Silente crede ai due ragazzi quando dicono che è innocente. Ma nessuno darà loro ascolto, e non ci sono prove. Quello che serve è altro tempo. Dice a Hermione che tre giri dovrebbero bastare, e che nessuno deve vederli. Quella notte si può salvare più di una vita innocente.',
    },
  },
  HOURGLASS: {
    title: {
      en: 'The secret of her timetable',
      it: 'Il segreto del suo orario',
    },
    body: {
      en: 'All year Hermione has been going to lessons held at the same hour. Now she shows [[harry-potter|Harry]] how she did it. She has a Time-Turner, a small hourglass on a chain that takes her back in time. Professor [[minerva-mcgonagall|McGonagall]] gave it to her. She puts the chain round both their necks and turns it three times. They go back three hours, to the evening of [[buckbeak|Buckbeak]]’s execution. There is one rule: they must not be seen, not even by themselves.',
      it: 'Per tutto l’anno Hermione ha seguito lezioni che si tenevano alla stessa ora. Adesso mostra a [[harry-potter|Harry]] come ha fatto. Ha una Giratempo, una piccola clessidra appesa a una catenina che la riporta indietro nel tempo. Gliel’ha data la professoressa [[minerva-mcgonagall|McGranitt]]. Mette la catenina al collo di tutti e due e le fa fare tre giri. Tornano indietro di tre ore, alla sera dell’esecuzione di [[buckbeak|Fierobecco]]. C’è una regola: nessuno deve vederli, nemmeno loro stessi.',
    },
  },
  FLIGHT: {
    title: { en: 'Two fugitives in the sky', it: 'Due fuggitivi in volo' },
    body: {
      en: '[[harry-potter|Harry]] and [[hermione-granger|Hermione]] have gone back in time. While the executioner is still inside [[rubeus-hagrid|Hagrid]]’s hut, they untie Buckbeak and lead him into the forest. So he was never killed. Later they fly on his back up to the tower where Sirius is a prisoner, and let him out. Sirius says goodbye to Harry. He is still a wanted man, and has to leave. He climbs on to Buckbeak, and the two disappear into the sky.',
      it: '[[harry-potter|Harry]] e [[hermione-granger|Hermione]] sono tornati indietro nel tempo. Mentre il boia è ancora nella capanna di [[rubeus-hagrid|Hagrid]], slegano Fierobecco e lo portano nella foresta. Quindi non è mai stato ucciso. Più tardi volano in groppa a lui fino alla torre dove Sirius è prigioniero, e lo fanno uscire. Sirius saluta Harry. È ancora ricercato, e deve andarsene. Sale su Fierobecco, e i due scompaiono nel cielo.',
    },
  },
  FARBANK: {
    title: { en: 'The one on the other bank', it: 'Quello sull’altra riva' },
    body: {
      en: 'The first time, someone on the far side of the lake saved Harry from the [[dementors|Dementors]]. He thinks that it was his father. Now he has gone back three hours, and he is on that side himself. He waits, and nobody comes. In front of him [[sirius-black|Sirius]] and the other Harry are about to die. So he raises his wand himself, and a huge silver stag drives all the Dementors away. The one he had seen was not his father: it was Harry himself.',
      it: 'La prima volta qualcuno, dall’altra parte del lago, ha salvato Harry dai [[dementors|Dissennatori]]. Lui crede che fosse suo padre. Ora è tornato indietro di tre ore, e da quella parte c’è lui. Aspetta, e non arriva nessuno. Davanti a lui [[sirius-black|Sirius]] e l’altro Harry stanno per morire. Allora alza lui la bacchetta, e un enorme cervo d’argento scaccia tutti i Dissennatori. Quello che aveva visto non era suo padre: era Harry stesso.',
    },
  },
  STAG: {
    title: {
      en: 'The shape of the silver light',
      it: 'La forma della luce d’argento',
    },
    body: {
      en: 'At school James learned to turn into an animal, so that he could keep [[remus-lupin|Lupin]] company at the full moon. His friends called him Prongs. [[harry-potter|Harry]] learns what that animal was by the lake, when his own spell takes the shape of a stag and comes back to him across the water. He reaches out to touch it, and understands. James was a stag. In a way, his father has come to help him.',
      it: 'A scuola James imparò a trasformarsi in un animale, per tenere compagnia a [[remus-lupin|Lupin]] nelle notti di luna piena. Gli amici lo chiamavano Ramoso. [[harry-potter|Harry]] scopre qual era quell’animale sulla riva del lago, quando il suo incantesimo prende la forma di un cervo e torna da lui sull’acqua. Allunga la mano per toccarlo, e capisce. James era un cervo. In un certo senso suo padre è venuto ad aiutarlo.',
    },
  },
  RESIGNS: {
    title: { en: 'A case already packed', it: 'La valigia già pronta' },
    body: {
      en: '[[harry-potter|Harry]] finds Lupin packing his things. Word has got out that he is a werewolf, and he has resigned. He knows that parents will not want someone like him to teach their children. Harry is sad to see him go, but Lupin has made up his mind. He is no longer a teacher at the school, so he can give Harry back the Marauder’s Map. Then he says goodbye.',
      it: '[[harry-potter|Harry]] trova Lupin che fa i bagagli. Si è saputo che è un lupo mannaro, e lui ha dato le dimissioni. Sa che i genitori non vorranno che uno come lui insegni ai loro figli. A Harry dispiace che se ne vada, ma Lupin ha deciso. Non insegna più nella scuola, quindi può restituire a Harry la Mappa del Malandrino. Poi lo saluta.',
    },
  },
  FIREBOLTGIFT: {
    title: { en: 'Who sent the broom', it: 'Chi ha mandato la scopa' },
    body: {
      en: '[[harry-potter|Harry]] has been given a Firebolt, the fastest broom in the world, and the parcel did not say who it was from. At the end of the year he finds out. It is a present from Sirius. His godfather is far away, hidden with [[buckbeak|Buckbeak]], and the Ministry is still looking for him. He cannot take Harry to live with him. But he is free, and he has found a way to let Harry know that he is thinking of him.',
      it: '[[harry-potter|Harry]] ha ricevuto una Firebolt, la scopa più veloce del mondo, e il pacco non diceva da chi veniva. Alla fine dell’anno lo scopre. È un regalo di Sirius. Il suo padrino è lontano, nascosto con [[buckbeak|Fierobecco]], e il Ministero lo cerca ancora. Non può portare Harry a vivere con lui. Ma è libero, e ha trovato il modo di fargli sapere che pensa a lui.',
    },
  },
  WORDSLIPS: {
    title: { en: 'A secret let slip', it: 'Un segreto sfuggito' },
    body: {
      en: '[[sirius-black|Sirius Black]] has escaped again, and Snape has lost the reward he was expecting for his capture. He storms into the hospital wing and screams that [[harry-potter|Harry]] is behind it. Nobody believes him, and the Minister thinks that he has lost his mind. The next morning he takes his revenge on [[remus-lupin|Lupin]]. He tells his own students, the Slytherins, that Lupin is a werewolf. Before long the whole school knows.',
      it: '[[sirius-black|Sirius Black]] è scappato di nuovo, e Piton ha perso il premio che si aspettava per la sua cattura. Irrompe in infermeria e urla che c’è di mezzo [[harry-potter|Harry]]. Nessuno gli crede, e il Ministro pensa che abbia perso la testa. La mattina dopo si vendica su [[remus-lupin|Lupin]]. Dice ai suoi studenti, i Serpeverde, che Lupin è un lupo mannaro. In poco tempo lo sa tutta la scuola.',
    },
  },
  LIFEDEBT: {
    title: { en: 'A debt that will count', it: 'Un debito che conterà' },
    body: {
      en: '[[harry-potter|Harry]] is unhappy. He stopped his father’s friends from killing [[peter-pettigrew|Pettigrew]], and now Pettigrew is free to go back to Voldemort. Dumbledore sees it differently. Harry has saved an innocent man. He has also saved Pettigrew’s life, and that creates a bond between them. One day he may be glad of it. Dumbledore also tells him that the people we have loved never really leave us. Harry’s father showed himself in that silver stag.',
      it: '[[harry-potter|Harry]] è triste. Ha impedito agli amici di suo padre di uccidere [[peter-pettigrew|Minus]], e ora Minus è libero di tornare da Voldemort. Silente la vede in un altro modo. Harry ha salvato un innocente. Ha anche salvato la vita a Minus, e questo crea un legame tra loro. Un giorno potrebbe esserne contento. Silente gli dice anche che le persone che abbiamo amato non ci lasciano mai davvero. Il padre di Harry si è mostrato in quel cervo d’argento.',
    },
  },
  SECONDTIME: {
    title: { en: 'Right for once', it: 'Per una volta aveva ragione' },
    body: {
      en: '[[harry-potter|Harry]] tells [[albus-dumbledore|Dumbledore]] what Trelawney said in her strange voice: that night Voldemort’s servant would go back to his master. And that night [[peter-pettigrew|Pettigrew]] escaped. Trelawney herself does not remember saying it. Dumbledore is surprised, and amused. That brings her real predictions to two, he says. Perhaps he ought to raise her pay.',
      it: '[[harry-potter|Harry]] racconta a [[albus-dumbledore|Silente]] che cosa ha detto la Cooman con quella voce strana: quella notte il servo di Voldemort sarebbe tornato dal suo padrone. E quella notte [[peter-pettigrew|Minus]] è scappato. La Cooman stessa non ricorda di averlo detto. Silente è sorpreso, e divertito. Con questa, dice, le sue vere previsioni salgono a due. Forse dovrebbe aumentarle lo stipendio.',
    },
  },
  TINYOWL: {
    title: { en: 'A test for the new owl', it: 'Un esame per il nuovo gufo' },
    body: {
      en: 'On the train home a tiny owl brings [[harry-potter|Harry]] a letter from [[sirius-black|Sirius]]. At the end Sirius writes that Ron may keep the owl, since it is his fault that Ron no longer has a rat. Ron is pleased, but after what happened he wants to be sure. He holds the owl out for Crookshanks to sniff. The cat has nothing against it. That is good enough for Ron, who once could not stand that cat.',
      it: 'Sul treno del ritorno un minuscolo gufo porta a [[harry-potter|Harry]] una lettera di [[sirius-black|Sirius]]. Alla fine Sirius scrive che Ron può tenere il gufo, visto che è colpa sua se non ha più un topo. Ron è contento, ma dopo quello che è successo vuole essere sicuro. Porge il gufo a Grattastinchi perché lo annusi. Il gatto non ha niente da ridire. A Ron basta questo, e pensare che una volta quel gatto non lo sopportava.',
    },
  },
  GODFATHER: {
    title: { en: 'A letter from a godfather', it: 'La lettera di un padrino' },
    body: {
      en: 'Vernon is waiting for Harry at King’s Cross, in a bad mood as always. He sees an envelope in the boy’s hand and hopes that it is not another form to sign. It is a letter from Harry’s godfather. Vernon says that Harry has no godfather. He does, Harry answers cheerfully: a convicted murderer who has broken out of prison, and who likes to know if he is happy. Vernon’s face is a picture of horror.',
      it: 'Vernon aspetta Harry a King’s Cross, di cattivo umore come sempre. Vede una busta in mano al ragazzo e spera che non sia un altro modulo da firmare. È una lettera del padrino di Harry. Vernon dice che Harry non ha nessun padrino. Invece sì, risponde Harry allegro: un assassino condannato che è evaso di prigione, e che ci tiene a sapere se lui è felice. Sulla faccia di Vernon si dipinge l’orrore.',
    },
  },
} satisfies Record<string, Story>

/**
 * The dated stories of the characters the third story files, and what it adds
 * to the earlier ones'. Each entry gives the chapter, counted on from book 1,
 * that has told all of it, and a `film` only where that film tells every
 * sentence too. The page behind each: scripts/chronicle-sources-potter-azkaban.mjs.
 */
export const prisonerOfAzkabanChronicles = {
  'tom-the-barman': [
    { episode: 2, chapter: 5, film: 1, value: AZKABAN_OPENING_SCENES.WELCOME },
    { ...NOT_SHOWN, chapter: 38, film: 3, value: AZKABAN_OPENING_SCENES.ROOM },
  ],
  'trevor': [
    { episode: 2, chapter: 6, film: 1, value: AZKABAN_OPENING_SCENES.TOAD },
    { ...NOT_SHOWN, chapter: 42, value: AZKABAN_SCHOOL_SCENES.TADPOLE },
  ],
  'sirius-black': [
    { ...NOT_SHOWN, chapter: 1, value: AZKABAN_OPENING_SCENES.MOTORBIKE },
    {
      ...NOT_SHOWN,
      chapter: 38,
      film: 3,
      value: AZKABAN_OPENING_SCENES.BREAKOUT,
    },
    {
      ...NOT_SHOWN,
      chapter: 43,
      film: 3,
      value: AZKABAN_SCHOOL_SCENES.SLASHED,
    },
    {
      ...NOT_SHOWN,
      chapter: 45,
      film: 3,
      value: AZKABAN_SCHOOL_SCENES.OVERHEARD,
    },
    { ...NOT_SHOWN, chapter: 48, value: AZKABAN_SCHOOL_SCENES.CURTAINS },
    {
      ...NOT_SHOWN,
      chapter: 52,
      film: 3,
      value: AZKABAN_ENDING_SCENES.PAWPRINTS,
    },
    {
      ...NOT_SHOWN,
      chapter: 54,
      film: 3,
      value: AZKABAN_ENDING_SCENES.INNOCENT,
    },
    {
      ...NOT_SHOWN,
      chapter: 55,
      film: 3,
      value: AZKABAN_ENDING_SCENES.HOMEOFFER,
    },
    { ...NOT_SHOWN, chapter: 56, film: 3, value: AZKABAN_ENDING_SCENES.FLIGHT },
    {
      ...NOT_SHOWN,
      chapter: 57,
      film: 3,
      value: AZKABAN_ENDING_SCENES.FIREBOLTGIFT,
    },
  ],
  'aunt-marge': [
    { ...NOT_SHOWN, chapter: 3, film: 1, value: AZKABAN_OPENING_SCENES.WHELK },
    {
      ...NOT_SHOWN,
      chapter: 37,
      film: 3,
      value: AZKABAN_OPENING_SCENES.INFLATED,
    },
  ],
  'bathilda-bagshot': [
    { ...NOT_SHOWN, chapter: 5, value: AZKABAN_OPENING_SCENES.TEXTBOOK },
    { ...NOT_SHOWN, chapter: 36, value: AZKABAN_OPENING_SCENES.FLAMES },
  ],
  'wendelin-the-weird': [
    { ...NOT_SHOWN, chapter: 36, value: AZKABAN_OPENING_SCENES.FLAMES },
  ],
  'arthur-weasley': [
    { ...NOT_SHOWN, chapter: 36, value: AZKABAN_OPENING_SCENES.EGYPT },
    {
      ...NOT_SHOWN,
      chapter: 40,
      film: 3,
      value: AZKABAN_OPENING_SCENES.PROMISE,
    },
  ],
  'colonel-fubster': [
    { ...NOT_SHOWN, chapter: 37, value: AZKABAN_OPENING_SCENES.KENNELS },
  ],
  'vernon-dursley': [
    { ...NOT_SHOWN, chapter: 37, film: 3, value: AZKABAN_OPENING_SCENES.FORM },
    { ...NOT_SHOWN, chapter: 57, value: AZKABAN_ENDING_SCENES.GODFATHER },
  ],
  'harry-potter': [
    {
      ...NOT_SHOWN,
      chapter: 37,
      film: 3,
      value: AZKABAN_OPENING_SCENES.INFLATED,
    },
    { ...NOT_SHOWN, chapter: 40, film: 3, value: AZKABAN_OPENING_SCENES.TRAIN },
    { ...NOT_SHOWN, chapter: 44, film: 3, value: AZKABAN_SCHOOL_SCENES.FALL },
    {
      ...NOT_SHOWN,
      chapter: 45,
      film: 3,
      value: AZKABAN_SCHOOL_SCENES.OVERHEARD,
    },
    { ...NOT_SHOWN, chapter: 46, value: AZKABAN_SCHOOL_SCENES.NONOTE },
    { ...NOT_SHOWN, chapter: 47, film: 3, value: AZKABAN_SCHOOL_SCENES.VAPOUR },
    { ...NOT_SHOWN, chapter: 50, value: AZKABAN_ENDING_SCENES.CUP },
    { ...NOT_SHOWN, chapter: 54, film: 3, value: AZKABAN_ENDING_SCENES.SPARED },
    {
      ...NOT_SHOWN,
      chapter: 56,
      film: 3,
      value: AZKABAN_ENDING_SCENES.FARBANK,
    },
    { ...NOT_SHOWN, chapter: 57, value: AZKABAN_ENDING_SCENES.GODFATHER },
  ],
  'ripper': [
    {
      ...NOT_SHOWN,
      chapter: 37,
      film: 3,
      value: AZKABAN_OPENING_SCENES.RIPPERLEG,
    },
  ],
  'madam-marsh': [
    { ...NOT_SHOWN, chapter: 38, value: AZKABAN_OPENING_SCENES.MARSH },
  ],
  'stan-shunpike': [
    {
      ...NOT_SHOWN,
      chapter: 38,
      film: 3,
      value: AZKABAN_OPENING_SCENES.NIGHTRIDE,
    },
  ],
  'ernie-prang': [
    {
      ...NOT_SHOWN,
      chapter: 38,
      film: 3,
      value: AZKABAN_OPENING_SCENES.NIGHTRIDE,
    },
  ],
  'cornelius-fudge': [
    {
      ...NOT_SHOWN,
      chapter: 38,
      film: 3,
      value: AZKABAN_OPENING_SCENES.NOPUNISH,
    },
    {
      ...NOT_SHOWN,
      chapter: 45,
      film: 3,
      value: AZKABAN_SCHOOL_SCENES.PARLOUR,
    },
  ],
  'florean-fortescue': [
    { ...NOT_SHOWN, chapter: 39, value: AZKABAN_OPENING_SCENES.SUNDAES },
  ],
  'cassandra-vablatsky': [
    { ...NOT_SHOWN, chapter: 39, value: AZKABAN_OPENING_SCENES.FOGGING },
  ],
  'hermione-granger': [
    { ...NOT_SHOWN, chapter: 39, value: AZKABAN_OPENING_SCENES.MENAGERIE },
    {
      ...NOT_SHOWN,
      chapter: 44,
      film: 3,
      value: AZKABAN_SCHOOL_SCENES.SUBSTITUTE,
    },
    { ...NOT_SHOWN, chapter: 46, value: AZKABAN_SCHOOL_SCENES.NONOTE },
    { ...NOT_SHOWN, chapter: 50, film: 3, value: AZKABAN_ENDING_SCENES.SMACK },
    {
      ...NOT_SHOWN,
      chapter: 52,
      film: 3,
      value: AZKABAN_ENDING_SCENES.ESSAYTRUTH,
    },
    {
      ...NOT_SHOWN,
      chapter: 56,
      film: 3,
      value: AZKABAN_ENDING_SCENES.HOURGLASS,
    },
  ],
  'crookshanks': [
    {
      ...NOT_SHOWN,
      chapter: 39,
      film: 3,
      value: AZKABAN_OPENING_SCENES.CATANDRAT,
    },
    { ...NOT_SHOWN, chapter: 52, value: AZKABAN_ENDING_SCENES.KNOT },
    { ...NOT_SHOWN, chapter: 54, value: AZKABAN_ENDING_SCENES.ALLY },
    { ...NOT_SHOWN, chapter: 57, value: AZKABAN_ENDING_SCENES.TINYOWL },
  ],
  'scabbers': [
    {
      ...NOT_SHOWN,
      chapter: 39,
      film: 3,
      value: AZKABAN_OPENING_SCENES.CATANDRAT,
    },
    { ...NOT_SHOWN, chapter: 47, value: AZKABAN_SCHOOL_SCENES.BLOODSTAIN },
    {
      ...NOT_SHOWN,
      chapter: 51,
      film: 3,
      value: AZKABAN_ENDING_SCENES.FOUNDRAT,
    },
    {
      ...NOT_SHOWN,
      chapter: 54,
      film: 3,
      value: AZKABAN_ENDING_SCENES.MISSINGTOE,
    },
  ],
  'remus-lupin': [
    {
      ...NOT_SHOWN,
      chapter: 40,
      film: 3,
      value: AZKABAN_OPENING_SCENES.SLEEPER,
    },
    {
      ...NOT_SHOWN,
      chapter: 42,
      film: 3,
      value: AZKABAN_SCHOOL_SCENES.BOGGART,
    },
    { ...NOT_SHOWN, chapter: 47, film: 3, value: AZKABAN_SCHOOL_SCENES.VAPOUR },
    {
      ...NOT_SHOWN,
      chapter: 49,
      film: 3,
      value: AZKABAN_SCHOOL_SCENES.INSULTS,
    },
    {
      ...NOT_SHOWN,
      chapter: 52,
      film: 3,
      value: AZKABAN_ENDING_SCENES.ESSAYTRUTH,
    },
    { ...NOT_SHOWN, chapter: 53, value: AZKABAN_ENDING_SCENES.FULLMOONS },
    {
      ...NOT_SHOWN,
      chapter: 55,
      film: 3,
      value: AZKABAN_ENDING_SCENES.MOONRISE,
    },
    {
      ...NOT_SHOWN,
      chapter: 57,
      film: 3,
      value: AZKABAN_ENDING_SCENES.RESIGNS,
    },
  ],
  'dementors': [
    { ...NOT_SHOWN, chapter: 40, film: 3, value: AZKABAN_OPENING_SCENES.TRAIN },
    { ...NOT_SHOWN, chapter: 44, film: 3, value: AZKABAN_SCHOOL_SCENES.FALL },
    { ...NOT_SHOWN, chapter: 54, value: AZKABAN_ENDING_SCENES.PHOTOGRAPH },
    {
      ...NOT_SHOWN,
      chapter: 55,
      film: 3,
      value: AZKABAN_ENDING_SCENES.LAKESIDE,
    },
  ],
  'albus-dumbledore': [
    { ...NOT_SHOWN, chapter: 40, film: 3, value: AZKABAN_OPENING_SCENES.FEAST },
    {
      ...NOT_SHOWN,
      chapter: 44,
      film: 3,
      value: AZKABAN_SCHOOL_SCENES.GREATHALL,
    },
    {
      ...NOT_SHOWN,
      chapter: 56,
      film: 3,
      value: AZKABAN_ENDING_SCENES.THREETURNS,
    },
    { ...NOT_SHOWN, chapter: 57, value: AZKABAN_ENDING_SCENES.LIFEDEBT },
  ],
  'professor-kettleburn': [
    {
      ...NOT_SHOWN,
      chapter: 40,
      film: 3,
      value: AZKABAN_OPENING_SCENES.RETIRED,
    },
  ],
  'sybill-trelawney': [
    {
      ...NOT_SHOWN,
      chapter: 41,
      film: 3,
      value: AZKABAN_OPENING_SCENES.TEALEAVES,
    },
    {
      ...NOT_SHOWN,
      chapter: 50,
      film: 3,
      value: AZKABAN_ENDING_SCENES.WALKOUT,
    },
    { ...NOT_SHOWN, chapter: 51, film: 3, value: AZKABAN_ENDING_SCENES.TRANCE },
    { ...NOT_SHOWN, chapter: 57, value: AZKABAN_ENDING_SCENES.SECONDTIME },
  ],
  'sir-cadogan': [
    { ...NOT_SHOWN, chapter: 41, value: AZKABAN_OPENING_SCENES.QUEST },
    { ...NOT_SHOWN, chapter: 44, value: AZKABAN_SCHOOL_SCENES.PASSWORDS },
    { ...NOT_SHOWN, chapter: 48, value: AZKABAN_SCHOOL_SCENES.LETIN },
  ],
  'bilius': [
    { ...NOT_SHOWN, chapter: 41, value: AZKABAN_OPENING_SCENES.UNCLEBILIUS },
  ],
  'buckbeak': [
    {
      ...NOT_SHOWN,
      chapter: 41,
      film: 3,
      value: AZKABAN_OPENING_SCENES.BOWING,
    },
    { ...NOT_SHOWN, chapter: 46, value: AZKABAN_SCHOOL_SCENES.HEARING },
    {
      ...NOT_SHOWN,
      chapter: 49,
      film: 3,
      value: AZKABAN_SCHOOL_SCENES.SENTENCE,
    },
    { ...NOT_SHOWN, chapter: 51, film: 3, value: AZKABAN_ENDING_SCENES.SUNSET },
    { ...NOT_SHOWN, chapter: 56, film: 3, value: AZKABAN_ENDING_SCENES.FLIGHT },
  ],
  'rubeus-hagrid': [
    {
      ...NOT_SHOWN,
      chapter: 41,
      film: 3,
      value: AZKABAN_OPENING_SCENES.LESSON,
    },
    { ...NOT_SHOWN, chapter: 46, value: AZKABAN_SCHOOL_SCENES.HEARING },
    { ...NOT_SHOWN, chapter: 51, film: 3, value: AZKABAN_ENDING_SCENES.SUNSET },
  ],
  'draco-malfoy': [
    {
      ...NOT_SHOWN,
      chapter: 41,
      film: 3,
      value: AZKABAN_OPENING_SCENES.LESSON,
    },
    { ...NOT_SHOWN, chapter: 48, value: AZKABAN_SCHOOL_SCENES.DISGUISE },
    { ...NOT_SHOWN, chapter: 50, film: 3, value: AZKABAN_ENDING_SCENES.SMACK },
  ],
  'severus-snape': [
    { ...NOT_SHOWN, chapter: 42, value: AZKABAN_SCHOOL_SCENES.TADPOLE },
    {
      ...NOT_SHOWN,
      chapter: 44,
      film: 3,
      value: AZKABAN_SCHOOL_SCENES.SUBSTITUTE,
    },
    {
      ...NOT_SHOWN,
      chapter: 49,
      film: 3,
      value: AZKABAN_SCHOOL_SCENES.INSULTS,
    },
    { ...NOT_SHOWN, chapter: 53, value: AZKABAN_ENDING_SCENES.TRICK },
    {
      ...NOT_SHOWN,
      chapter: 54,
      film: 3,
      value: AZKABAN_ENDING_SCENES.VENGEANCE,
    },
    { ...NOT_SHOWN, chapter: 57, value: AZKABAN_ENDING_SCENES.WORDSLIPS },
  ],
  'neville-longbottom': [
    {
      ...NOT_SHOWN,
      chapter: 42,
      film: 3,
      value: AZKABAN_SCHOOL_SCENES.BOGGART,
    },
    { ...NOT_SHOWN, chapter: 49, value: AZKABAN_SCHOOL_SCENES.SHAME },
  ],
  'binky': [
    { ...NOT_SHOWN, chapter: 43, value: AZKABAN_SCHOOL_SCENES.BINKYDIES },
  ],
  'lavender-brown': [
    { ...NOT_SHOWN, chapter: 43, value: AZKABAN_SCHOOL_SCENES.BINKYDIES },
  ],
  'parvati-patil': [
    { ...NOT_SHOWN, chapter: 43, value: AZKABAN_SCHOOL_SCENES.BINKYDIES },
  ],
  'fat-lady': [
    {
      ...NOT_SHOWN,
      chapter: 43,
      film: 3,
      value: AZKABAN_SCHOOL_SCENES.SLASHED,
    },
  ],
  'percy-weasley': [
    { ...NOT_SHOWN, chapter: 44, value: AZKABAN_SCHOOL_SCENES.BODYGUARD },
  ],
  'cedric-diggory': [
    { ...NOT_SHOWN, chapter: 44, value: AZKABAN_SCHOOL_SCENES.FAIRPLAY },
  ],
  'davey-gudgeon': [
    { ...NOT_SHOWN, chapter: 45, value: AZKABAN_SCHOOL_SCENES.EYE },
  ],
  'fred-weasley': [
    { ...NOT_SHOWN, chapter: 45, film: 3, value: AZKABAN_SCHOOL_SCENES.MAP },
  ],
  'george-weasley': [
    { ...NOT_SHOWN, chapter: 45, film: 3, value: AZKABAN_SCHOOL_SCENES.MAP },
  ],
  'minerva-mcgonagall': [
    {
      ...NOT_SHOWN,
      chapter: 45,
      film: 3,
      value: AZKABAN_SCHOOL_SCENES.PARLOUR,
    },
    { ...NOT_SHOWN, chapter: 46, value: AZKABAN_SCHOOL_SCENES.NONOTE },
  ],
  'madam-rosmerta': [
    {
      ...NOT_SHOWN,
      chapter: 45,
      film: 3,
      value: AZKABAN_SCHOOL_SCENES.PARLOUR,
    },
  ],
  'peter-pettigrew': [
    { ...NOT_SHOWN, chapter: 45, film: 3, value: AZKABAN_SCHOOL_SCENES.FINGER },
    {
      ...NOT_SHOWN,
      chapter: 54,
      film: 3,
      value: AZKABAN_ENDING_SCENES.MISSINGTOE,
    },
    {
      ...NOT_SHOWN,
      chapter: 55,
      film: 3,
      value: AZKABAN_ENDING_SCENES.MOONRISE,
    },
  ],
  'james-potter': [
    { ...NOT_SHOWN, chapter: 45, value: AZKABAN_SCHOOL_SCENES.SECRETKEEPER },
    { ...NOT_SHOWN, chapter: 53, value: AZKABAN_ENDING_SCENES.TRICK },
    { ...NOT_SHOWN, chapter: 54, value: AZKABAN_ENDING_SCENES.SWITCH },
    { ...NOT_SHOWN, chapter: 56, value: AZKABAN_ENDING_SCENES.STAG },
  ],
  'lily-potter': [
    { ...NOT_SHOWN, chapter: 45, value: AZKABAN_SCHOOL_SCENES.SECRETKEEPER },
    { ...NOT_SHOWN, chapter: 54, value: AZKABAN_ENDING_SCENES.SWITCH },
  ],
  'derek': [
    { ...NOT_SHOWN, chapter: 46, value: AZKABAN_SCHOOL_SCENES.SAUSAGES },
  ],
  'professor-vector': [
    { ...NOT_SHOWN, chapter: 47, value: AZKABAN_SCHOOL_SCENES.TWOPLACES },
  ],
  'ron-weasley': [
    { ...NOT_SHOWN, chapter: 47, value: AZKABAN_SCHOOL_SCENES.BLOODSTAIN },
    { ...NOT_SHOWN, chapter: 48, value: AZKABAN_SCHOOL_SCENES.CURTAINS },
    {
      ...NOT_SHOWN,
      chapter: 52,
      film: 3,
      value: AZKABAN_ENDING_SCENES.DRAGGED,
    },
    { ...NOT_SHOWN, chapter: 57, value: AZKABAN_ENDING_SCENES.TINYOWL },
  ],
  'cho-chang': [
    { ...NOT_SHOWN, chapter: 48, value: AZKABAN_SCHOOL_SCENES.ONLYGIRL },
  ],
  'roger-davies': [
    { ...NOT_SHOWN, chapter: 48, value: AZKABAN_SCHOOL_SCENES.ONLYGIRL },
  ],
  'crabbe': [
    { ...NOT_SHOWN, chapter: 48, value: AZKABAN_SCHOOL_SCENES.DISGUISE },
  ],
  'goyle': [
    { ...NOT_SHOWN, chapter: 48, value: AZKABAN_SCHOOL_SCENES.DISGUISE },
  ],
  'marcus-flint': [
    { ...NOT_SHOWN, chapter: 48, value: AZKABAN_SCHOOL_SCENES.DISGUISE },
  ],
  'warrington': [
    { ...NOT_SHOWN, chapter: 50, value: AZKABAN_ENDING_SCENES.ROUGHPLAY },
  ],
  'montague': [
    { ...NOT_SHOWN, chapter: 50, value: AZKABAN_ENDING_SCENES.ROUGHPLAY },
  ],
  'derrick': [
    { ...NOT_SHOWN, chapter: 50, value: AZKABAN_ENDING_SCENES.CLUBS },
  ],
  'bole': [{ ...NOT_SHOWN, chapter: 50, value: AZKABAN_ENDING_SCENES.CLUBS }],
  'oliver-wood': [
    { ...NOT_SHOWN, chapter: 50, value: AZKABAN_ENDING_SCENES.CUP },
  ],
  'macnair': [
    { ...NOT_SHOWN, chapter: 51, film: 3, value: AZKABAN_ENDING_SCENES.SUNSET },
  ],
} satisfies Record<string, Timeline<Story>>
