import type { Story, Timeline } from '~/data/types'

import { PHOENIX_ARRIVAL_SCENES } from './order-of-the-phoenix-arrival.scenes'
import { PHOENIX_AUTUMN_SCENES } from './order-of-the-phoenix-autumn.scenes'
import { PHOENIX_OPENING_SCENES } from './order-of-the-phoenix-opening.scenes'
import { PHOENIX_SPRING_SCENES } from './order-of-the-phoenix-spring.scenes'
import { PHOENIX_WINTER_SCENES } from './order-of-the-phoenix-winter.scenes'
import { NOT_SHOWN } from './saga'

/**
 * The scenes of the last chapters of the fifth story.
 * A scene several characters share links none of them; what the film tells in
 * another way is left out of it, or waits for an entry with no `film`.
 */
const PHOENIX_ENDING_SCENES = {
  PH3_ELFINFIRE: {
    title: { en: 'Only the elf is at home', it: 'In casa c’è solo l’elfo' },
    body: {
      en: '[[harry-potter|Harry]] is afraid that [[sirius-black|Sirius]] has been captured. [[hermione-granger|Hermione]] wants to be sure first. So Harry slips into [[dolores-umbridge|Umbridge]]’s office and puts his head into the fire, to look for Sirius at home. The kitchen is empty. Only Kreacher is there, and he seems very pleased about something. Where is Sirius? The master has gone out, says Kreacher. And will he come back from the Department of Mysteries? Kreacher laughs. He will not, he says.',
      it: '[[harry-potter|Harry]] teme che [[sirius-black|Sirius]] sia stato catturato. [[hermione-granger|Hermione]] prima vuole esserne sicura. Così Harry si intrufola nell’ufficio della [[dolores-umbridge|Umbridge]] e mette la testa nel fuoco, per cercare Sirius a casa. La cucina è vuota. C’è solo Kreacher, e sembra molto contento di qualcosa. Dov’è Sirius? Il padrone è uscito, dice Kreacher. E tornerà dall’Ufficio Misteri? Kreacher ride. Non tornerà, dice.',
    },
  },
  PH3_NOPOTION: {
    title: { en: 'A message for Snape', it: 'Un messaggio per Piton' },
    body: {
      en: 'Umbridge has caught [[harry-potter|Harry]] at the fireplace in her office. Malfoy, Crabbe, Goyle and the rest of her squad have brought in his friends. She sends for Snape, and asks for a potion that makes people tell the truth. He has none left, he says. Harry has one chance. He shouts that Padfoot has been taken, to the place where it is hidden. Padfoot is [[sirius-black|Sirius]]. What does that mean, asks Umbridge. Snape says that he has no idea, and goes.',
      it: 'La Umbridge ha sorpreso [[harry-potter|Harry]] al camino del suo ufficio. Malfoy, Tiger, Goyle e gli altri della sua squadra hanno portato lì i suoi amici. Lei fa chiamare Piton, e gli chiede una pozione che costringe a dire la verità. Lui dice che non ne ha più. Harry ha una sola occasione. Grida che hanno preso Felpato, e che è nel posto dove è nascosta quella cosa. Felpato è [[sirius-black|Sirius]]. Che significa, chiede la Umbridge. Piton dice che non ne ha idea, e se ne va.',
    },
  },
  PH3_WHOSENT: {
    title: { en: 'Who sent them', it: 'Chi li ha mandati' },
    body: {
      en: 'Last summer two Dementors attacked [[harry-potter|Harry]] and [[dudley-dursley|Dudley]] near their home. Nobody at the Ministry would say how they had got there. Now [[dolores-umbridge|Umbridge]] tells it herself, in front of a room full of students. She gave the order. Everybody was talking about silencing Harry, she says, but she was the one who did something. [[cornelius-fudge|Fudge]] never knew. She is almost proud of it. Then she raises her wand, ready to torture Harry.',
      it: 'L’estate scorsa due Dissennatori hanno aggredito [[harry-potter|Harry]] e [[dudley-dursley|Dudley]] vicino a casa loro. Nessuno al Ministero voleva dire come ci fossero arrivati. Ora la [[dolores-umbridge|Umbridge]] lo racconta da sola, davanti a una stanza piena di studenti. L’ordine lo ha dato lei. Tutti parlavano di mettere a tacere Harry, dice, ma è stata lei a fare qualcosa. [[cornelius-fudge|Caramell]] non l’ha mai saputo. Ne è quasi fiera. Poi alza la bacchetta, pronta a torturare Harry.',
    },
  },
  PH3_HELDFAST: {
    title: { en: 'Prisoners in the office', it: 'Prigionieri nell’ufficio' },
    body: {
      en: 'While [[harry-potter|Harry]] is at [[dolores-umbridge|Umbridge]]’s fireplace, Ginny stands guard in the corridor. She tells people to keep away, because of a poisonous gas. Umbridge does not fall for it. Warrington catches Ginny, and Neville runs to help her. So they take Neville too. In the office Millicent Bulstrode pins [[hermione-granger|Hermione]] against the wall. Ginny never stops fighting. She kicks the girl who is holding her, and stamps on her feet.',
      it: 'Mentre [[harry-potter|Harry]] è al camino della [[dolores-umbridge|Umbridge]], Ginny fa la guardia nel corridoio. Dice a tutti di stare lontani, per via di un gas velenoso. La Umbridge non ci casca. Warrington cattura Ginny, e Neville corre ad aiutarla. Così prendono anche lui. Nell’ufficio Millicent Bulstrode blocca [[hermione-granger|Hermione]] contro la parete. Ginny non smette mai di lottare. Prende a calci la ragazza che la tiene, e le pesta i piedi.',
    },
  },
  PH3_TREES: {
    title: { en: 'The secret weapon', it: 'L’arma segreta' },
    body: {
      en: 'Hermione tells [[dolores-umbridge|Umbridge]] that [[albus-dumbledore|Dumbledore]] has hidden a secret weapon in the forest. It is not true. She leads her in among the trees with [[harry-potter|Harry]], and there they meet the centaurs. Umbridge insults them. An arrow flies, and she ties up one of them with a spell. It is the last thing she should have done. The centaurs carry Umbridge off into the forest. [[grawp|Grawp]] the giant turns up that day too. When it is all over, Harry and Hermione are free of her.',
      it: 'Hermione dice alla [[dolores-umbridge|Umbridge]] che [[albus-dumbledore|Silente]] ha nascosto un’arma segreta nella foresta. Non è vero. La porta tra gli alberi con [[harry-potter|Harry]], e lì incontrano i centauri. La Umbridge li insulta. Vola una freccia, e lei ne lega uno con un incantesimo. È l’ultima cosa che avrebbe dovuto fare. I centauri trascinano via la Umbridge nella foresta. Quel giorno arriva anche [[grawp|Grop]], il gigante. Quando tutto è finito, Harry e Hermione si sono liberati di lei.',
    },
  },
  PH3_FOALS: {
    title: { en: 'They are only foals', it: 'Sono solo puledri' },
    body: {
      en: 'The centaurs have dragged [[dolores-umbridge|Umbridge]] away. But what will they do with [[harry-potter|Harry]] and [[hermione-granger|Hermione]]? Some want to punish them too. Ronan is against it. They are foals, he says in his sad voice, and centaurs do not hurt foals. Hermione tries to explain, and says the wrong thing. They had hoped that the centaurs would chase Umbridge off for them. Now all of them are angry: centaurs are not servants. Only the arrival of [[grawp|Grawp]] the giant saves the two friends.',
      it: 'I centauri hanno trascinato via la [[dolores-umbridge|Umbridge]]. Ma che cosa faranno a [[harry-potter|Harry]] e [[hermione-granger|Hermione]]? Alcuni vogliono punire anche loro. Conan è contrario. Sono puledri, dice con la sua voce triste, e i centauri non fanno del male ai puledri. Hermione cerca di spiegarsi, e dice la cosa sbagliata. Speravano che i centauri cacciassero la Umbridge per loro. Ora sono tutti arrabbiati: i centauri non sono servi. Solo l’arrivo di [[grawp|Grop]] il gigante salva i due amici.',
    },
  },
  PH3_BATBOGEY: {
    title: {
      en: 'Ginny’s favourite spell',
      it: 'L’incantesimo preferito di Ginny',
    },
    body: {
      en: '[[dolores-umbridge|Umbridge]] has gone into the forest with [[harry-potter|Harry]] and [[hermione-granger|Hermione]]. Her squad stays behind to guard the others. It is a mistake. For months those prisoners have been learning to defend themselves in secret. Soon the spells are flying, and [[neville-longbottom|Neville]] casts a very good one. Ginny takes care of Malfoy. She hits him with her Bat-Bogey Hex, and that is the end of him as a guard. Then she and her friends take back their wands, and run to the forest.',
      it: 'La [[dolores-umbridge|Umbridge]] è andata nella foresta con [[harry-potter|Harry]] e [[hermione-granger|Hermione]]. La sua squadra resta a sorvegliare gli altri. È un errore. Da mesi quei prigionieri imparano in segreto a difendersi. Presto volano gli incantesimi, e [[neville-longbottom|Neville]] ne lancia uno molto riuscito. A Malfoy ci pensa Ginny. Lo colpisce con la sua Fattura Orcovolante, e come guardia lui è finito. Poi lei e i suoi amici si riprendono le bacchette, e corrono verso la foresta.',
    },
  },
  PH3_SIXFLY: {
    title: {
      en: 'How do we get to London?',
      it: 'Come ci arriviamo a Londra?',
    },
    body: {
      en: '[[harry-potter|Harry]] wants to go to London to save [[sirius-black|Sirius]]. He thinks that his friends have risked enough already. They do not agree. They have all trained together, and they want to do something that counts. But how can they get there? Luna has the answer: they can fly. The Thestrals of the forest can carry them. They are strange, thin horses with wings, and only people who have seen death can see them. So six friends climb onto their backs and set off through the sky.',
      it: '[[harry-potter|Harry]] vuole andare a Londra a salvare [[sirius-black|Sirius]]. Pensa che i suoi amici abbiano già rischiato abbastanza. Loro non sono d’accordo. Si sono allenati tutti insieme, e vogliono fare qualcosa che conti davvero. Ma come arrivarci? Luna ha la risposta: possono volare. Li porteranno i Thestral della foresta. Sono strani cavalli magri con le ali, e li vede solo chi ha visto la morte. Così sei amici salgono sulle loro groppe e partono nel cielo.',
    },
  },
  PH3_VOICES: {
    title: { en: 'Somebody is whispering', it: 'Qualcuno sussurra' },
    body: {
      en: 'Deep inside the Ministry of Magic there is a stone room with an old arch in the middle. Nobody is standing there. And yet [[harry-potter|Harry]] hears voices that come from it, very low. He cannot make out the words. [[hermione-granger|Hermione]] hears nothing. It is only an arch, she says. Has Harry imagined it? No, says Luna. She can hear them too.',
      it: 'Nel cuore del Ministero della Magia c’è una sala di pietra con un vecchio arco al centro. Lì non c’è nessuno. Eppure [[harry-potter|Harry]] sente delle voci che vengono da lì, bassissime. Non riesce a capire le parole. [[hermione-granger|Hermione]] non sente niente. È solo un arco, dice. Harry se lo è immaginato? No, dice Luna. Le sente anche lei.',
    },
  },
  PH3_GLASSBALL: {
    title: { en: 'The trap', it: 'La trappola' },
    body: {
      en: '[[sirius-black|Sirius]] is not at the Ministry. Among endless shelves [[harry-potter|Harry]] finds only a dusty glass ball with his name on it. He picks it up, and Death Eaters step out of the dark. Lucius Malfoy is their leader, and Bellatrix is with him. The vision was a trick, he explains. [[lord-voldemort|Voldemort]] sent it. The ball holds a prophecy, and only the people it speaks of can take it. Now Harry must hand it over. Harry gives his friends the signal. They all cast their spells at once, and run.',
      it: '[[sirius-black|Sirius]] non è al Ministero. Tra scaffali senza fine [[harry-potter|Harry]] trova solo una sfera di vetro impolverata con il suo nome. La prende, e dal buio escono dei Mangiamorte. Lucius Malfoy è il loro capo, e con lui c’è Bellatrix. La visione era un inganno, spiega. L’ha mandata [[lord-voldemort|Voldemort]]. La sfera contiene una profezia, e possono prenderla solo le persone di cui parla. Ora Harry deve consegnarla. Harry dà il segnale ai suoi amici. Lanciano gli incantesimi tutti insieme, e scappano.',
    },
  },
  PH3_SILENCED: {
    title: { en: 'A spell without a voice', it: 'Un incantesimo senza voce' },
    body: {
      en: 'Dolohov and Jugson find Hermione, [[harry-potter|Harry]] and [[neville-longbottom|Neville]] in a small office. Dolohov opens his mouth to call the others. Hermione is quicker, and takes away his voice. Harry freezes Jugson from head to foot. But Dolohov can fight without a word. A purple flame shoots out of his wand and hits Hermione in the chest, and she falls. Neville feels her wrist. She is alive.',
      it: 'Dolohov e Jugson trovano Hermione, [[harry-potter|Harry]] e [[neville-longbottom|Neville]] in un piccolo ufficio. Dolohov apre la bocca per chiamare gli altri. Hermione è più veloce, e gli toglie la voce. Harry paralizza Jugson dalla testa ai piedi. Ma Dolohov sa combattere senza parlare. Una fiamma viola esce dalla sua bacchetta e colpisce Hermione al petto, e lei cade. Neville le tocca il polso. È viva.',
    },
  },
  PH3_LEFTBEHIND: {
    title: { en: 'Nobody stops for Nott', it: 'Nessuno si ferma per Nott' },
    body: {
      en: '[[harry-potter|Harry]] and his friends are running between the shelves. Mr Nott gets hold of Harry’s arm. [[hermione-granger|Hermione]] hits him with a spell, and then the shelves come down on top of him. He lies there, hurt. But [[lucius-malfoy|Lucius Malfoy]] orders the others to leave him. To [[lord-voldemort|Voldemort]] his wounds are nothing next to the prophecy. They split up into pairs, and go after the children.',
      it: '[[harry-potter|Harry]] e i suoi amici corrono tra gli scaffali. Il signor Nott afferra Harry per un braccio. [[hermione-granger|Hermione]] lo colpisce con un incantesimo, e poi gli scaffali gli crollano addosso. Resta lì a terra, ferito. Ma [[lucius-malfoy|Lucius Malfoy]] ordina agli altri di lasciarlo dov’è. Per [[lord-voldemort|Voldemort]] le sue ferite non sono niente in confronto alla profezia. Si dividono in coppie, e danno la caccia ai ragazzi.',
    },
  },
  PH3_BABYHEAD: {
    title: { en: 'The bell full of time', it: 'La campana piena di tempo' },
    body: {
      en: 'The Death Eaters go hunting in pairs, and Rabastan Lestrange and Mr Crabbe are one of them. Two men in masks follow [[harry-potter|Harry]], [[hermione-granger|Hermione]] and [[neville-longbottom|Neville]] into a room full of clocks. In the middle stands a great glass bell, where time goes round and round. The three friends are hiding, and they fight back. Harry Stuns one of the two men. The other falls with his head inside the glass. It turns into the head of a baby, then into a man’s again, then back. He stumbles about, and the friends run.',
      it: 'I Mangiamorte danno la caccia ai ragazzi a coppie, e una è quella di Rabastan Lestrange e del signor Tiger. Due uomini mascherati seguono [[harry-potter|Harry]], [[hermione-granger|Hermione]] e [[neville-longbottom|Neville]] in una sala piena di orologi. Al centro c’è una grande campana di vetro, dove il tempo gira in tondo. I tre amici sono nascosti, e si difendono. Harry Schianta uno dei due uomini. L’altro cade con la testa dentro il vetro. La testa diventa quella di un neonato, poi di nuovo quella di un uomo, e poi da capo. Lui barcolla qua e là, e gli amici scappano.',
    },
  },
  PH3_PLUTO: {
    title: { en: 'Planets in the dark', it: 'Pianeti nel buio' },
    body: {
      en: 'Ginny, Luna and [[ron-weasley|Ron]] have lost the others. They run into a dark room where the planets float in the air. Rodolphus Lestrange and [[mrs-lestrange|Bellatrix]], his wife, are after them with two more Death Eaters. One of the four seizes Ginny by the foot. Luna does not think twice. She aims at Pluto, and the planet blows up in the man’s face. Ginny is free, but her ankle is broken. Luna leads her and Ron out of there.',
      it: 'Ginny, Luna e [[ron-weasley|Ron]] hanno perso gli altri. Corrono in una sala buia dove i pianeti galleggiano nell’aria. Rodolphus Lestrange e [[mrs-lestrange|Bellatrix]], sua moglie, li inseguono con altri due Mangiamorte. Uno dei quattro afferra Ginny per un piede. Luna non ci pensa due volte. Mira a Plutone, e il pianeta esplode in faccia all’uomo. Ginny è libera, ma ha la caviglia rotta. Luna porta via da lì lei e Ron.',
    },
  },
  PH3_BRAINS: {
    title: { en: 'Look, they are brains', it: 'Guarda, sono cervelli' },
    body: {
      en: 'A spell has hit Ron, and he is not himself. He laughs at everything. In one of the rooms of the Ministry there is a tank of green liquid, with brains swimming in it. Ron finds them very funny. He calls one to him with a spell, before [[harry-potter|Harry]] can stop him. It flies out of the tank, and long ribbons unroll behind it. They wind round his arms and his chest. Now he does not laugh any more. Harry tries to cut them off him with a spell.',
      it: 'Un incantesimo ha colpito Ron, e lui non è più in sé. Ride di tutto. In una delle sale del Ministero c’è una vasca di liquido verde, con dei cervelli che ci nuotano dentro. Ron li trova divertentissimi. Ne chiama uno con un incantesimo, prima che [[harry-potter|Harry]] possa fermarlo. Il cervello vola fuori dalla vasca, e dietro si srotolano lunghi nastri. Gli si avvolgono intorno alle braccia e al petto. Ora non ride più. Harry cerca di tagliarli con un incantesimo.',
    },
  },
  PH3_WANDINEYE: {
    title: { en: 'The last one standing', it: 'L’ultimo in piedi' },
    body: {
      en: 'All his friends are hurt, and only Neville is still beside [[harry-potter|Harry]]. His nose is broken, and so is his wand. [[mrs-lestrange|Bellatrix]] has tortured him, as she once did with his parents. Then help arrives, and everyone is fighting. In the confusion Macnair grabs Harry by the throat and wants the glass ball. Harry cannot breathe. Neville has [[hermione-granger|Hermione]]’s wand, but he cannot say a spell clearly. So he sticks it into the eyehole of Macnair’s mask. Macnair howls, and lets go.',
      it: 'Tutti i suoi amici sono feriti, e solo Neville è ancora accanto a [[harry-potter|Harry]]. Ha il naso rotto, e anche la bacchetta. [[mrs-lestrange|Bellatrix]] lo ha torturato, come fece un tempo con i suoi genitori. Poi arrivano i soccorsi, e combattono tutti. Nella confusione Macnair prende Harry per la gola e vuole la sfera di vetro. Harry non riesce a respirare. Neville ha la bacchetta di [[hermione-granger|Hermione]], ma non riesce a pronunciare bene gli incantesimi. Così la infila nel buco della maschera di Macnair. Macnair urla, e lascia la presa.',
    },
  },
  PH3_RESCUE: {
    title: { en: 'Help at last', it: 'Finalmente i soccorsi' },
    body: {
      en: 'The Death Eaters have won, or so they think. [[harry-potter|Harry]] is alone among them, and his friends are in danger. He must give up the glass ball with the prophecy. Then five people of the Order burst in. They are Tonks, Kingsley, Moody, [[remus-lupin|Lupin]] and [[sirius-black|Sirius]], who was never a prisoner. Spells fly across the stone room from every side. In the middle of the fight the ball falls and breaks. Nobody will take it to [[lord-voldemort|Voldemort]] now.',
      it: 'I Mangiamorte hanno vinto, o almeno così credono. [[harry-potter|Harry]] è solo in mezzo a loro, e i suoi amici sono in pericolo. Deve consegnare la sfera di vetro con la profezia. Poi fanno irruzione cinque persone dell’Ordine. Sono Tonks, Kingsley, Moody, [[remus-lupin|Lupin]] e [[sirius-black|Sirius]], che non è mai stato prigioniero. Nella sala di pietra volano incantesimi da ogni parte. Nel mezzo dello scontro la sfera cade e si rompe. Ormai nessuno potrà portarla a [[lord-voldemort|Voldemort]].',
    },
  },
  PH3_ARCH: {
    title: { en: 'Through the arch', it: 'Oltre l’arco' },
    body: {
      en: 'Sirius has come to save [[harry-potter|Harry]], and he throws himself into the fight. He faces [[mrs-lestrange|Bellatrix]], his own cousin. A spell of hers hits him. He falls backwards through the old stone arch in the middle of the room, and he does not come out on the other side. Harry wants to run after him. Lupin holds him back. He has lost an old friend too, and he knows that nothing can be done. Sirius is dead.',
      it: 'Sirius è venuto a salvare [[harry-potter|Harry]], e si getta nella mischia. Affronta [[mrs-lestrange|Bellatrix]], sua cugina. Un incantesimo di lei lo colpisce. Lui cade all’indietro attraverso il vecchio arco di pietra al centro della sala, e non esce dall’altra parte. Harry vuole corrergli dietro. Lupin lo trattiene. Anche lui ha perso un vecchio amico, e sa che non si può fare niente. Sirius è morto.',
    },
  },
  PH3_CHASE: {
    title: { en: 'She laughs as she runs', it: 'Ride mentre scappa' },
    body: {
      en: 'Bellatrix runs through the Ministry, laughing. She has killed [[sirius-black|Sirius]], and she is proud of it. Harry runs after her up to the great hall. For the first time in his life he uses the curse that tortures people. It knocks her down, but it does no more than that. You have to mean it, he is told. Then [[lord-voldemort|Voldemort]] himself is there, and Harry is alone in front of him. Bellatrix gets away that night.',
      it: 'Bellatrix corre per il Ministero, ridendo. Ha ucciso [[sirius-black|Sirius]], e ne va fiera. Harry la insegue fino al grande atrio. Per la prima volta in vita sua usa la maledizione che tortura le persone. La fa cadere, ma niente di più. Bisogna volerlo davvero, si sente dire. Poi appare [[lord-voldemort|Voldemort]] in persona, e Harry è solo davanti a lui. Quella notte Bellatrix riesce a fuggire.',
    },
  },
  PH3_DUEL: {
    title: { en: 'Two old enemies', it: 'Due vecchi nemici' },
    body: {
      en: '[[harry-potter|Harry]] has no chance against Voldemort. But Dumbledore steps in, and calls his enemy by his old name, Tom. The two greatest wizards of all fight in the hall of the Ministry. Fire turns into a snake. Water rises from the fountain and closes round Voldemort like glass. He breaks free, and tries another way: he enters Harry’s mind. But Harry is thinking of the people he loves, such as [[sirius-black|Sirius]], and Voldemort cannot bear it. He has to let him go.',
      it: '[[harry-potter|Harry]] non ha speranze contro Voldemort. Ma interviene Silente, e chiama il nemico con il suo vecchio nome, Tom. I due maghi più grandi di tutti si affrontano nell’atrio del Ministero. Il fuoco diventa un serpente. L’acqua si alza dalla fontana e si chiude intorno a Voldemort come vetro. Lui si libera, e tenta un’altra strada: entra nella mente di Harry. Ma Harry pensa alle persone a cui vuole bene, come [[sirius-black|Sirius]], e Voldemort non riesce a sopportarlo. Deve lasciarlo andare.',
    },
  },
  PH3_HESBACK: {
    title: {
      en: 'The Minister sees for himself',
      it: 'Il Ministro vede con i suoi occhi',
    },
    body: {
      en: 'For a year Fudge has told everybody that [[lord-voldemort|Voldemort]] is not back. Anyone who said the opposite was a liar, [[harry-potter|Harry]] and [[albus-dumbledore|Dumbledore]] first of all. That night he hurries to the Ministry with his people. The great hall is in ruins. And there, for one moment, stands Voldemort. Then he vanishes. Fudge has seen him with his own eyes, and so have the others. He is back, says the Minister. He cannot deny it any longer.',
      it: 'Per un anno Caramell ha detto a tutti che [[lord-voldemort|Voldemort]] non è tornato. Chi diceva il contrario era un bugiardo, [[harry-potter|Harry]] e [[albus-dumbledore|Silente]] per primi. Quella notte corre al Ministero con i suoi. Il grande atrio è distrutto. E lì, per un attimo, c’è Voldemort. Poi svanisce. Caramell lo ha visto con i suoi occhi, e anche gli altri. È tornato, dice il Ministro. Non può più negarlo.',
    },
  },
  PH3_SWALLOWED: {
    title: { en: 'A curse in one gulp', it: 'Una maledizione in un boccone' },
    body: {
      en: '[[albus-dumbledore|Dumbledore]] is fighting [[lord-voldemort|Voldemort]], and two dangers come at him at once. One is a snake. The other is the curse that kills. Fawkes dives between them, opens his beak and swallows the green light whole. He bursts into flames and drops to the floor. But a phoenix does not die like other birds. Out of the ashes comes a tiny, wrinkled chick, without a feather.',
      it: '[[albus-dumbledore|Silente]] combatte contro [[lord-voldemort|Voldemort]], e due pericoli gli arrivano addosso insieme. Uno è un serpente. L’altro è la maledizione che uccide. Fanny si tuffa in mezzo, apre il becco e inghiotte tutta la luce verde. Prende fuoco e cade a terra. Ma una fenice non muore come gli altri uccelli. Dalle ceneri esce un pulcino minuscolo e raggrinzito, senza una piuma.',
    },
  },
  PH3_REDROBES: {
    title: { en: 'Did you see him too?', it: 'Lo hai visto anche tu?' },
    body: {
      en: 'The hall of the Ministry fills with people. Williamson is an Auror with a ponytail and bright red robes. He points at the place where [[lord-voldemort|Voldemort]] stood a moment ago. He saw him, he tells [[cornelius-fudge|Fudge]]. He grabbed a woman and vanished. [[albus-dumbledore|Dumbledore]] says that there are Death Eaters tied up downstairs. So Fudge sends Williamson and Dawlish down to look. A few weeks ago Dawlish was trying to arrest Dumbledore.',
      it: 'L’atrio del Ministero si riempie di gente. Williamson è un Auror con il codino e una veste rosso acceso. Indica il punto in cui un attimo fa c’era [[lord-voldemort|Voldemort]]. Lo ha visto, dice a [[cornelius-fudge|Caramell]]. Ha afferrato una donna ed è sparito. [[albus-dumbledore|Silente]] dice che di sotto ci sono dei Mangiamorte legati. Così Caramell manda giù Williamson e Dawlish a controllare. Poche settimane fa Dawlish cercava di arrestare Silente.',
    },
  },
  PH3_TIEDUP: {
    title: { en: 'The end of the hunt', it: 'La fine della caccia' },
    body: {
      en: 'When [[albus-dumbledore|Dumbledore]] walks into the stone room, the battle is as good as over. The Death Eaters see him and try to run. None of them gets far. He stops them all, and ties them together so that they cannot vanish. Lucius Malfoy is one of them, the rich gentleman who had friends everywhere at the Ministry. Beside him are men who escaped from Azkaban only months ago, such as Dolohov, Rookwood, Rodolphus Lestrange and Mulciber. Only [[mrs-lestrange|Bellatrix]] is missing.',
      it: 'Quando [[albus-dumbledore|Silente]] entra nella sala di pietra, la battaglia è praticamente finita. I Mangiamorte lo vedono e cercano di scappare. Nessuno va lontano. Lui li ferma tutti, e li lega insieme in modo che non possano svanire. Uno di loro è Lucius Malfoy, il ricco signore che al Ministero aveva amici dappertutto. Accanto a lui ci sono uomini evasi da Azkaban solo pochi mesi fa, come Dolohov, Rookwood, Rodolphus Lestrange e Mulciber. Manca solo [[mrs-lestrange|Bellatrix]].',
    },
  },
  PH3_WHYNOT: {
    title: { en: 'What Dumbledore kept back', it: 'Quello che Silente taceva' },
    body: {
      en: '[[sirius-black|Sirius]] is dead, and Harry has many questions. Dumbledore owes him an explanation. All year he has kept away from Harry. He feared that [[lord-voldemort|Voldemort]] could use the link between their minds. He only wanted to protect him. Now they speak of the prophecy. One of the two, Harry or Voldemort, will have to kill the other in the end. Why did nobody tell him before? Because I cared about you too much, Dumbledore answers.',
      it: '[[sirius-black|Sirius]] è morto, e Harry ha molte domande. Silente gli deve una spiegazione. Per tutto l’anno è rimasto lontano da Harry. Temeva che [[lord-voldemort|Voldemort]] potesse usare il legame tra le loro menti. Voleva soltanto proteggerlo. Ora parlano della profezia. Alla fine uno dei due, Harry o Voldemort, dovrà uccidere l’altro. Perché nessuno glielo ha detto prima? Perché tenevo troppo a te, risponde Silente.',
    },
  },
  PH3_ELFLIED: {
    title: { en: 'The elf who lied', it: 'L’elfo che ha mentito' },
    body: {
      en: '[[sirius-black|Sirius]] was at home all the time. Kreacher lied. Months ago Sirius shouted at him to get out, and the elf took it as permission to leave the house. He went to Narcissa Malfoy, a cousin of Sirius’s. She was kind to him, and he told her how much Sirius and [[harry-potter|Harry]] cared for each other. On the last day he hurt Buckbeak on purpose. Sirius was upstairs looking after the animal when Harry called. So nobody heard him but Kreacher.',
      it: '[[sirius-black|Sirius]] era sempre stato a casa. Kreacher ha mentito. Mesi prima Sirius gli aveva gridato di andarsene, e l’elfo lo prese come un permesso di lasciare la casa. Andò da Narcissa Malfoy, una cugina di Sirius. Lei fu gentile con lui, e lui le raccontò quanto Sirius e [[harry-potter|Harry]] si volessero bene. L’ultimo giorno ferì Fierobecco apposta. Sirius era di sopra a curarlo quando Harry chiamò. Così lo sentì solo Kreacher.',
    },
  },
  PH3_OTHERBOY: {
    title: { en: 'It could have been Neville', it: 'Poteva essere Neville' },
    body: {
      en: '[[albus-dumbledore|Dumbledore]] shows [[harry-potter|Harry]] an old memory. Years ago he met Trelawney at the Hog’s Head, and he was not going to give her a job. Then she spoke in a strange, hoarse voice. A boy born at the end of July would have the power to defeat [[lord-voldemort|Voldemort]]. She does not remember it. Two boys were born in those days, and the other one was Neville. Voldemort chose Harry. So it is Harry who has the scar.',
      it: '[[albus-dumbledore|Silente]] mostra a [[harry-potter|Harry]] un vecchio ricordo. Anni fa incontrò la Cooman alla Testa di Porco, e non aveva intenzione di assumerla. Poi lei parlò con una voce strana e roca. Un bambino nato alla fine di luglio avrebbe avuto il potere di sconfiggere [[lord-voldemort|Voldemort]]. Lei non se lo ricorda. In quei giorni nacquero due bambini, e l’altro era Neville. Voldemort scelse Harry. Così è Harry ad avere la cicatrice.',
    },
  },
  PH3_LASTBLACK: {
    title: { en: 'The last of the family', it: 'L’ultimo della famiglia' },
    body: {
      en: 'Phineas Nigellus is a portrait with a sharp tongue, and he likes hardly anybody. When [[albus-dumbledore|Dumbledore]] escaped from the Aurors, he did admit that the man had style. Now he hears in the headmaster’s office that [[sirius-black|Sirius]] is dead. Sirius was his great-great-grandson, and the last to bear the name of Black. Phineas cannot believe it. He leaves his frame without another word. [[harry-potter|Harry]] knows that he has gone to his other portrait, to look for Sirius in the empty house.',
      it: 'Phineas Nigellus è un ritratto dalla lingua tagliente, e non gli piace quasi nessuno. Quando [[albus-dumbledore|Silente]] sfuggì agli Auror, ammise però che quell’uomo aveva stile. Ora, nell’ufficio del preside, sente che [[sirius-black|Sirius]] è morto. Sirius era il suo trisnipote, e l’ultimo a portare il nome dei Black. Phineas non riesce a crederci. Lascia la cornice senza aggiungere altro. [[harry-potter|Harry]] sa che è andato nell’altro suo ritratto, a cercare Sirius nella casa vuota.',
    },
  },
  PH3_WALKINGSTICK: {
    title: { en: 'A goodbye for Umbridge', it: 'Un addio per la Umbridge' },
    body: {
      en: '[[albus-dumbledore|Dumbledore]] has brought Umbridge back from the forest, and she is no longer headmistress. She lies in the hospital wing, and jumps at the sound of hooves. One evening, when everybody is at dinner, she tries to slip away unseen. Peeves is waiting for her. He chases her out of the castle, and hits her with a sock full of chalk and with a walking stick. The stick is McGonagall’s. She is only sorry that she cannot run after Umbridge herself.',
      it: '[[albus-dumbledore|Silente]] ha riportato la Umbridge dalla foresta, e lei non è più preside. Sta a letto in infermeria, e sobbalza quando sente rumore di zoccoli. Una sera, mentre tutti sono a cena, cerca di andarsene senza farsi vedere. Pix la sta aspettando. La insegue fuori dal castello, e la colpisce con un calzino pieno di gesso e con un bastone da passeggio. Il bastone è della McGranitt. A lei dispiace solo di non poterla inseguire di persona.',
    },
  },
  PH3_SWAMPPATCH: {
    title: {
      en: 'A very good piece of magic',
      it: 'Una magia davvero ben fatta',
    },
    body: {
      en: 'When [[fred-weasley|Fred]] and [[george-weasley|George]] left, they turned a corridor into a swamp. Nobody told [[dolores-umbridge|Umbridge]] how to get rid of it. For weeks Filch had to take the students across in a little boat. The teachers could have helped, but they preferred to watch. Now Umbridge has gone, and Flitwick makes the swamp disappear in a moment. He leaves one small patch under a window, with a rope around it. It was a very good piece of magic, he says.',
      it: 'Quando se ne sono andati, [[fred-weasley|Fred]] e [[george-weasley|George]] hanno trasformato un corridoio in una palude. Nessuno ha detto alla [[dolores-umbridge|Umbridge]] come toglierla. Per settimane Gazza ha dovuto traghettare gli studenti su una barchetta. Gli insegnanti potevano aiutarlo, ma preferivano guardare. Ora la Umbridge se n’è andata, e Vitious fa sparire la palude in un attimo. Ne lascia un pezzetto sotto una finestra, con una corda intorno. Era una magia davvero ben fatta, dice.',
    },
  },
  PH3_THREESLUGS: {
    title: { en: 'Luggage for the rack', it: 'Bagagli da sistemare' },
    body: {
      en: 'The fathers of Malfoy and Crabbe are in Azkaban, and the sons want revenge on [[harry-potter|Harry]]. They wait for him on the train home, with Goyle. But they have chosen the wrong place. They are right outside a compartment full of his friends from the secret lessons. Ernie, Hannah, Susan and others jump up, and all of them cast a spell at once. What is left looks like three huge slugs in school robes. Ernie helps to put them up on the luggage rack.',
      it: 'I padri di Malfoy e Tiger sono ad Azkaban, e i figli vogliono vendicarsi di [[harry-potter|Harry]]. Lo aspettano sul treno del ritorno, insieme a Goyle. Ma hanno scelto il posto sbagliato. Sono proprio davanti a uno scompartimento pieno di suoi amici delle lezioni segrete. Ernie, Hannah, Susan e altri saltano in piedi, e lanciano tutti insieme un incantesimo. Quel che resta sembra tre enormi lumache in divisa scolastica. Ernie aiuta a sistemarle sulla reticella dei bagagli.',
    },
  },
  PH3_NOGHOST: {
    title: { en: 'A question for a ghost', it: 'Una domanda a un fantasma' },
    body: {
      en: 'Harry finds the mirror that [[sirius-black|Sirius]] gave him, so that they could talk from far away. He calls his name, and sees only his own face. Then he has another idea. Nick is dead, and yet he is here. Could Sirius come back as a ghost too? Nick shakes his head. Only those who are afraid of death stay behind, he explains, and he was one of them. Sirius was not like that. He will not come back. Nick is sorry, and Harry is left alone.',
      it: 'Harry trova lo specchio che [[sirius-black|Sirius]] gli aveva regalato, perché potessero parlarsi da lontano. Chiama il suo nome, e vede solo la propria faccia. Poi ha un’altra idea. Nick è morto, eppure è qui. Anche Sirius potrebbe tornare come fantasma? Nick scuote la testa. Resta solo chi ha paura della morte, spiega, e lui era uno di quelli. Sirius non era così. Non tornerà. A Nick dispiace, e Harry rimane solo.',
    },
  },
  PH3_LOSTTHINGS: {
    title: { en: 'Notices on the wall', it: 'Avvisi sul muro' },
    body: {
      en: 'It is the end of the year, and everyone is packing. Luna walks through the school and hangs up notices. Other students have hidden her things, as they often do. [[harry-potter|Harry]] is sorry for her, and offers to help her look. She thanks him, but there is no need. Her things always come back to her in the end. Luna is not angry with anybody. Harry has just lost [[sirius-black|Sirius]], and after talking to her he feels a little better.',
      it: 'È la fine dell’anno, e tutti fanno i bagagli. Luna gira per la scuola e appende avvisi. Altri studenti le hanno nascosto le sue cose, come fanno spesso. A [[harry-potter|Harry]] dispiace per lei, e si offre di aiutarla a cercarle. Lei lo ringrazia, ma non serve. Alla fine le sue cose tornano sempre. Luna non ce l’ha con nessuno. Harry ha appena perso [[sirius-black|Sirius]], e dopo aver parlato con lei si sente un po’ meglio.',
    },
  },
  PH3_STATION: {
    title: { en: 'A word at the station', it: 'Due parole alla stazione' },
    body: {
      en: 'The Dursleys are waiting for [[harry-potter|Harry]] at King’s Cross. But somebody is waiting for them too. Moody, Tonks and Lupin have come with the Weasleys to have a word with them. They must treat Harry well this summer. If he does not write, or if he complains, the whole group will pay them a visit. Uncle Vernon goes purple. Is that a threat? Yes, says Moody, and he shows him his magical eye. Vernon jumps back. Harry goes home with them.',
      it: 'I Dursley aspettano [[harry-potter|Harry]] a King’s Cross. Ma qualcuno aspetta anche loro. Moody, Tonks e Lupin sono venuti con i Weasley per dire due parole. Quest’estate devono trattare bene Harry. Se non scrive, o se si lamenta, l’intero gruppo andrà a fare loro visita. Zio Vernon diventa viola. È una minaccia? Sì, dice Moody, e gli mostra il suo occhio magico. Vernon fa un balzo indietro. Harry va a casa con loro.',
    },
  },
  PH3_BADLOSER: {
    title: { en: 'News on the train', it: 'Novità sul treno' },
    body: {
      en: 'On the train home [[harry-potter|Harry]] catches up with the gossip. Cho is going out with Michael Corner now. But wasn’t he Ginny’s boyfriend? Not any more, she says. Gryffindor beat Ravenclaw at Quidditch, and Michael sulked about it. So Ginny left him, and he went to comfort Cho. [[ron-weasley|Ron]] is delighted, and hopes that she will choose somebody better next time. She already has. It is Dean Thomas. Ron is not delighted any more.',
      it: 'Sul treno del ritorno [[harry-potter|Harry]] si aggiorna sui pettegolezzi. Ora Cho sta con Michael Corner. Ma non era il ragazzo di Ginny? Non più, dice lei. Grifondoro ha battuto Corvonero a Quidditch, e Michael se l’è presa. Così Ginny lo ha lasciato, e lui è andato a consolare Cho. [[ron-weasley|Ron]] è contentissimo, e spera che la prossima volta scelga qualcuno di meglio. Lo ha già fatto. È Dean Thomas. Ron non è più contento.',
    },
  },
} satisfies Record<string, Story>

/** Fred and George share every story of this part. */
const TWINS: Timeline<Story> = [
  { ...NOT_SHOWN, chapter: 98, value: PHOENIX_OPENING_SCENES.PH1_LISTENING },
  {
    ...NOT_SHOWN,
    chapter: 99,
    film: 5,
    value: PHOENIX_OPENING_SCENES.PH1_WANDSFOREVERYTHING,
  },
  { ...NOT_SHOWN, chapter: 100, value: PHOENIX_ARRIVAL_SCENES.PH1_SICKSWEETS },
  { ...NOT_SHOWN, chapter: 107, value: PHOENIX_ARRIVAL_SCENES.PH1_TESTERS },
  { ...NOT_SHOWN, chapter: 113, value: PHOENIX_AUTUMN_SCENES.PH2_LIFEBAN },
  { ...NOT_SHOWN, chapter: 116, value: PHOENIX_WINTER_SCENES.PH2_WORTHDYING },
  { ...NOT_SHOWN, chapter: 122, value: PHOENIX_SPRING_SCENES.PH3_WHIZZBANGS },
  {
    ...NOT_SHOWN,
    chapter: 123,
    film: 5,
    value: PHOENIX_SPRING_SCENES.PH3_FLYOUT,
  },
]

/**
 * The dated stories of the characters the fifth story files, and what it adds
 * to the earlier ones'. Each entry gives the chapter, counted on from book 1,
 * that has told all of it, and a `film` only where that film tells every
 * sentence too. The page behind each: scripts/chronicle-sources-potter-phoenix.mjs.
 */
export const orderOfThePhoenixChronicles = {
  'piers-polkiss': [
    { ...NOT_SHOWN, chapter: 2, value: PHOENIX_OPENING_SCENES.PH1_TELLTALE },
    {
      ...NOT_SHOWN,
      chapter: 95,
      film: 5,
      value: PHOENIX_OPENING_SCENES.PH1_PARKEVENING,
    },
  ],
  'mrs-polkiss': [
    { ...NOT_SHOWN, chapter: 2, value: PHOENIX_OPENING_SCENES.PH1_TELLTALE },
  ],
  'gordon': [
    { ...NOT_SHOWN, chapter: 3, value: PHOENIX_OPENING_SCENES.PH1_HARRYHUNT },
  ],
  'malcolm': [
    { ...NOT_SHOWN, chapter: 3, value: PHOENIX_OPENING_SCENES.PH1_HARRYHUNT },
    {
      ...NOT_SHOWN,
      chapter: 95,
      film: 5,
      value: PHOENIX_OPENING_SCENES.PH1_PARKEVENING,
    },
  ],
  'dennis': [
    { ...NOT_SHOWN, chapter: 3, value: PHOENIX_OPENING_SCENES.PH1_HARRYHUNT },
  ],
  'dedalus-diggle': [
    { ...NOT_SHOWN, chapter: 5, value: PHOENIX_OPENING_SCENES.PH1_HANDSHAKES },
    {
      ...NOT_SHOWN,
      chapter: 97,
      value: PHOENIX_OPENING_SCENES.PH1_KITCHENVISIT,
    },
  ],
  'great-uncle-algie': [
    { ...NOT_SHOWN, chapter: 7, value: PHOENIX_OPENING_SCENES.PH1_BOUNCED },
    { ...NOT_SHOWN, chapter: 104, value: PHOENIX_ARRIVAL_SCENES.PH1_STINKSAP },
  ],
  'nevilles-grandmother': [
    { ...NOT_SHOWN, chapter: 9, value: PHOENIX_OPENING_SCENES.PH1_REMEMBER },
    { ...NOT_SHOWN, chapter: 105, value: PHOENIX_ARRIVAL_SCENES.PH1_CANCELLED },
    { ...NOT_SHOWN, chapter: 117, value: PHOENIX_WINTER_SCENES.PH2_NOTASHAMED },
  ],
  'gregory-the-smarmy': [
    {
      ...NOT_SHOWN,
      chapter: 9,
      value: PHOENIX_OPENING_SCENES.PH1_BEHINDSTATUE,
    },
  ],
  'baruffio': [
    { ...NOT_SHOWN, chapter: 10, value: PHOENIX_OPENING_SCENES.PH1_BUFFALO },
  ],
  'ronan': [
    { ...NOT_SHOWN, chapter: 15, value: PHOENIX_OPENING_SCENES.PH1_MARSBRIGHT },
    { ...NOT_SHOWN, chapter: 127, value: PHOENIX_ENDING_SCENES.PH3_FOALS },
  ],
  'bane': [
    { ...NOT_SHOWN, chapter: 15, value: PHOENIX_OPENING_SCENES.PH1_NORIDING },
    {
      ...NOT_SHOWN,
      chapter: 127,
      film: 5,
      value: PHOENIX_ENDING_SCENES.PH3_TREES,
    },
  ],
  'hermes': [
    { ...NOT_SHOWN, chapter: 20, value: PHOENIX_OPENING_SCENES.PH1_PREFECTOWL },
    {
      ...NOT_SHOWN,
      chapter: 108,
      value: PHOENIX_AUTUMN_SCENES.PH2_PERCYLETTER,
    },
  ],
  'harry-potter': [
    {
      ...NOT_SHOWN,
      chapter: 95,
      film: 5,
      value: PHOENIX_OPENING_SCENES.PH1_COLDNIGHT,
    },
    {
      ...NOT_SHOWN,
      chapter: 98,
      film: 5,
      value: PHOENIX_OPENING_SCENES.PH1_NONEWS,
    },
    {
      ...NOT_SHOWN,
      chapter: 102,
      film: 5,
      value: PHOENIX_ARRIVAL_SCENES.PH1_HEARING,
    },
    {
      ...NOT_SHOWN,
      chapter: 105,
      film: 5,
      value: PHOENIX_ARRIVAL_SCENES.PH1_ROOMMATES,
    },
    {
      ...NOT_SHOWN,
      chapter: 106,
      film: 5,
      value: PHOENIX_ARRIVAL_SCENES.PH1_NOSPELLS,
    },
    {
      ...NOT_SHOWN,
      chapter: 107,
      film: 5,
      value: PHOENIX_ARRIVAL_SCENES.PH1_MUSTNOTLIE,
    },
    { ...NOT_SHOWN, chapter: 109, value: PHOENIX_AUTUMN_SCENES.PH2_DRAWBACK },
    {
      ...NOT_SHOWN,
      chapter: 110,
      film: 5,
      value: PHOENIX_AUTUMN_SCENES.PH2_HOGSHEAD,
    },
    {
      ...NOT_SHOWN,
      chapter: 112,
      film: 5,
      value: PHOENIX_AUTUMN_SCENES.PH2_ROOMFORUS,
    },
    { ...NOT_SHOWN, chapter: 113, value: PHOENIX_AUTUMN_SCENES.PH2_LIFEBAN },
    {
      ...NOT_SHOWN,
      chapter: 115,
      film: 5,
      value: PHOENIX_WINTER_SCENES.PH2_MISTLETOE,
    },
    {
      ...NOT_SHOWN,
      chapter: 118,
      film: 5,
      value: PHOENIX_WINTER_SCENES.PH2_CLOSEMIND,
    },
    { ...NOT_SHOWN, chapter: 121, value: PHOENIX_SPRING_SCENES.PH3_DOBBYWARNS },
    { ...NOT_SHOWN, chapter: 123, value: PHOENIX_SPRING_SCENES.PH3_LASTTHING },
    {
      ...NOT_SHOWN,
      chapter: 125,
      film: 5,
      value: PHOENIX_SPRING_SCENES.PH3_VISION,
    },
    {
      ...NOT_SHOWN,
      chapter: 130,
      film: 5,
      value: PHOENIX_ENDING_SCENES.PH3_CHASE,
    },
    {
      ...NOT_SHOWN,
      chapter: 131,
      film: 5,
      value: PHOENIX_ENDING_SCENES.PH3_WHYNOT,
    },
    { ...NOT_SHOWN, chapter: 132, value: PHOENIX_ENDING_SCENES.PH3_NOGHOST },
  ],
  'dudley-dursley': [
    {
      ...NOT_SHOWN,
      chapter: 95,
      film: 5,
      value: PHOENIX_OPENING_SCENES.PH1_COLDNIGHT,
    },
    { ...NOT_SHOWN, chapter: 97, value: PHOENIX_OPENING_SCENES.PH1_BESTLAWN },
    { ...NOT_SHOWN, chapter: 132, value: PHOENIX_ENDING_SCENES.PH3_STATION },
  ],
  'dementors': [
    {
      ...NOT_SHOWN,
      chapter: 95,
      film: 5,
      value: PHOENIX_OPENING_SCENES.PH1_COLDNIGHT,
    },
    { ...NOT_SHOWN, chapter: 126, value: PHOENIX_ENDING_SCENES.PH3_WHOSENT },
  ],
  'mark-evans': [
    {
      ...NOT_SHOWN,
      chapter: 95,
      value: PHOENIX_OPENING_SCENES.PH1_TENYEARSOLD,
    },
  ],
  'bungy': [
    { ...NOT_SHOWN, chapter: 95, value: PHOENIX_OPENING_SCENES.PH1_WATERSKI },
  ],
  'mary-dorkins': [
    { ...NOT_SHOWN, chapter: 95, value: PHOENIX_OPENING_SCENES.PH1_WATERSKI },
  ],
  'mrs-figg': [
    {
      ...NOT_SHOWN,
      chapter: 96,
      film: 5,
      value: PHOENIX_OPENING_SCENES.PH1_WATCHING,
    },
    {
      ...NOT_SHOWN,
      chapter: 102,
      film: 5,
      value: PHOENIX_ARRIVAL_SCENES.PH1_OLDWITNESS,
    },
  ],
  'mr-tibbles': [
    { ...NOT_SHOWN, chapter: 96, value: PHOENIX_OPENING_SCENES.PH1_CATFOOD },
  ],
  'mundungus-fletcher': [
    { ...NOT_SHOWN, chapter: 96, value: PHOENIX_OPENING_SCENES.PH1_CATFOOD },
    { ...NOT_SHOWN, chapter: 99, value: PHOENIX_OPENING_SCENES.PH1_TOADS },
    {
      ...NOT_SHOWN,
      chapter: 100,
      value: PHOENIX_ARRIVAL_SCENES.PH1_PURPLEROBES,
    },
    { ...NOT_SHOWN, chapter: 111, value: PHOENIX_AUTUMN_SCENES.PH2_BLACKVEIL },
  ],
  'mr-prentice': [
    { ...NOT_SHOWN, chapter: 96, value: PHOENIX_OPENING_SCENES.PH1_WANDOUT },
  ],
  'mafalda-hopkirk': [
    {
      ...NOT_SHOWN,
      chapter: 96,
      film: 5,
      value: PHOENIX_OPENING_SCENES.PH1_EXPELLED,
    },
  ],
  'petunia-dursley': [
    {
      ...NOT_SHOWN,
      chapter: 96,
      value: PHOENIX_OPENING_SCENES.PH1_REDENVELOPE,
    },
    { ...NOT_SHOWN, chapter: 97, value: PHOENIX_OPENING_SCENES.PH1_BESTLAWN },
    { ...NOT_SHOWN, chapter: 132, value: PHOENIX_ENDING_SCENES.PH3_STATION },
  ],
  'vernon-dursley': [
    {
      ...NOT_SHOWN,
      chapter: 96,
      value: PHOENIX_OPENING_SCENES.PH1_REDENVELOPE,
    },
    { ...NOT_SHOWN, chapter: 97, value: PHOENIX_OPENING_SCENES.PH1_BESTLAWN },
    { ...NOT_SHOWN, chapter: 132, value: PHOENIX_ENDING_SCENES.PH3_STATION },
  ],
  'nymphadora-tonks': [
    {
      ...NOT_SHOWN,
      chapter: 97,
      film: 5,
      value: PHOENIX_OPENING_SCENES.PH1_GUARD,
    },
    { ...NOT_SHOWN, chapter: 98, value: PHOENIX_OPENING_SCENES.PH1_CURTAINS },
    { ...NOT_SHOWN, chapter: 101, value: PHOENIX_ARRIVAL_SCENES.PH1_QUESTIONS },
    { ...NOT_SHOWN, chapter: 104, value: PHOENIX_ARRIVAL_SCENES.PH1_BLACKDOG },
    { ...NOT_SHOWN, chapter: 118, value: PHOENIX_WINTER_SCENES.PH2_BUSRIDE },
    {
      ...NOT_SHOWN,
      chapter: 129,
      film: 5,
      value: PHOENIX_ENDING_SCENES.PH3_RESCUE,
    },
    { ...NOT_SHOWN, chapter: 132, value: PHOENIX_ENDING_SCENES.PH3_STATION },
  ],
  'kingsley-shacklebolt': [
    {
      ...NOT_SHOWN,
      chapter: 97,
      film: 5,
      value: PHOENIX_OPENING_SCENES.PH1_GUARD,
    },
    { ...NOT_SHOWN, chapter: 121, value: PHOENIX_SPRING_SCENES.PH3_SNEAK },
    {
      ...NOT_SHOWN,
      chapter: 129,
      film: 5,
      value: PHOENIX_ENDING_SCENES.PH3_RESCUE,
    },
  ],
  'alastor-moody': [
    {
      ...NOT_SHOWN,
      chapter: 97,
      film: 5,
      value: PHOENIX_OPENING_SCENES.PH1_GUARD,
    },
    { ...NOT_SHOWN, chapter: 103, value: PHOENIX_ARRIVAL_SCENES.PH1_FACES },
    { ...NOT_SHOWN, chapter: 116, value: PHOENIX_WINTER_SCENES.PH2_OVERHEARD },
    {
      ...NOT_SHOWN,
      chapter: 129,
      film: 5,
      value: PHOENIX_ENDING_SCENES.PH3_RESCUE,
    },
    { ...NOT_SHOWN, chapter: 132, value: PHOENIX_ENDING_SCENES.PH3_STATION },
  ],
  'elphias-doge': [
    {
      ...NOT_SHOWN,
      chapter: 97,
      film: 5,
      value: PHOENIX_OPENING_SCENES.PH1_GUARD,
    },
  ],
  'emmeline-vance': [
    {
      ...NOT_SHOWN,
      chapter: 97,
      film: 5,
      value: PHOENIX_OPENING_SCENES.PH1_GUARD,
    },
  ],
  'hestia-jones': [
    {
      ...NOT_SHOWN,
      chapter: 97,
      value: PHOENIX_OPENING_SCENES.PH1_KITCHENVISIT,
    },
  ],
  'sturgis-podmore': [
    {
      ...NOT_SHOWN,
      chapter: 97,
      value: PHOENIX_OPENING_SCENES.PH1_KITCHENVISIT,
    },
    { ...NOT_SHOWN, chapter: 108, value: PHOENIX_AUTUMN_SCENES.PH2_ONEOCLOCK },
  ],
  'ron-weasley': [
    {
      ...NOT_SHOWN,
      chapter: 98,
      film: 5,
      value: PHOENIX_OPENING_SCENES.PH1_NONEWS,
    },
    {
      ...NOT_SHOWN,
      chapter: 100,
      value: PHOENIX_ARRIVAL_SCENES.PH1_PURPLEROBES,
    },
    { ...NOT_SHOWN, chapter: 103, value: PHOENIX_ARRIVAL_SCENES.PH1_BADGES },
    {
      ...NOT_SHOWN,
      chapter: 105,
      film: 5,
      value: PHOENIX_ARRIVAL_SCENES.PH1_ROOMMATES,
    },
    {
      ...NOT_SHOWN,
      chapter: 107,
      value: PHOENIX_ARRIVAL_SCENES.PH1_HIDINGPLACE,
    },
    {
      ...NOT_SHOWN,
      chapter: 108,
      value: PHOENIX_AUTUMN_SCENES.PH2_PERCYLETTER,
    },
    { ...NOT_SHOWN, chapter: 109, value: PHOENIX_AUTUMN_SCENES.PH2_MURTLAP },
    { ...NOT_SHOWN, chapter: 113, value: PHOENIX_AUTUMN_SCENES.PH2_KINGSONG },
    {
      ...NOT_SHOWN,
      chapter: 115,
      film: 5,
      value: PHOENIX_WINTER_SCENES.PH2_TEASPOON,
    },
    { ...NOT_SHOWN, chapter: 124, value: PHOENIX_SPRING_SCENES.PH3_OURKING },
    {
      ...NOT_SHOWN,
      chapter: 127,
      film: 5,
      value: PHOENIX_ENDING_SCENES.PH3_SIXFLY,
    },
    { ...NOT_SHOWN, chapter: 129, value: PHOENIX_ENDING_SCENES.PH3_BRAINS },
  ],
  'hermione-granger': [
    {
      ...NOT_SHOWN,
      chapter: 98,
      film: 5,
      value: PHOENIX_OPENING_SCENES.PH1_NONEWS,
    },
    { ...NOT_SHOWN, chapter: 103, value: PHOENIX_ARRIVAL_SCENES.PH1_BADGES },
    {
      ...NOT_SHOWN,
      chapter: 106,
      film: 5,
      value: PHOENIX_ARRIVAL_SCENES.PH1_NOSPELLS,
    },
    { ...NOT_SHOWN, chapter: 107, value: PHOENIX_ARRIVAL_SCENES.PH1_TESTERS },
    { ...NOT_SHOWN, chapter: 109, value: PHOENIX_AUTUMN_SCENES.PH2_MURTLAP },
    {
      ...NOT_SHOWN,
      chapter: 110,
      film: 5,
      value: PHOENIX_AUTUMN_SCENES.PH2_HOGSHEAD,
    },
    { ...NOT_SHOWN, chapter: 113, value: PHOENIX_AUTUMN_SCENES.PH2_COINS },
    {
      ...NOT_SHOWN,
      chapter: 115,
      film: 5,
      value: PHOENIX_WINTER_SCENES.PH2_TEASPOON,
    },
    { ...NOT_SHOWN, chapter: 119, value: PHOENIX_SPRING_SCENES.PH3_UNPAID },
    { ...NOT_SHOWN, chapter: 121, value: PHOENIX_SPRING_SCENES.PH3_SWANOTTER },
    {
      ...NOT_SHOWN,
      chapter: 127,
      film: 5,
      value: PHOENIX_ENDING_SCENES.PH3_TREES,
    },
    { ...NOT_SHOWN, chapter: 129, value: PHOENIX_ENDING_SCENES.PH3_SILENCED },
  ],
  'fred-weasley': TWINS,
  'george-weasley': TWINS,
  'mrs-black': [
    { ...NOT_SHOWN, chapter: 98, value: PHOENIX_OPENING_SCENES.PH1_CURTAINS },
  ],
  'percy-weasley': [
    {
      ...NOT_SHOWN,
      chapter: 98,
      value: PHOENIX_OPENING_SCENES.PH1_JUNIORASSISTANT,
    },
    { ...NOT_SHOWN, chapter: 102, value: PHOENIX_ARRIVAL_SCENES.PH1_SCRIBE },
    {
      ...NOT_SHOWN,
      chapter: 108,
      value: PHOENIX_AUTUMN_SCENES.PH2_PERCYLETTER,
    },
    { ...NOT_SHOWN, chapter: 117, value: PHOENIX_WINTER_SCENES.PH2_SENTBACK },
  ],
  'arthur-weasley': [
    {
      ...NOT_SHOWN,
      chapter: 98,
      value: PHOENIX_OPENING_SCENES.PH1_JUNIORASSISTANT,
    },
    {
      ...NOT_SHOWN,
      chapter: 101,
      value: PHOENIX_ARRIVAL_SCENES.PH1_COURTROOMTEN,
    },
    {
      ...NOT_SHOWN,
      chapter: 116,
      film: 5,
      value: PHOENIX_WINTER_SCENES.PH2_SNAKEDREAM,
    },
    {
      ...NOT_SHOWN,
      chapter: 117,
      value: PHOENIX_WINTER_SCENES.PH2_MUGGLESTITCHES,
    },
    { ...NOT_SHOWN, chapter: 118, value: PHOENIX_WINTER_SCENES.PH2_KITCHENROW },
  ],
  'bill-weasley': [
    {
      ...NOT_SHOWN,
      chapter: 98,
      value: PHOENIX_OPENING_SCENES.PH1_ENGLISHLESSONS,
    },
  ],
  'fleur-delacour': [
    {
      ...NOT_SHOWN,
      chapter: 98,
      value: PHOENIX_OPENING_SCENES.PH1_ENGLISHLESSONS,
    },
  ],
  'will': [
    { ...NOT_SHOWN, chapter: 99, value: PHOENIX_OPENING_SCENES.PH1_TOADS },
  ],
  'warty-harris': [
    { ...NOT_SHOWN, chapter: 99, value: PHOENIX_OPENING_SCENES.PH1_TOADS },
  ],
  'ragnok': [
    { ...NOT_SHOWN, chapter: 99, value: PHOENIX_OPENING_SCENES.PH1_GOBLINGOLD },
  ],
  'sirius-black': [
    {
      ...NOT_SHOWN,
      chapter: 99,
      film: 5,
      value: PHOENIX_OPENING_SCENES.PH1_TELLHIM,
    },
    {
      ...NOT_SHOWN,
      chapter: 100,
      film: 5,
      value: PHOENIX_ARRIVAL_SCENES.PH1_FAMILYTREE,
    },
    { ...NOT_SHOWN, chapter: 104, value: PHOENIX_ARRIVAL_SCENES.PH1_BLACKDOG },
    {
      ...NOT_SHOWN,
      chapter: 108,
      value: PHOENIX_AUTUMN_SCENES.PH2_WEREWOLFLAW,
    },
    { ...NOT_SHOWN, chapter: 111, value: PHOENIX_AUTUMN_SCENES.PH2_HANDINFIRE },
    {
      ...NOT_SHOWN,
      chapter: 116,
      film: 5,
      value: PHOENIX_WINTER_SCENES.PH2_NOTHISFAULT,
    },
    { ...NOT_SHOWN, chapter: 118, value: PHOENIX_WINTER_SCENES.PH2_KITCHENROW },
    { ...NOT_SHOWN, chapter: 123, value: PHOENIX_SPRING_SCENES.PH3_FIRESIDE },
    {
      ...NOT_SHOWN,
      chapter: 129,
      film: 5,
      value: PHOENIX_ENDING_SCENES.PH3_ARCH,
    },
  ],
  'molly-weasley': [
    {
      ...NOT_SHOWN,
      chapter: 99,
      film: 5,
      value: PHOENIX_OPENING_SCENES.PH1_TELLHIM,
    },
    { ...NOT_SHOWN, chapter: 100, value: PHOENIX_ARRIVAL_SCENES.PH1_DOXYWAR },
    { ...NOT_SHOWN, chapter: 103, value: PHOENIX_ARRIVAL_SCENES.PH1_WORSTFEAR },
    { ...NOT_SHOWN, chapter: 117, value: PHOENIX_WINTER_SCENES.PH2_SENTBACK },
  ],
  'cornelius-fudge': [
    {
      ...NOT_SHOWN,
      chapter: 99,
      film: 5,
      value: PHOENIX_OPENING_SCENES.PH1_FUDGEFEAR,
    },
    {
      ...NOT_SHOWN,
      chapter: 121,
      film: 5,
      value: PHOENIX_SPRING_SCENES.PH3_WONTCOME,
    },
    {
      ...NOT_SHOWN,
      chapter: 130,
      film: 5,
      value: PHOENIX_ENDING_SCENES.PH3_HESBACK,
    },
  ],
  'millicent-bagnold': [
    { ...NOT_SHOWN, chapter: 99, value: PHOENIX_OPENING_SCENES.PH1_EMPTYCHAIR },
  ],
  'kreacher': [
    {
      ...NOT_SHOWN,
      chapter: 100,
      film: 5,
      value: PHOENIX_ARRIVAL_SCENES.PH1_MUTTERING,
    },
    { ...NOT_SHOWN, chapter: 117, value: PHOENIX_WINTER_SCENES.PH2_QUILT },
    { ...NOT_SHOWN, chapter: 126, value: PHOENIX_ENDING_SCENES.PH3_ELFINFIRE },
    { ...NOT_SHOWN, chapter: 131, value: PHOENIX_ENDING_SCENES.PH3_ELFLIED },
  ],
  'andromeda-tonks': [
    {
      ...NOT_SHOWN,
      chapter: 100,
      value: PHOENIX_ARRIVAL_SCENES.PH1_MARRIEDOUT,
    },
  ],
  'ted-tonks': [
    {
      ...NOT_SHOWN,
      chapter: 100,
      value: PHOENIX_ARRIVAL_SCENES.PH1_MARRIEDOUT,
    },
  ],
  'alphard-black': [
    { ...NOT_SHOWN, chapter: 100, value: PHOENIX_ARRIVAL_SCENES.PH1_UNCLEGOLD },
  ],
  'regulus-black': [
    {
      ...NOT_SHOWN,
      chapter: 100,
      value: PHOENIX_ARRIVAL_SCENES.PH1_YOUNGERBROTHER,
    },
  ],
  'elladora-black': [
    {
      ...NOT_SHOWN,
      chapter: 100,
      value: PHOENIX_ARRIVAL_SCENES.PH1_BLACKAUNTS,
    },
  ],
  'araminta-meliflua': [
    {
      ...NOT_SHOWN,
      chapter: 100,
      value: PHOENIX_ARRIVAL_SCENES.PH1_BLACKAUNTS,
    },
  ],
  'rabastan-lestrange': [
    {
      ...NOT_SHOWN,
      chapter: 100,
      value: PHOENIX_ARRIVAL_SCENES.PH1_THREELESTRANGES,
    },
    { ...NOT_SHOWN, chapter: 129, value: PHOENIX_ENDING_SCENES.PH3_BABYHEAD },
  ],
  'mr-lestrange': [
    {
      ...NOT_SHOWN,
      chapter: 100,
      value: PHOENIX_ARRIVAL_SCENES.PH1_THREELESTRANGES,
    },
    { ...NOT_SHOWN, chapter: 129, value: PHOENIX_ENDING_SCENES.PH3_PLUTO },
    { ...NOT_SHOWN, chapter: 130, value: PHOENIX_ENDING_SCENES.PH3_TIEDUP },
  ],
  'ginny-weasley': [
    { ...NOT_SHOWN, chapter: 100, value: PHOENIX_ARRIVAL_SCENES.PH1_DOXYWAR },
    { ...NOT_SHOWN, chapter: 110, value: PHOENIX_AUTUMN_SCENES.PH2_DARKONE },
    { ...NOT_SHOWN, chapter: 112, value: PHOENIX_AUTUMN_SCENES.PH2_DANAME },
    { ...NOT_SHOWN, chapter: 115, value: PHOENIX_WINTER_SCENES.PH2_NEWTEAM },
    { ...NOT_SHOWN, chapter: 117, value: PHOENIX_WINTER_SCENES.PH2_IKNOWHOW },
    { ...NOT_SHOWN, chapter: 120, value: PHOENIX_SPRING_SCENES.PH3_SNEEZE },
    { ...NOT_SHOWN, chapter: 126, value: PHOENIX_ENDING_SCENES.PH3_HELDFAST },
    { ...NOT_SHOWN, chapter: 127, value: PHOENIX_ENDING_SCENES.PH3_BATBOGEY },
    { ...NOT_SHOWN, chapter: 129, value: PHOENIX_ENDING_SCENES.PH3_PLUTO },
    { ...NOT_SHOWN, chapter: 132, value: PHOENIX_ENDING_SCENES.PH3_BADLOSER },
  ],
  'bob': [
    {
      ...NOT_SHOWN,
      chapter: 101,
      film: 5,
      value: PHOENIX_ARRIVAL_SCENES.PH1_LIFTBOX,
    },
  ],
  'eric-munch': [
    { ...NOT_SHOWN, chapter: 101, value: PHOENIX_ARRIVAL_SCENES.PH1_FRONTDESK },
    { ...NOT_SHOWN, chapter: 108, value: PHOENIX_AUTUMN_SCENES.PH2_ONEOCLOCK },
  ],
  'perkins': [
    {
      ...NOT_SHOWN,
      chapter: 101,
      value: PHOENIX_ARRIVAL_SCENES.PH1_COURTROOMTEN,
    },
  ],
  'rufus-scrimgeour': [
    { ...NOT_SHOWN, chapter: 101, value: PHOENIX_ARRIVAL_SCENES.PH1_QUESTIONS },
  ],
  'albus-dumbledore': [
    {
      ...NOT_SHOWN,
      chapter: 102,
      film: 5,
      value: PHOENIX_ARRIVAL_SCENES.PH1_HEARING,
    },
    {
      ...NOT_SHOWN,
      chapter: 116,
      film: 5,
      value: PHOENIX_WINTER_SCENES.PH2_LOOKAWAY,
    },
    {
      ...NOT_SHOWN,
      chapter: 120,
      film: 5,
      value: PHOENIX_SPRING_SCENES.PH3_TEARSINHALL,
    },
    {
      ...NOT_SHOWN,
      chapter: 121,
      film: 5,
      value: PHOENIX_SPRING_SCENES.PH3_WONTCOME,
    },
    {
      ...NOT_SHOWN,
      chapter: 130,
      film: 5,
      value: PHOENIX_ENDING_SCENES.PH3_DUEL,
    },
    {
      ...NOT_SHOWN,
      chapter: 131,
      film: 5,
      value: PHOENIX_ENDING_SCENES.PH3_WHYNOT,
    },
  ],
  'amelia-bones': [
    {
      ...NOT_SHOWN,
      chapter: 102,
      film: 5,
      value: PHOENIX_ARRIVAL_SCENES.PH1_HEARING,
    },
  ],
  'dolores-umbridge': [
    {
      ...NOT_SHOWN,
      chapter: 102,
      film: 5,
      value: PHOENIX_ARRIVAL_SCENES.PH1_SWEETVOICE,
    },
    {
      ...NOT_SHOWN,
      chapter: 105,
      film: 5,
      value: PHOENIX_ARRIVAL_SCENES.PH1_WELCOMESPEECH,
    },
    {
      ...NOT_SHOWN,
      chapter: 106,
      film: 5,
      value: PHOENIX_ARRIVAL_SCENES.PH1_NOSPELLS,
    },
    {
      ...NOT_SHOWN,
      chapter: 107,
      film: 5,
      value: PHOENIX_ARRIVAL_SCENES.PH1_MUSTNOTLIE,
    },
    {
      ...NOT_SHOWN,
      chapter: 109,
      film: 5,
      value: PHOENIX_AUTUMN_SCENES.PH2_INQUISITOR,
    },
    {
      ...NOT_SHOWN,
      chapter: 111,
      film: 5,
      value: PHOENIX_AUTUMN_SCENES.PH2_BANNED,
    },
    { ...NOT_SHOWN, chapter: 113, value: PHOENIX_AUTUMN_SCENES.PH2_LIFEBAN },
    {
      ...NOT_SHOWN,
      chapter: 115,
      value: PHOENIX_WINTER_SCENES.PH2_SPEAKSLOWLY,
    },
    { ...NOT_SHOWN, chapter: 120, value: PHOENIX_SPRING_SCENES.PH3_BANNED },
    {
      ...NOT_SHOWN,
      chapter: 126,
      film: 5,
      value: PHOENIX_ENDING_SCENES.PH3_NOPOTION,
    },
    {
      ...NOT_SHOWN,
      chapter: 132,
      value: PHOENIX_ENDING_SCENES.PH3_WALKINGSTICK,
    },
  ],
  'marlene-mckinnon': [
    {
      ...NOT_SHOWN,
      chapter: 103,
      film: 5,
      value: PHOENIX_ARRIVAL_SCENES.PH1_OLDPHOTO,
    },
  ],
  'alice-longbottom': [
    {
      ...NOT_SHOWN,
      chapter: 103,
      film: 5,
      value: PHOENIX_ARRIVAL_SCENES.PH1_OLDPHOTO,
    },
    { ...NOT_SHOWN, chapter: 117, value: PHOENIX_WINTER_SCENES.PH2_WRAPPER },
  ],
  'frank-longbottom': [
    {
      ...NOT_SHOWN,
      chapter: 103,
      film: 5,
      value: PHOENIX_ARRIVAL_SCENES.PH1_OLDPHOTO,
    },
    { ...NOT_SHOWN, chapter: 117, value: PHOENIX_WINTER_SCENES.PH2_NOTASHAMED },
  ],
  'gideon-prewett': [
    { ...NOT_SHOWN, chapter: 103, value: PHOENIX_ARRIVAL_SCENES.PH1_BROTHERS },
  ],
  'fabian-prewett': [
    { ...NOT_SHOWN, chapter: 103, value: PHOENIX_ARRIVAL_SCENES.PH1_BROTHERS },
  ],
  'benjy-fenwick': [
    { ...NOT_SHOWN, chapter: 103, value: PHOENIX_ARRIVAL_SCENES.PH1_FACES },
  ],
  'edgar-bones': [
    { ...NOT_SHOWN, chapter: 103, value: PHOENIX_ARRIVAL_SCENES.PH1_FACES },
  ],
  'caradoc-dearborn': [
    { ...NOT_SHOWN, chapter: 103, value: PHOENIX_ARRIVAL_SCENES.PH1_FACES },
  ],
  'dorcas-meadowes': [
    { ...NOT_SHOWN, chapter: 103, value: PHOENIX_ARRIVAL_SCENES.PH1_FACES },
  ],
  'remus-lupin': [
    { ...NOT_SHOWN, chapter: 103, value: PHOENIX_ARRIVAL_SCENES.PH1_WORSTFEAR },
    {
      ...NOT_SHOWN,
      chapter: 108,
      value: PHOENIX_AUTUMN_SCENES.PH2_WEREWOLFLAW,
    },
    { ...NOT_SHOWN, chapter: 123, value: PHOENIX_SPRING_SCENES.PH3_FIRESIDE },
    {
      ...NOT_SHOWN,
      chapter: 129,
      film: 5,
      value: PHOENIX_ENDING_SCENES.PH3_ARCH,
    },
    { ...NOT_SHOWN, chapter: 132, value: PHOENIX_ENDING_SCENES.PH3_STATION },
  ],
  'doris-purkiss': [
    {
      ...NOT_SHOWN,
      chapter: 104,
      value: PHOENIX_ARRIVAL_SCENES.PH1_SINGERSTORY,
    },
  ],
  'stubby-boardman': [
    {
      ...NOT_SHOWN,
      chapter: 104,
      value: PHOENIX_ARRIVAL_SCENES.PH1_SINGERSTORY,
    },
  ],
  'luna-lovegood': [
    {
      ...NOT_SHOWN,
      chapter: 104,
      film: 5,
      value: PHOENIX_ARRIVAL_SCENES.PH1_UPSIDEDOWN,
    },
    { ...NOT_SHOWN, chapter: 113, value: PHOENIX_AUTUMN_SCENES.PH2_LIONHAT },
    { ...NOT_SHOWN, chapter: 119, value: PHOENIX_SPRING_SCENES.PH3_UNPAID },
    {
      ...NOT_SHOWN,
      chapter: 127,
      film: 5,
      value: PHOENIX_ENDING_SCENES.PH3_SIXFLY,
    },
    {
      ...NOT_SHOWN,
      chapter: 128,
      film: 5,
      value: PHOENIX_ENDING_SCENES.PH3_VOICES,
    },
    { ...NOT_SHOWN, chapter: 129, value: PHOENIX_ENDING_SCENES.PH3_PLUTO },
    {
      ...NOT_SHOWN,
      chapter: 132,
      film: 5,
      value: PHOENIX_ENDING_SCENES.PH3_LOSTTHINGS,
    },
  ],
  'neville-longbottom': [
    { ...NOT_SHOWN, chapter: 104, value: PHOENIX_ARRIVAL_SCENES.PH1_STINKSAP },
    { ...NOT_SHOWN, chapter: 105, value: PHOENIX_ARRIVAL_SCENES.PH1_CANCELLED },
    { ...NOT_SHOWN, chapter: 111, value: PHOENIX_AUTUMN_SCENES.PH2_WRONGJOKE },
    { ...NOT_SHOWN, chapter: 112, value: PHOENIX_AUTUMN_SCENES.PH2_FIRSTWIN },
    { ...NOT_SHOWN, chapter: 117, value: PHOENIX_WINTER_SCENES.PH2_WRAPPER },
    { ...NOT_SHOWN, chapter: 126, value: PHOENIX_ENDING_SCENES.PH3_HELDFAST },
    {
      ...NOT_SHOWN,
      chapter: 127,
      film: 5,
      value: PHOENIX_ENDING_SCENES.PH3_SIXFLY,
    },
    { ...NOT_SHOWN, chapter: 129, value: PHOENIX_ENDING_SCENES.PH3_WANDINEYE },
    { ...NOT_SHOWN, chapter: 131, value: PHOENIX_ENDING_SCENES.PH3_OTHERBOY },
  ],
  'anthony-goldstein': [
    { ...NOT_SHOWN, chapter: 104, value: PHOENIX_ARRIVAL_SCENES.PH1_PREFECTS },
    { ...NOT_SHOWN, chapter: 110, value: PHOENIX_AUTUMN_SCENES.PH2_SWORDTALE },
  ],
  'padma-patil': [
    { ...NOT_SHOWN, chapter: 104, value: PHOENIX_ARRIVAL_SCENES.PH1_PREFECTS },
  ],
  'ernie-macmillan': [
    { ...NOT_SHOWN, chapter: 104, value: PHOENIX_ARRIVAL_SCENES.PH1_PREFECTS },
    { ...NOT_SHOWN, chapter: 122, value: PHOENIX_SPRING_SCENES.PH3_MINUSFIVE },
    { ...NOT_SHOWN, chapter: 132, value: PHOENIX_ENDING_SCENES.PH3_THREESLUGS },
  ],
  'hannah-abbott': [
    { ...NOT_SHOWN, chapter: 104, value: PHOENIX_ARRIVAL_SCENES.PH1_PREFECTS },
    { ...NOT_SHOWN, chapter: 125, value: PHOENIX_SPRING_SCENES.PH3_FLAMINGOS },
    { ...NOT_SHOWN, chapter: 132, value: PHOENIX_ENDING_SCENES.PH3_THREESLUGS },
  ],
  'draco-malfoy': [
    { ...NOT_SHOWN, chapter: 104, value: PHOENIX_ARRIVAL_SCENES.PH1_PREFECTS },
    {
      ...NOT_SHOWN,
      chapter: 107,
      value: PHOENIX_ARRIVAL_SCENES.PH1_HAGRIDGONE,
    },
    { ...NOT_SHOWN, chapter: 111, value: PHOENIX_AUTUMN_SCENES.PH2_WRONGJOKE },
    { ...NOT_SHOWN, chapter: 113, value: PHOENIX_AUTUMN_SCENES.PH2_KINGSONG },
    { ...NOT_SHOWN, chapter: 120, value: PHOENIX_SPRING_SCENES.PH3_FOURSONS },
    { ...NOT_SHOWN, chapter: 121, value: PHOENIX_SPRING_SCENES.PH3_DOBBYWARNS },
    { ...NOT_SHOWN, chapter: 122, value: PHOENIX_SPRING_SCENES.PH3_MINUSFIVE },
    {
      ...NOT_SHOWN,
      chapter: 126,
      film: 5,
      value: PHOENIX_ENDING_SCENES.PH3_NOPOTION,
    },
    { ...NOT_SHOWN, chapter: 127, value: PHOENIX_ENDING_SCENES.PH3_BATBOGEY },
    { ...NOT_SHOWN, chapter: 132, value: PHOENIX_ENDING_SCENES.PH3_THREESLUGS },
  ],
  'pansy-parkinson': [
    { ...NOT_SHOWN, chapter: 104, value: PHOENIX_ARRIVAL_SCENES.PH1_PREFECTS },
  ],
  'euan-abercrombie': [
    {
      ...NOT_SHOWN,
      chapter: 105,
      value: PHOENIX_ARRIVAL_SCENES.PH1_FIRSTANDLAST,
    },
  ],
  'rose-zeller': [
    {
      ...NOT_SHOWN,
      chapter: 105,
      value: PHOENIX_ARRIVAL_SCENES.PH1_FIRSTANDLAST,
    },
  ],
  'sorting-hat': [
    {
      ...NOT_SHOWN,
      chapter: 105,
      value: PHOENIX_ARRIVAL_SCENES.PH1_FIRSTANDLAST,
    },
  ],
  'seamus-finnigan': [
    {
      ...NOT_SHOWN,
      chapter: 105,
      film: 5,
      value: PHOENIX_ARRIVAL_SCENES.PH1_ROOMMATES,
    },
    {
      ...NOT_SHOWN,
      chapter: 120,
      film: 5,
      value: PHOENIX_SPRING_SCENES.PH3_SORRY,
    },
    { ...NOT_SHOWN, chapter: 121, value: PHOENIX_SPRING_SCENES.PH3_SWANOTTER },
  ],
  'dean-thomas': [
    { ...NOT_SHOWN, chapter: 105, value: PHOENIX_ARRIVAL_SCENES.PH1_CANCELLED },
    { ...NOT_SHOWN, chapter: 132, value: PHOENIX_ENDING_SCENES.PH3_BADLOSER },
  ],
  'patricia-stimpson': [
    {
      ...NOT_SHOWN,
      chapter: 106,
      value: PHOENIX_ARRIVAL_SCENES.PH1_EXAMNERVES,
    },
  ],
  'kenneth-towler': [
    {
      ...NOT_SHOWN,
      chapter: 106,
      value: PHOENIX_ARRIVAL_SCENES.PH1_EXAMNERVES,
    },
  ],
  'wilbert-slinkhard': [
    { ...NOT_SHOWN, chapter: 106, value: PHOENIX_ARRIVAL_SCENES.PH1_SLINKHARD },
  ],
  'inigo-imago': [
    { ...NOT_SHOWN, chapter: 106, value: PHOENIX_ARRIVAL_SCENES.PH1_DREAMBOOK },
  ],
  'sybill-trelawney': [
    { ...NOT_SHOWN, chapter: 106, value: PHOENIX_ARRIVAL_SCENES.PH1_DREAMBOOK },
    { ...NOT_SHOWN, chapter: 109, value: PHOENIX_AUTUMN_SCENES.PH2_SEER },
    {
      ...NOT_SHOWN,
      chapter: 120,
      film: 5,
      value: PHOENIX_SPRING_SCENES.PH3_TEARSINHALL,
    },
    { ...NOT_SHOWN, chapter: 131, value: PHOENIX_ENDING_SCENES.PH3_OTHERBOY },
  ],
  'vicky-frobisher': [
    {
      ...NOT_SHOWN,
      chapter: 107,
      value: PHOENIX_ARRIVAL_SCENES.PH1_KEEPERTRIAL,
    },
  ],
  'geoffrey-hooper': [
    {
      ...NOT_SHOWN,
      chapter: 107,
      value: PHOENIX_ARRIVAL_SCENES.PH1_KEEPERTRIAL,
    },
  ],
  'angelina-johnson': [
    {
      ...NOT_SHOWN,
      chapter: 107,
      value: PHOENIX_ARRIVAL_SCENES.PH1_KEEPERTRIAL,
    },
    { ...NOT_SHOWN, chapter: 113, value: PHOENIX_AUTUMN_SCENES.PH2_NOHOMEWORK },
  ],
  'lachlan-the-lanky': [
    {
      ...NOT_SHOWN,
      chapter: 107,
      value: PHOENIX_ARRIVAL_SCENES.PH1_HIDINGPLACE,
    },
  ],
  'lee-jordan': [
    { ...NOT_SHOWN, chapter: 107, value: PHOENIX_ARRIVAL_SCENES.PH1_TESTERS },
    { ...NOT_SHOWN, chapter: 124, value: PHOENIX_SPRING_SCENES.PH3_OURKING },
    { ...NOT_SHOWN, chapter: 125, value: PHOENIX_SPRING_SCENES.PH3_NIFFLER },
  ],
  'professor-grubbly-plank': [
    {
      ...NOT_SHOWN,
      chapter: 107,
      value: PHOENIX_ARRIVAL_SCENES.PH1_HAGRIDGONE,
    },
    { ...NOT_SHOWN, chapter: 111, value: PHOENIX_AUTUMN_SCENES.PH2_HURTWING },
  ],
  'filch': [
    { ...NOT_SHOWN, chapter: 108, value: PHOENIX_AUTUMN_SCENES.PH2_DUNGBOMBS },
    { ...NOT_SHOWN, chapter: 122, value: PHOENIX_SPRING_SCENES.PH3_WHIZZBANGS },
    { ...NOT_SHOWN, chapter: 132, value: PHOENIX_ENDING_SCENES.PH3_SWAMPPATCH },
  ],
  'cho-chang': [
    { ...NOT_SHOWN, chapter: 108, value: PHOENIX_AUTUMN_SCENES.PH2_DUNGBOMBS },
    { ...NOT_SHOWN, chapter: 112, value: PHOENIX_AUTUMN_SCENES.PH2_SLEEVE },
    {
      ...NOT_SHOWN,
      chapter: 115,
      film: 5,
      value: PHOENIX_WINTER_SCENES.PH2_MISTLETOE,
    },
    { ...NOT_SHOWN, chapter: 119, value: PHOENIX_SPRING_SCENES.PH3_TEASHOP },
    { ...NOT_SHOWN, chapter: 121, value: PHOENIX_SPRING_SCENES.PH3_SWANOTTER },
    { ...NOT_SHOWN, chapter: 132, value: PHOENIX_ENDING_SCENES.PH3_BADLOSER },
  ],
  'nearly-headless-nick': [
    { ...NOT_SHOWN, chapter: 108, value: PHOENIX_AUTUMN_SCENES.PH2_BUST },
    { ...NOT_SHOWN, chapter: 132, value: PHOENIX_ENDING_SCENES.PH3_NOGHOST },
  ],
  'peeves': [
    { ...NOT_SHOWN, chapter: 108, value: PHOENIX_AUTUMN_SCENES.PH2_BUST },
    { ...NOT_SHOWN, chapter: 124, value: PHOENIX_SPRING_SCENES.PH3_CHANDELIER },
    {
      ...NOT_SHOWN,
      chapter: 132,
      value: PHOENIX_ENDING_SCENES.PH3_WALKINGSTICK,
    },
  ],
  'paracelsus': [
    { ...NOT_SHOWN, chapter: 108, value: PHOENIX_AUTUMN_SCENES.PH2_BUST },
  ],
  'wilfred-the-wistful': [
    { ...NOT_SHOWN, chapter: 108, value: PHOENIX_AUTUMN_SCENES.PH4_STATUE },
  ],
  'griselda-marchbanks': [
    { ...NOT_SHOWN, chapter: 109, value: PHOENIX_AUTUMN_SCENES.PH2_RESIGN },
    {
      ...NOT_SHOWN,
      chapter: 125,
      value: PHOENIX_SPRING_SCENES.PH3_OLDEXAMINER,
    },
  ],
  'tiberius-ogden': [
    { ...NOT_SHOWN, chapter: 109, value: PHOENIX_AUTUMN_SCENES.PH2_RESIGN },
    { ...NOT_SHOWN, chapter: 125, value: PHOENIX_SPRING_SCENES.PH3_EXTRAPOINT },
  ],
  'cassandra-trelawney': [
    { ...NOT_SHOWN, chapter: 109, value: PHOENIX_AUTUMN_SCENES.PH2_SEER },
  ],
  'minerva-mcgonagall': [
    { ...NOT_SHOWN, chapter: 109, value: PHOENIX_AUTUMN_SCENES.PH2_COUGH },
    { ...NOT_SHOWN, chapter: 113, value: PHOENIX_AUTUMN_SCENES.PH2_NOHOMEWORK },
    {
      ...NOT_SHOWN,
      chapter: 120,
      film: 5,
      value: PHOENIX_SPRING_SCENES.PH3_TEARSINHALL,
    },
    { ...NOT_SHOWN, chapter: 123, value: PHOENIX_SPRING_SCENES.PH3_LASTTHING },
    { ...NOT_SHOWN, chapter: 124, value: PHOENIX_SPRING_SCENES.PH3_CHANDELIER },
    { ...NOT_SHOWN, chapter: 125, value: PHOENIX_SPRING_SCENES.PH3_BYNIGHT },
    {
      ...NOT_SHOWN,
      chapter: 132,
      value: PHOENIX_ENDING_SCENES.PH3_WALKINGSTICK,
    },
  ],
  'quirrell': [
    { ...NOT_SHOWN, chapter: 109, value: PHOENIX_AUTUMN_SCENES.PH2_DRAWBACK },
  ],
  'terry-boot': [
    { ...NOT_SHOWN, chapter: 110, value: PHOENIX_AUTUMN_SCENES.PH2_SWORDTALE },
  ],
  'michael-corner': [
    { ...NOT_SHOWN, chapter: 110, value: PHOENIX_AUTUMN_SCENES.PH2_DARKONE },
    { ...NOT_SHOWN, chapter: 132, value: PHOENIX_ENDING_SCENES.PH3_BADLOSER },
  ],
  'zacharias-smith': [
    {
      ...NOT_SHOWN,
      chapter: 110,
      value: PHOENIX_AUTUMN_SCENES.PH2_WHERESPROOF,
    },
  ],
  'susan-bones': [
    { ...NOT_SHOWN, chapter: 110, value: PHOENIX_AUTUMN_SCENES.PH2_AUNTSNEWS },
    { ...NOT_SHOWN, chapter: 132, value: PHOENIX_ENDING_SCENES.PH3_THREESLUGS },
  ],
  'dennis-creevey': [
    { ...NOT_SHOWN, chapter: 110, value: PHOENIX_AUTUMN_SCENES.PH2_TOOYOUNG },
  ],
  'colin-creevey': [
    { ...NOT_SHOWN, chapter: 110, value: PHOENIX_AUTUMN_SCENES.PH2_TOOYOUNG },
  ],
  'severus-snape': [
    {
      ...NOT_SHOWN,
      chapter: 111,
      film: 5,
      value: PHOENIX_AUTUMN_SCENES.PH2_OBVIOUSLY,
    },
    {
      ...NOT_SHOWN,
      chapter: 118,
      film: 5,
      value: PHOENIX_WINTER_SCENES.PH2_CLOSEMIND,
    },
    {
      ...NOT_SHOWN,
      chapter: 122,
      film: 5,
      value: PHOENIX_SPRING_SCENES.PH3_WORSTDAY,
    },
    {
      ...NOT_SHOWN,
      chapter: 126,
      film: 5,
      value: PHOENIX_ENDING_SCENES.PH3_NOPOTION,
    },
  ],
  'hedwig': [
    { ...NOT_SHOWN, chapter: 111, value: PHOENIX_AUTUMN_SCENES.PH2_HURTWING },
  ],
  'dobby': [
    { ...NOT_SHOWN, chapter: 112, value: PHOENIX_AUTUMN_SCENES.PH2_ELFTIP },
    { ...NOT_SHOWN, chapter: 121, value: PHOENIX_SPRING_SCENES.PH3_DOBBYWARNS },
  ],
  'winky': [
    { ...NOT_SHOWN, chapter: 112, value: PHOENIX_AUTUMN_SCENES.PH2_ELFTIP },
  ],
  'barnabas-the-barmy': [
    {
      ...NOT_SHOWN,
      chapter: 112,
      value: PHOENIX_AUTUMN_SCENES.PH2_TROLLBALLET,
    },
  ],
  'marietta-edgecombe': [
    { ...NOT_SHOWN, chapter: 112, value: PHOENIX_AUTUMN_SCENES.PH2_SLEEVE },
    { ...NOT_SHOWN, chapter: 121, value: PHOENIX_SPRING_SCENES.PH3_SNEAK },
  ],
  'alicia-spinnet': [
    { ...NOT_SHOWN, chapter: 113, value: PHOENIX_AUTUMN_SCENES.PH2_EYEBROWS },
  ],
  'bletchley': [
    { ...NOT_SHOWN, chapter: 113, value: PHOENIX_AUTUMN_SCENES.PH2_EYEBROWS },
  ],
  'madam-pomfrey': [
    { ...NOT_SHOWN, chapter: 113, value: PHOENIX_AUTUMN_SCENES.PH2_EYEBROWS },
  ],
  'crabbe': [
    {
      ...NOT_SHOWN,
      chapter: 113,
      value: PHOENIX_AUTUMN_SCENES.PH2_LATEBLUDGER,
    },
    { ...NOT_SHOWN, chapter: 120, value: PHOENIX_SPRING_SCENES.PH3_FOURSONS },
    {
      ...NOT_SHOWN,
      chapter: 126,
      film: 5,
      value: PHOENIX_ENDING_SCENES.PH3_NOPOTION,
    },
    { ...NOT_SHOWN, chapter: 132, value: PHOENIX_ENDING_SCENES.PH3_THREESLUGS },
  ],
  'goyle': [
    {
      ...NOT_SHOWN,
      chapter: 113,
      value: PHOENIX_AUTUMN_SCENES.PH2_LATEBLUDGER,
    },
    { ...NOT_SHOWN, chapter: 120, value: PHOENIX_SPRING_SCENES.PH3_FOURSONS },
    {
      ...NOT_SHOWN,
      chapter: 126,
      film: 5,
      value: PHOENIX_ENDING_SCENES.PH3_NOPOTION,
    },
    { ...NOT_SHOWN, chapter: 132, value: PHOENIX_ENDING_SCENES.PH3_THREESLUGS },
  ],
  'montague': [
    {
      ...NOT_SHOWN,
      chapter: 113,
      value: PHOENIX_AUTUMN_SCENES.PH2_LATEBLUDGER,
    },
    { ...NOT_SHOWN, chapter: 122, value: PHOENIX_SPRING_SCENES.PH3_CABINET },
  ],
  'ladislaw-zamojski': [
    { ...NOT_SHOWN, chapter: 113, value: PHOENIX_AUTUMN_SCENES.PH4_BOOTSAVE },
  ],
  'rubeus-hagrid': [
    {
      ...NOT_SHOWN,
      chapter: 114,
      film: 5,
      value: PHOENIX_WINTER_SCENES.PH2_GIANTSTRIP,
    },
    {
      ...NOT_SHOWN,
      chapter: 115,
      value: PHOENIX_WINTER_SCENES.PH2_SPEAKSLOWLY,
    },
    {
      ...NOT_SHOWN,
      chapter: 124,
      film: 5,
      value: PHOENIX_SPRING_SCENES.PH3_LITTLEBROTHER,
    },
    { ...NOT_SHOWN, chapter: 125, value: PHOENIX_SPRING_SCENES.PH3_BYNIGHT },
  ],
  'karkus': [
    { ...NOT_SHOWN, chapter: 114, value: PHOENIX_WINTER_SCENES.PH2_TWOGIFTS },
  ],
  'golgomath': [
    { ...NOT_SHOWN, chapter: 114, value: PHOENIX_WINTER_SCENES.PH2_NEWCHIEF },
  ],
  'macnair': [
    { ...NOT_SHOWN, chapter: 114, value: PHOENIX_WINTER_SCENES.PH2_NEWCHIEF },
    { ...NOT_SHOWN, chapter: 129, value: PHOENIX_ENDING_SCENES.PH3_WANDINEYE },
  ],
  'madame-maxime': [
    { ...NOT_SHOWN, chapter: 114, value: PHOENIX_WINTER_SCENES.PH2_FASTSPELL },
  ],
  'andrew-kirke': [
    { ...NOT_SHOWN, chapter: 115, value: PHOENIX_WINTER_SCENES.PH2_NEWTEAM },
    { ...NOT_SHOWN, chapter: 120, value: PHOENIX_SPRING_SCENES.PH3_SNEEZE },
  ],
  'jack-sloper': [
    { ...NOT_SHOWN, chapter: 115, value: PHOENIX_WINTER_SCENES.PH2_NEWTEAM },
  ],
  'thestrals': [
    {
      ...NOT_SHOWN,
      chapter: 115,
      film: 5,
      value: PHOENIX_WINTER_SCENES.PH2_SEENDEATH,
    },
    {
      ...NOT_SHOWN,
      chapter: 127,
      film: 5,
      value: PHOENIX_ENDING_SCENES.PH3_SIXFLY,
    },
  ],
  'tenebrus': [
    { ...NOT_SHOWN, chapter: 115, value: PHOENIX_WINTER_SCENES.PH2_FIRSTBORN },
  ],
  'everard': [
    {
      ...NOT_SHOWN,
      chapter: 116,
      film: 5,
      value: PHOENIX_WINTER_SCENES.PH2_RAISEALARM,
    },
  ],
  'phineas-nigellus': [
    {
      ...NOT_SHOWN,
      chapter: 116,
      film: 5,
      value: PHOENIX_WINTER_SCENES.PH2_MESSENGER,
    },
    { ...NOT_SHOWN, chapter: 117, value: PHOENIX_WINTER_SCENES.PH2_STAYTHERE },
    { ...NOT_SHOWN, chapter: 131, value: PHOENIX_ENDING_SCENES.PH3_LASTBLACK },
  ],
  'dilys-derwent': [
    { ...NOT_SHOWN, chapter: 116, value: PHOENIX_WINTER_SCENES.PH2_TWOPLACES },
  ],
  'professor-dippet': [
    { ...NOT_SHOWN, chapter: 116, value: PHOENIX_WINTER_SCENES.PH2_SHAMEONYOU },
  ],
  'willy-widdershins': [
    { ...NOT_SHOWN, chapter: 116, value: PHOENIX_WINTER_SCENES.PH2_TOILETS },
    { ...NOT_SHOWN, chapter: 121, value: PHOENIX_SPRING_SCENES.PH3_BANDAGES },
  ],
  'elfrida-cragg': [
    { ...NOT_SHOWN, chapter: 116, value: PHOENIX_WINTER_SCENES.PH4_GOODVIEW },
  ],
  'urquhart-rackharrow': [
    {
      ...NOT_SHOWN,
      chapter: 116,
      value: PHOENIX_WINTER_SCENES.PH4_OLDINVENTOR,
    },
  ],
  'dai-llewellyn': [
    { ...NOT_SHOWN, chapter: 116, value: PHOENIX_WINTER_SCENES.PH4_DANGEROUS },
  ],
  'augustus-pye': [
    {
      ...NOT_SHOWN,
      chapter: 117,
      value: PHOENIX_WINTER_SCENES.PH2_MUGGLESTITCHES,
    },
  ],
  'gilderoy-lockhart': [
    { ...NOT_SHOWN, chapter: 117, value: PHOENIX_WINTER_SCENES.PH2_JOINEDUP },
  ],
  'gladys-gudgeon': [
    { ...NOT_SHOWN, chapter: 117, value: PHOENIX_WINTER_SCENES.PH2_JOINEDUP },
  ],
  'agnes': [
    { ...NOT_SHOWN, chapter: 117, value: PHOENIX_WINTER_SCENES.PH2_BARKING },
  ],
  'janus-thickey': [
    { ...NOT_SHOWN, chapter: 117, value: PHOENIX_WINTER_SCENES.PH4_LONGSTAY },
  ],
  'hippocrates-smethwyck': [
    { ...NOT_SHOWN, chapter: 118, value: PHOENIX_WINTER_SCENES.PH2_ANTIDOTE },
  ],
  'stan-shunpike': [
    { ...NOT_SHOWN, chapter: 118, value: PHOENIX_WINTER_SCENES.PH2_BUSRIDE },
  ],
  'madam-marsh': [
    { ...NOT_SHOWN, chapter: 118, value: PHOENIX_WINTER_SCENES.PH2_BUSRIDE },
  ],
  'mrs-lestrange': [
    {
      ...NOT_SHOWN,
      chapter: 119,
      film: 5,
      value: PHOENIX_SPRING_SCENES.PH3_ESCAPE,
    },
    {
      ...NOT_SHOWN,
      chapter: 129,
      film: 5,
      value: PHOENIX_ENDING_SCENES.PH3_GLASSBALL,
    },
    {
      ...NOT_SHOWN,
      chapter: 130,
      film: 5,
      value: PHOENIX_ENDING_SCENES.PH3_CHASE,
    },
  ],
  'bode': [
    { ...NOT_SHOWN, chapter: 119, value: PHOENIX_SPRING_SCENES.PH3_POTPLANT },
  ],
  'miriam-strout': [
    { ...NOT_SHOWN, chapter: 119, value: PHOENIX_SPRING_SCENES.PH3_POTPLANT },
  ],
  'madam-puddifoot': [
    { ...NOT_SHOWN, chapter: 119, value: PHOENIX_SPRING_SCENES.PH3_TEASHOP },
  ],
  'roger-davies': [
    { ...NOT_SHOWN, chapter: 119, value: PHOENIX_SPRING_SCENES.PH3_TEASHOP },
    { ...NOT_SHOWN, chapter: 124, value: PHOENIX_SPRING_SCENES.PH3_OURKING },
  ],
  'rita-skeeter': [
    { ...NOT_SHOWN, chapter: 119, value: PHOENIX_SPRING_SCENES.PH3_UNPAID },
  ],
  'flitwick': [
    { ...NOT_SHOWN, chapter: 120, value: PHOENIX_SPRING_SCENES.PH3_BANNED },
    { ...NOT_SHOWN, chapter: 122, value: PHOENIX_SPRING_SCENES.PH3_WHIZZBANGS },
    { ...NOT_SHOWN, chapter: 132, value: PHOENIX_ENDING_SCENES.PH3_SWAMPPATCH },
  ],
  'theodore-nott': [
    { ...NOT_SHOWN, chapter: 120, value: PHOENIX_SPRING_SCENES.PH3_FOURSONS },
  ],
  'augustus-rookwood': [
    { ...NOT_SHOWN, chapter: 120, value: PHOENIX_SPRING_SCENES.PH3_BADADVICE },
    { ...NOT_SHOWN, chapter: 130, value: PHOENIX_ENDING_SCENES.PH3_TIEDUP },
  ],
  'avery': [
    { ...NOT_SHOWN, chapter: 120, value: PHOENIX_SPRING_SCENES.PH3_BADADVICE },
  ],
  'summerby': [
    { ...NOT_SHOWN, chapter: 120, value: PHOENIX_SPRING_SCENES.PH3_SNEEZE },
  ],
  'firenze': [
    { ...NOT_SHOWN, chapter: 121, value: PHOENIX_SPRING_SCENES.PH3_FORESTROOM },
  ],
  'parvati-patil': [
    { ...NOT_SHOWN, chapter: 121, value: PHOENIX_SPRING_SCENES.PH3_FORESTROOM },
  ],
  'madam-edgecombe': [
    { ...NOT_SHOWN, chapter: 121, value: PHOENIX_SPRING_SCENES.PH3_SNEAK },
  ],
  'fortescue-headmaster': [
    { ...NOT_SHOWN, chapter: 121, value: PHOENIX_SPRING_SCENES.PH3_BANDAGES },
  ],
  'dawlish': [
    {
      ...NOT_SHOWN,
      chapter: 121,
      film: 5,
      value: PHOENIX_SPRING_SCENES.PH3_WONTCOME,
    },
    { ...NOT_SHOWN, chapter: 125, value: PHOENIX_SPRING_SCENES.PH3_BYNIGHT },
    { ...NOT_SHOWN, chapter: 130, value: PHOENIX_ENDING_SCENES.PH3_REDROBES },
  ],
  'fawkes': [
    {
      ...NOT_SHOWN,
      chapter: 121,
      film: 5,
      value: PHOENIX_SPRING_SCENES.PH3_WONTCOME,
    },
    { ...NOT_SHOWN, chapter: 130, value: PHOENIX_ENDING_SCENES.PH3_SWALLOWED },
  ],
  'james-potter': [
    {
      ...NOT_SHOWN,
      chapter: 122,
      film: 5,
      value: PHOENIX_SPRING_SCENES.PH3_WORSTDAY,
    },
  ],
  'lily-potter': [
    { ...NOT_SHOWN, chapter: 122, value: PHOENIX_SPRING_SCENES.PH3_LEAVEHIM },
  ],
  'stebbins-snapes-year': [
    { ...NOT_SHOWN, chapter: 122, value: PHOENIX_SPRING_SCENES.PH3_PENSDOWN },
  ],
  'grawp': [
    {
      ...NOT_SHOWN,
      chapter: 124,
      film: 5,
      value: PHOENIX_SPRING_SCENES.PH3_LITTLEBROTHER,
    },
  ],
  'eddie-carmichael': [
    {
      ...NOT_SHOWN,
      chapter: 125,
      value: PHOENIX_SPRING_SCENES.PH3_BRAINELIXIR,
    },
  ],
  'harold-dingle': [
    {
      ...NOT_SHOWN,
      chapter: 125,
      value: PHOENIX_SPRING_SCENES.PH3_BRAINELIXIR,
    },
  ],
  'daphne-greengrass': [
    { ...NOT_SHOWN, chapter: 125, value: PHOENIX_SPRING_SCENES.PH3_FLAMINGOS },
  ],
  'professor-tofty': [
    { ...NOT_SHOWN, chapter: 125, value: PHOENIX_SPRING_SCENES.PH3_EXTRAPOINT },
  ],
  'pierre-bonaccord': [
    {
      ...NOT_SHOWN,
      chapter: 125,
      value: PHOENIX_SPRING_SCENES.PH3_TROLLRIGHTS,
    },
  ],
  'fang': [
    { ...NOT_SHOWN, chapter: 125, value: PHOENIX_SPRING_SCENES.PH3_BYNIGHT },
  ],
  'bradley': [
    { ...NOT_SHOWN, chapter: 125, value: PHOENIX_SPRING_SCENES.PH3_RAVENSHOTS },
  ],
  'chambers': [
    { ...NOT_SHOWN, chapter: 125, value: PHOENIX_SPRING_SCENES.PH3_RAVENSHOTS },
  ],
  'lord-voldemort': [
    {
      ...NOT_SHOWN,
      chapter: 125,
      film: 5,
      value: PHOENIX_SPRING_SCENES.PH3_VISION,
    },
    {
      ...NOT_SHOWN,
      chapter: 130,
      film: 5,
      value: PHOENIX_ENDING_SCENES.PH3_DUEL,
    },
  ],
  'millicent-bulstrode': [
    { ...NOT_SHOWN, chapter: 126, value: PHOENIX_ENDING_SCENES.PH3_HELDFAST },
  ],
  'warrington': [
    { ...NOT_SHOWN, chapter: 126, value: PHOENIX_ENDING_SCENES.PH3_HELDFAST },
  ],
  'magorian': [
    {
      ...NOT_SHOWN,
      chapter: 127,
      film: 5,
      value: PHOENIX_ENDING_SCENES.PH3_TREES,
    },
  ],
  'lucius-malfoy': [
    {
      ...NOT_SHOWN,
      chapter: 129,
      film: 5,
      value: PHOENIX_ENDING_SCENES.PH3_GLASSBALL,
    },
    { ...NOT_SHOWN, chapter: 130, value: PHOENIX_ENDING_SCENES.PH3_TIEDUP },
  ],
  'antonin-dolohov': [
    { ...NOT_SHOWN, chapter: 129, value: PHOENIX_ENDING_SCENES.PH3_SILENCED },
    { ...NOT_SHOWN, chapter: 130, value: PHOENIX_ENDING_SCENES.PH3_TIEDUP },
  ],
  'jugson': [
    { ...NOT_SHOWN, chapter: 129, value: PHOENIX_ENDING_SCENES.PH3_SILENCED },
  ],
  'mr-nott': [
    { ...NOT_SHOWN, chapter: 129, value: PHOENIX_ENDING_SCENES.PH3_LEFTBEHIND },
  ],
  'mr-crabbe': [
    { ...NOT_SHOWN, chapter: 129, value: PHOENIX_ENDING_SCENES.PH3_BABYHEAD },
  ],
  'williamson': [
    { ...NOT_SHOWN, chapter: 130, value: PHOENIX_ENDING_SCENES.PH3_REDROBES },
  ],
  'mulciber': [
    { ...NOT_SHOWN, chapter: 130, value: PHOENIX_ENDING_SCENES.PH3_TIEDUP },
  ],
  'narcissa-malfoy': [
    { ...NOT_SHOWN, chapter: 131, value: PHOENIX_ENDING_SCENES.PH3_ELFLIED },
  ],
  'buckbeak': [
    { ...NOT_SHOWN, chapter: 131, value: PHOENIX_ENDING_SCENES.PH3_ELFLIED },
  ],
} satisfies Record<string, Timeline<Story>>
