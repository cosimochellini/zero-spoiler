import type { Relationship, Timeline } from '~/data/types'

/**
 * The relationships of the characters season 4 files (#1745), one cast group
 * per child, King's Landing first (#1763). Chapters are the site's absolute
 * ones: A Storm of Swords' chapter N (prologue 0) is 144 + N. An entry
 * without `source` reads in both media; a fact one medium alone tells sits
 * in an entry of its own. A returning character's stage-4 snapshots stay in
 * the relationships file of the module that first filed it
 * (`season-1.relationships.ts`, `season-2.relationships.ts`,
 * `season-3.relationships.ts`). The pages read are in
 * docs/content-provenance/game-of-thrones-relationships.json.
 */
const kingsLanding = {
  // Taena Merryweather (books only)
  taeCersei: {
    character: 'cersei-lannister',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen, who calls her as a witness at Tyrion’s trial.',
      it: 'La regina, che la chiama a testimoniare al processo di Tyrion.',
    },
  },
  taeTyrion: {
    character: 'tyrion-lannister',
    type: { en: 'Accused', it: 'Accusato' },
    summary: {
      en: 'The dwarf on trial for the king’s death. She swears she saw him drop something into the king’s cup.',
      it: 'Il nano processato per la morte del re. Giura di averlo visto versare qualcosa nella coppa del re.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * The Eyrie (#1765): Oswell Kettleblack, the books' alone. Sansa V (chapter
 * 205) has him row Sansa and Dontos out to Petyr's ship; Sansa VI (212), his
 * gate, has Petyr show him to Sansa as the Kettleblacks' father (A Wiki of
 * Ice and Fire, Chapters 61 and 68 and Oswell Kettleblack).
 */
const eyrie = {
  oswPetyr: {
    character: 'petyr-baelish',
    type: { en: 'Lord he serves', it: 'Signore che serve' },
    summary: {
      en: 'The lord he rows for. On Petyr’s advice he sent his three sons to King’s Landing.',
      it: 'Il signore per cui rema. Su consiglio di Petyr ha mandato i suoi tre figli ad Approdo del Re.',
    },
  },
  oswSansa: {
    character: 'sansa-stark',
    type: { en: 'Passenger', it: 'Passeggera' },
    summary: {
      en: 'The girl he rows out to Petyr’s ship the night the king dies, then ashore in the Fingers. Petyr has her look at him until she knows him.',
      it: 'La ragazza che porta in barca alla nave di Petyr la notte in cui muore il re, e poi a riva alle Dita. Petyr le fa osservare Oswell finché lei non lo riconosce.',
    },
  },
  oswDontos: {
    character: 'dontos-hollard',
    type: { en: 'Passenger', it: 'Passeggero' },
    summary: {
      en: 'The fool he rows out to the ship with Sansa. There, instead of paying him, Petyr has him killed with crossbows.',
      it: 'Il buffone che porta in barca alla nave insieme a Sansa. Lì, invece di pagarlo, Petyr lo fa uccidere a colpi di balestra.',
    },
  },
  oswOsmund: {
    character: 'osmund-kettleblack',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'One of the three sons he sent to King’s Landing, a knight in the queen’s service.',
      it: 'Uno dei tre figli che ha mandato ad Approdo del Re, un cavaliere al servizio della regina.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Essos and Meereen (#1770): Oznak zo Pahl, the books' alone. Daenerys V
 * (chapter 201), his gate, has him ride out of Meereen to challenge
 * Daenerys and die there at Strong Belwas's hands (A Wiki of Ice and Fire,
 * Chapter 57 and Oznak zo Pahl). He opens dead, so his cards tell it in
 * the past.
 */
const essos = {
  ozDaenerys: {
    character: 'daenerys-targaryen',
    type: { en: 'Besieger', it: 'Assediante' },
    summary: {
      en: 'The queen who was besieging Meereen. He rode out to challenge her to send a champion, and insulted her and her army for an hour.',
      it: 'La regina che assediava Meereen. Lui è uscito a cavallo a sfidarla a mandargli contro un campione, e per un’ora ha insultato lei e il suo esercito.',
    },
  },
  ozBelwas: {
    character: 'strong-belwas',
    type: { en: 'Killer', it: 'Uccisore' },
    summary: {
      en: 'The eunuch champion Daenerys sent against him. Belwas let him land one cut, then killed him and cut off his head.',
      it: 'Il campione eunuco che Daenerys gli ha mandato contro. Belwas gli ha lasciato mettere a segno un colpo, poi lo ha ucciso e gli ha tagliato la testa.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * The Wall and beyond (#1768). Karl Tanner is the show's alone: he holds
 * Craster's Keep in "Oathkeeper" (34) and dies there in "First of His
 * Name" (35). Coldhands and Cotter Pyke are the books': Bran IV (200) and
 * Samwell V (222). The three-eyed crow opens in "The Children" (40) in both
 * media; his book gate is past the stage (A Dance with Dragons, #852), so
 * he has no book card here. Mag the Mighty, filed in `season-3.ts`, has
 * his cards in `season-3.relationships.ts`.
 */
const wall = {
  // Karl Tanner, the show
  // Older stale cards (#2716): Jeor dies in "And Now His Watch Is Ended" (24).
  kaJeor34: {
    character: 'jeor-mormont',
    type: { en: 'Late Lord Commander', it: 'Defunto Lord Comandante' },
    summary: {
      en: 'Jeor Mormont, then Lord Commander, killed in the mutiny at Craster’s Keep. Karl drinks wine from Jeor’s skull.',
      it: 'Jeor Mormont, allora Lord Comandante, ucciso nell’ammutinamento alla Fortezza di Craster. Karl beve vino dal teschio di Jeor.',
    },
  },
  kaRast34: {
    character: 'rast',
    type: { en: 'Fellow mutineer', it: 'Altro ammutinato' },
    summary: {
      en: 'A mutineer under him, whom Karl orders to leave Craster’s last son in the woods and to feed the caged direwolf.',
      it: 'Un ammutinato ai suoi ordini, a cui Karl ordina di lasciare nel bosco l’ultimo figlio di Craster e di dare da mangiare al meta-lupo in gabbia.',
    },
  },
  kaBran34: {
    character: 'bran-stark',
    type: { en: 'Prisoner', it: 'Prigioniero' },
    summary: {
      en: 'A crippled boy his men take prisoner near the keep. To save his companions, Bran tells Karl he is Jon Snow’s brother.',
      it: 'Un ragazzo storpio che i suoi uomini catturano vicino alla fortezza. Per salvare i compagni, Bran rivela a Karl di essere il fratello di Jon Snow.',
    },
  },
  kaJojen34: {
    character: 'jojen-reed',
    type: { en: 'Prisoner', it: 'Prigioniero' },
    summary: {
      en: 'The boy taken with Bran, whom Karl threatens to kill. Jojen falls into a fit.',
      it: 'Il ragazzo catturato con Bran, che Karl minaccia di uccidere. Jojen ha una crisi.',
    },
  },
  kaMeera34: {
    character: 'meera-reed',
    type: { en: 'Prisoner', it: 'Prigioniera' },
    summary: {
      en: 'The girl taken with Bran. Karl threatens her, then lets her tend her brother.',
      it: 'La ragazza catturata con Bran. Karl la minaccia, poi la lascia occuparsi del fratello.',
    },
  },
  kaJon35: {
    character: 'jon-snow',
    type: { en: 'Killer', it: 'Assassino' },
    summary: {
      en: 'The bastard who leads men of the Watch against the mutineers. Karl has the better of Jon until one of Craster’s wives stabs Karl from behind, and Jon kills him with Longclaw.',
      it: 'Il bastardo che guida i Guardiani della notte contro gli ammutinati. Karl ha la meglio su Jon finché una delle mogli di Craster pugnala Karl alle spalle, e Jon lo uccide con Lungo Artiglio.',
    },
  },
  kaJojen35: {
    character: 'jojen-reed',
    type: { en: 'Prisoner', it: 'Prigioniero' },
    summary: {
      en: 'The boy who tells Karl he will be dead before the night is out.',
      it: 'Il ragazzo che predice a Karl la morte prima della fine della notte.',
    },
  },
  kaMeera35: {
    character: 'meera-reed',
    type: { en: 'Prisoner', it: 'Prigioniera' },
    summary: {
      en: 'The girl he tries to rape before the attack.',
      it: 'La ragazza che tenta di violentare prima dell’attacco.',
    },
  },
  kaRast35: {
    character: 'rast',
    type: { en: 'Fellow mutineer', it: 'Altro ammutinato' },
    summary: {
      en: 'The mutineer who warns him of the attack. Rast flees, and Jon’s direwolf kills him.',
      it: 'L’ammutinato che lo avverte dell’attacco. Rast fugge, e il meta-lupo di Jon lo uccide.',
    },
  },
  // Coldhands, the books
  chSam200: {
    character: 'samwell-tarly',
    type: { en: 'Brother he saves', it: 'Confratello che salva' },
    summary: {
      en: 'The brother he saves from the dead with his ravens and brings on his elk to the Black Gate. Sam calls him Coldhands for his icy hands.',
      it: 'Il confratello che salva dai morti con i suoi corvi e porta sul suo alce fino alla Porta Nera. Sam lo chiama Manifredde per le mani gelide.',
    },
  },
  chGilly200: {
    character: 'gilly',
    type: { en: 'Woman he saves', it: 'Donna che salva' },
    summary: {
      en: 'The woman he saves with Sam and brings to the Black Gate with her son.',
      it: 'La donna che salva insieme a Sam e porta alla Porta Nera con il figlio.',
    },
  },
  chBran200: {
    character: 'bran-stark',
    type: { en: 'Boy he seeks', it: 'Ragazzo che cerca' },
    summary: {
      en: 'The boy he is looking for, as Jojen tells Sam at the Nightfort.',
      it: 'Il ragazzo che sta cercando, come Jojen dice a Sam al Forte della Notte.',
    },
  },
  // Cotter Pyke, the books
  cpSam222: {
    character: 'samwell-tarly',
    type: { en: 'Steward who wins him over', it: 'Attendente che lo convince' },
    summary: {
      en: 'The steward who comes to see him during the choosing. Playing Cotter against his rival, Sam talks him into backing Jon.',
      it: 'L’attendente che va da lui durante la scelta. Mettendo Cotter contro il suo rivale, Sam lo convince a sostenere Jon.',
    },
  },
  cpJon222: {
    character: 'jon-snow',
    type: { en: 'Candidate he backs', it: 'Candidato che sostiene' },
    summary: {
      en: 'The young brother Sam puts forward. Rather than see his rival win, Cotter agrees to back Jon.',
      it: 'Il giovane confratello proposto da Sam. Piuttosto che veder vincere il rivale, Cotter accetta di sostenere Jon.',
    },
  },
  cpJanos222: {
    character: 'janos-slynt',
    type: { en: 'Rival candidate', it: 'Candidato rivale' },
    summary: {
      en: 'A candidate who has been gaining votes. Cotter agrees that Janos would be a bad choice.',
      it: 'Un candidato che sta guadagnando voti. Cotter concorda che Janos sarebbe una pessima scelta.',
    },
  },
  cpStannis222: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king at Castle Black, angry that the Watch is taking so long to choose its Lord Commander.',
      it: 'Il re a Castello Nero, irritato perché i Guardiani della notte impiegano tanto a scegliere il Lord Comandante.',
    },
  },
  cpJon223: {
    character: 'jon-snow',
    type: { en: 'Candidate he backs', it: 'Candidato che sostiene' },
    summary: {
      en: 'The young brother he backs at the choosing. Jon is chosen Lord Commander.',
      it: 'Il giovane confratello che sostiene alla scelta. Jon viene scelto come Lord Comandante.',
    },
  },
  cpJanos223: {
    character: 'janos-slynt',
    type: { en: 'Rival candidate', it: 'Candidato rivale' },
    summary: {
      en: 'The rival candidate Cotter agreed would be a bad choice. Jon, whom Cotter backed, is chosen over Janos.',
      it: 'Il candidato rivale che Cotter giudicava una pessima scelta. Jon, sostenuto da Cotter, viene scelto al posto di Janos.',
    },
  },
  cpStannis223: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king at Castle Black, who was angry at how long the Watch took to choose. The Watch has now chosen Jon.',
      it: 'Il re a Castello Nero, irritato per quanto i Guardiani della notte hanno impiegato a scegliere. Ora la scelta è caduta su Jon.',
    },
  },
  // The three-eyed crow, the show
  tcBran40: {
    character: 'bran-stark',
    type: { en: 'Boy he has watched', it: 'Ragazzo che ha osservato' },
    summary: {
      en: 'The boy he has watched all his life. He tells Bran that the boy will never walk again, but will fly.',
      it: 'Il ragazzo che ha osservato per tutta la vita. Dice a Bran che non camminerà mai più, ma che volerà.',
    },
  },
  tcJojen40: {
    character: 'jojen-reed',
    type: { en: 'Bran’s late companion', it: 'Defunto compagno di Bran' },
    summary: {
      en: 'Bran’s companion, who died at the heart tree. The old man says Jojen knew the road to the cave would end in Jojen’s death, and came anyway.',
      it: 'Il compagno di Bran, morto presso l’albero del cuore. Il vecchio dice che Jojen sapeva che sarebbe morto lungo la strada verso la grotta, e che è venuto lo stesso.',
    },
  },
  tcMeera40: {
    character: 'meera-reed',
    type: { en: 'Bran’s companion', it: 'Compagna di Bran' },
    summary: {
      en: 'Jojen’s sister, who reaches the cave with Bran and grieves for her brother.',
      it: 'La sorella di Jojen, che raggiunge la grotta con Bran e piange il fratello.',
    },
  },
  tcHodor40: {
    character: 'hodor',
    type: { en: 'Bran’s carrier', it: 'Chi porta Bran' },
    summary: {
      en: 'The man who carries Bran into the cave.',
      it: 'L’uomo che porta Bran nella grotta.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Winterfell (#1862), stage 5: Oswell, the books' alone, in Sansa I of A
 * Feast for Crows (236; A Wiki of Ice and Fire, Chapter 10). A book entry is
 * ordered at episode 49, as `season-5.relationships.ts` explains.
 */
const winterfell5 = {
  oswPetyr236: {
    character: 'petyr-baelish',
    type: { en: 'Lord he serves', it: 'Signore che serve' },
    summary: {
      en: 'The lord he serves. Oswell knows who Alayne really is, and watches Lothor Brune for Petyr.',
      it: 'Il signore che serve. Oswell sa chi è davvero Alayne, e sorveglia Lothor Brune per conto di Petyr.',
    },
  },
  oswLothor236: {
    character: 'lothor-brune',
    type: { en: 'Man he watches', it: 'Uomo che sorveglia' },
    summary: {
      en: 'Petyr’s knight. Oswell watches Lothor for Petyr, and Lothor watches Oswell.',
      it: 'Il cavaliere di Petyr. Oswell sorveglia Lothor per conto di Petyr, e Lothor sorveglia Oswell.',
    },
  },
  oswSansa236: {
    character: 'sansa-stark',
    type: { en: 'Passenger', it: 'Passeggera' },
    summary: {
      en: 'The girl he rowed away from King’s Landing, now passed off as Petyr’s daughter Alayne. Oswell knows who she is.',
      it: 'La ragazza che ha portato in barca via da Approdo del Re, che ora passa per Alayne, la figlia di Petyr. Oswell sa chi è.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * King's Landing (#1858), stage 5: Taena, the books' alone, through A Feast
 * for Crows' Cersei II (233) to Cersei X (269) (A Wiki of Ice and Fire,
 * Chapters 7, 12, 17, 39 and 43).
 */
const kingsLanding5 = {
  taeCersei233: {
    character: 'cersei-lannister',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen regent. At Tywin’s funeral Taena is the one mourner who pleases her.',
      it: 'La regina reggente. Ai funerali di Tywin Taena è l’unica, tra chi porge le condoglianze, a farle piacere.',
    },
  },
  taeTyrion233: {
    character: 'tyrion-lannister',
    type: { en: 'Fugitive', it: 'Fuggiasco' },
    summary: {
      en: 'The dwarf who fled after Tywin’s death. She promises that her friends in the Free Cities will watch for him.',
      it: 'Il nano fuggito dopo la morte di Tywin. Taena promette che i propri amici nelle Città Libere lo cercheranno.',
    },
  },
  taeCersei238: {
    character: 'cersei-lannister',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen regent, whom Taena warns that a maid spies for Margaery’s cousins. In return Taena hopes the queen will advance the Merryweathers.',
      it: 'La regina reggente, che Taena avverte di una cameriera che fa la spia per le cugine di Margaery. In cambio Taena spera che la regina favorisca i Merryweather.',
    },
  },
  taeMargaery238: {
    character: 'margaery-tyrell',
    type: { en: 'Young queen', it: 'Giovane regina' },
    summary: {
      en: 'Tommen’s new queen, whose cousins have a spy among the queen regent’s maids.',
      it: 'La nuova regina di Tommen, le cui cugine hanno una spia tra le cameriere della regina reggente.',
    },
  },
  taeCersei243: {
    character: 'cersei-lannister',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen regent, who keeps Taena close. Cersei has Taena hint to Margaery of a secret admirer.',
      it: 'La regina reggente, che tiene Taena vicina. Cersei incarica Taena di accennare a Margaery a un ammiratore segreto.',
    },
  },
  taeOsney243: {
    character: 'osney-kettleblack',
    type: { en: 'Knight at court', it: 'Cavaliere a corte' },
    summary: {
      en: 'The youngest Kettleblack. Taena tells the queen that the maid Dorcas fancies him.',
      it: 'Il più giovane dei Kettleblack. Taena racconta alla regina che la cameriera Dorcas ha un debole per lui.',
    },
  },
  taeOrton243: {
    character: 'orton-merryweather',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'Her husband, whom the queen makes master of laws.',
      it: 'Il marito, che la regina nomina maestro delle leggi.',
    },
  },
  taeMargaery243: {
    character: 'margaery-tyrell',
    type: { en: 'Young queen', it: 'Giovane regina' },
    summary: {
      en: 'Tommen’s young queen, to whom Taena is to hint of a secret admirer.',
      it: 'La giovane regina di Tommen, a cui Taena deve accennare a un ammiratore segreto.',
    },
  },
  taeCersei265: {
    character: 'cersei-lannister',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen regent, who means to catch Margaery in treason. At Taena’s urging, Cersei spares Margaery’s cousin Alla to use as a witness.',
      it: 'La regina reggente, che vuole cogliere Margaery in tradimento. Su consiglio di Taena, Cersei risparmia Alla, cugina di Margaery, per usarla come testimone.',
    },
  },
  taeBlueBard265: {
    character: 'blue-bard',
    type: { en: 'Singer', it: 'Cantore' },
    summary: {
      en: 'Margaery’s favourite singer, whom Taena and her husband bring to the queen’s dinner. That night the Blue Bard is taken to the black cells.',
      it: 'Il cantore preferito di Margaery, che Taena e il marito portano a cena dalla regina. Quella notte il Bardo Blu finisce nelle celle nere.',
    },
  },
  taeOrton265: {
    character: 'orton-merryweather',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'Her husband, whom the queen makes Hand at dinner.',
      it: 'Il marito, che la regina nomina Primo Cavaliere durante una cena.',
    },
  },
  taeMargaery265: {
    character: 'margaery-tyrell',
    type: { en: 'Young queen', it: 'Giovane regina' },
    summary: {
      en: 'Tommen’s young queen, whom Cersei means to have caught in treason.',
      it: 'La giovane regina di Tommen, che Cersei vuole cogliere in tradimento.',
    },
  },
  taeCersei269: {
    character: 'cersei-lannister',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen regent, with whom Taena rides to the Great Sept. Once the Faith holds Cersei, Taena flees the court.',
      it: 'La regina reggente, con cui Taena va in lettiga al Grande Tempio. Quando la Fede imprigiona Cersei, Taena fugge dalla corte.',
    },
  },
  taeOrton269: {
    character: 'orton-merryweather',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'Her husband, with whom she flees the court.',
      it: 'Il marito, con cui fugge dalla corte.',
    },
  },
  taeMargaery269: {
    character: 'margaery-tyrell',
    type: { en: 'Young queen', it: 'Giovane regina' },
    summary: {
      en: 'Tommen’s young queen, held by the Faith. Taena goes to speak with Margaery’s cousins.',
      it: 'La giovane regina di Tommen, prigioniera della Fede. Taena va a parlare con le cugine di Margaery.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Stage 6, King's Landing (#1963): Taena's books snapshot at Cersei I (326),
 * ordered at 48 as `season-6.relationships.ts` explains (A Wiki of Ice and
 * Fire, Dance chapter 54).
 */
const kingsLanding6 = {
  taeCersei326: {
    character: 'cersei-lannister',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen mother, whom Taena left when the Faith took her. No longer regent, Cersei confesses some of her sins to the High Septon and awaits trial for the rest.',
      it: 'La regina madre, che Taena ha lasciato quando la Fede l’ha arrestata. Non più reggente, Cersei confessa all’Alto Septon alcuni peccati e attende il processo per gli altri.',
    },
  },
  taeMargaery326: {
    character: 'margaery-tyrell',
    type: { en: 'Young queen', it: 'Giovane regina' },
    summary: {
      en: 'Tommen’s young queen, awaiting her trial. The High Septon admits that the case against her is weak.',
      it: 'La giovane regina di Tommen, in attesa del processo. L’Alto Septon ammette che le accuse contro di lei sono deboli.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Stage 6 (#1964), the Wall: the books' Cotter Pyke, sailing for Hardhome
 * in Jon X (321) and stranded there in Jon XII (330). Ordering numbers as
 * in `wall6` of season-1.relationships.ts.
 */
const wall6 = {
  cpJon321: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The Lord Commander, at whose orders Cotter sails the Eastwatch fleet to bring the free folk away from Hardhome.',
      it: 'Il Lord Comandante, per ordine del quale Cotter salpa con la flotta di Forte Orientale per portare via il popolo libero da Aspra Dimora.',
    },
  },
  cpJanos321: {
    character: 'janos-slynt',
    type: { en: 'Rival candidate', it: 'Candidato rivale' },
    summary: {
      en: 'The rival candidate at the choosing, since beheaded by Jon for refusing an order.',
      it: 'Il candidato rivale alla scelta, poi decapitato da Jon per aver rifiutato un ordine.',
    },
  },
  cpJon330: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The Lord Commander, to whom Cotter writes from Hardhome for help. He is stranded, the Braavosi captains will take only women and children, and there are dead things in the woods and the water.',
      it: 'Il Lord Comandante, a cui Cotter scrive da Aspra Dimora per chiedere aiuto. È bloccato, i capitani braavosiani accettano a bordo solo donne e bambini, e nei boschi e nell’acqua ci sono i morti.',
    },
  },
  cpStannis321: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king, gone south from the Wall to fight the Boltons for the North.',
      it: 'Il re, partito dalla Barriera verso sud per strappare il Nord ai Bolton.',
    },
  },
  cpSam321: {
    character: 'samwell-tarly',
    type: {
      en: 'Steward who won him over',
      it: 'Attendente che lo ha convinto',
    },
    summary: {
      en: 'The steward who talked him into backing Jon at the choosing. Jon has since sent Sam south to the Citadel.',
      it: 'L’attendente che lo ha convinto a sostenere Jon alla scelta. Da allora Jon lo ha mandato a sud, alla Cittadella.',
    },
  },
  cpJon272: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The young brother he backed at the choosing, now Lord Commander.',
      it: 'Il giovane confratello che ha sostenuto alla scelta, ora Lord Comandante.',
    },
  },
  cpSam272: {
    character: 'samwell-tarly',
    type: {
      en: 'Steward who won him over',
      it: 'Attendente che lo ha convinto',
    },
    summary: {
      en: 'The steward who talked him into backing Jon at the choosing.',
      it: 'L’attendente che lo ha convinto a sostenere Jon alla scelta.',
    },
  },
  cpJanos272: {
    character: 'janos-slynt',
    type: { en: 'Rival candidate', it: 'Candidato rivale' },
    summary: {
      en: 'The rival candidate at the choosing, who lost to Jon.',
      it: 'Il candidato rivale alla scelta, sconfitto da Jon.',
    },
  },
  cpStannis272: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king at Castle Black, who was angry at how long the Watch took to choose.',
      it: 'Il re a Castello Nero, irritato per quanto i Guardiani della notte hanno impiegato a scegliere.',
    },
  },
  cpStannis289: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king at Castle Black, who plans to march south to fight the Boltons for the North.',
      it: 'Il re a Castello Nero, che si prepara a marciare verso sud per strappare il Nord ai Bolton.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Stage 6, beyond the Wall (#1966): the stage-6 snapshots of the
 * three-eyed crow and Coldhands, ordered as `season-1.relationships.ts`'s
 * `beyond6` block explains. The crow's show page keeps the cards he dies
 * with in "The Door" (55); his book page opens at his book gate, Bran III
 * (306). Coldhands is the books' alone: Bran I (276) and Bran II (285).
 * Facts from the Game of Thrones Wiki's "Home", "Oathbreaker" and "The
 * Door" and its Bran Stark and Night King pages, and A Wiki of Ice and
 * Fire's Dance chapters 4, 13 and 34 and its Coldhands and Three-eyed crow
 * pages.
 */
const beyond6 = {
  // The crow, the show.
  tcBran52: {
    character: 'bran-stark',
    type: { en: 'Pupil', it: 'Allievo' },
    summary: {
      en: 'The boy he is training. Through the weirwood he takes Bran into the past at Winterfell, then pulls Bran out, warning that it is dangerous to stay too long.',
      it: 'Il ragazzo che sta istruendo. Attraverso l’albero-diga porta Bran nel passato di Grande Inverno, poi lo riporta indietro, avvertendolo che restarci troppo a lungo è pericoloso.',
    },
  },
  tcHodor52: {
    character: 'hodor',
    type: { en: 'Bran’s carrier', it: 'Chi porta Bran' },
    summary: {
      en: 'The man who carries Bran. In the vision of Winterfell Bran sees Hodor young, a stableboy who could talk.',
      it: 'L’uomo che porta Bran. Nella visione di Grande Inverno Bran vede Hodor da giovane, uno stalliere che sapeva parlare.',
    },
  },
  tcBran53: {
    character: 'bran-stark',
    type: { en: 'Pupil', it: 'Allievo' },
    summary: {
      en: 'The boy he is training. At the tower in the vision he pulls Bran out before Bran can follow Ned inside, and warns that the past cannot be changed. He has waited a thousand years for Bran, who must learn everything before leaving the cave.',
      it: 'Il ragazzo che sta istruendo. Alla torre della visione riporta indietro Bran prima che possa seguire Ned all’interno, e lo avverte che il passato non si può cambiare. Ha aspettato Bran per mille anni, e prima di lasciare la grotta Bran deve imparare tutto.',
    },
  },
  tcMeera53: {
    character: 'meera-reed',
    type: { en: 'Bran’s companion', it: 'Compagna di Bran' },
    summary: {
      en: 'Jojen’s sister. In the vision of the tower the Three-Eyed Raven shows Bran Meera’s father, fighting at Ned’s side.',
      it: 'La sorella di Jojen. Nella visione della torre il Corvo con tre occhi mostra a Bran il padre di Meera, che combatte al fianco di Ned.',
    },
  },
  tcBran55: {
    character: 'bran-stark',
    type: { en: 'Pupil', it: 'Allievo' },
    summary: {
      en: 'The boy he is training. The Night King’s mark on Bran lets the dead into the cave, and the old man says Bran must become the Three-Eyed Raven before the party flees. In a last vision he tells Bran to listen to Meera.',
      it: 'Il ragazzo che sta istruendo. Il segno del Re della Notte su Bran lascia entrare i morti nella grotta, e il vecchio dice che prima della fuga Bran deve diventare il Corvo con tre occhi. In un’ultima visione gli dice di ascoltare Meera.',
    },
  },
  tcNightKing55: {
    character: 'night-king',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'The leader of the White Walkers. The Night King marks Bran in a vision, leads the dead into the cave and kills the old man in the roots.',
      it: 'Il capo degli Estranei. Il Re della Notte marchia Bran in una visione, guida i morti nella grotta e uccide il vecchio tra le radici.',
    },
  },
  tcNightKing70: {
    character: 'night-king',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'He led the White Walkers. The Night King marks Bran in a vision, leads the dead into the cave and kills the old man in the roots.',
      it: 'Guidava gli Estranei. Il Re della Notte marchia Bran in una visione, guida i morti nella grotta e uccide il vecchio tra le radici.',
    },
  },
  tcMeera55: {
    character: 'meera-reed',
    type: { en: 'Bran’s companion', it: 'Compagna di Bran' },
    summary: {
      en: 'Jojen’s sister, who fights the dead in the cave and gets Bran away.',
      it: 'La sorella di Jojen, che combatte i morti nella grotta e porta via Bran.',
    },
  },
  tcHodor55: {
    character: 'hodor',
    type: { en: 'Bran’s carrier', it: 'Chi porta Bran' },
    summary: {
      en: 'The man who carries Bran. Hodor holds a door shut against the dead while Meera gets Bran away.',
      it: 'L’uomo che porta Bran. Hodor tiene chiusa una porta contro i morti mentre Meera porta via Bran.',
    },
  },
  // The crow, the books.
  tcBran306: {
    character: 'bran-stark',
    type: { en: 'Pupil', it: 'Allievo' },
    summary: {
      en: 'His pupil. The old man, once a lord named Brynden, teaches Bran to slip into ravens and to look into the past through the weirwoods.',
      it: 'Il suo allievo. Il vecchio, che un tempo era un lord di nome Brynden, insegna a Bran a entrare nei corvi e a guardare il passato attraverso gli alberi-diga.',
    },
  },
  tcJojen306: {
    character: 'jojen-reed',
    type: { en: 'Bran’s companion', it: 'Compagno di Bran' },
    summary: {
      en: 'The Reed boy who brought Bran to the cave, sad and solemn there.',
      it: 'Il ragazzo dei Reed che ha portato Bran alla grotta, e che lì si fa triste e cupo.',
    },
  },
  tcMeera306: {
    character: 'meera-reed',
    type: { en: 'Bran’s companion', it: 'Compagna di Bran' },
    summary: {
      en: 'Jojen’s sister, who came to the cave with Bran.',
      it: 'La sorella di Jojen, venuta alla grotta con Bran.',
    },
  },
  tcColdhands306: {
    character: 'coldhands',
    type: { en: 'Bran’s former guide', it: 'Ex guida di Bran' },
    summary: {
      en: 'The dead rider in black who brought Bran to the cave and could not enter it.',
      it: 'Il cavaliere in nero, morto, che ha portato Bran alla grotta senza potervi entrare.',
    },
  },
  // Coldhands, the books.
  chBran276: {
    character: 'bran-stark',
    type: { en: 'Boy he guides', it: 'Ragazzo che guida' },
    summary: {
      en: 'The boy he guides north to the last greenseer. Coldhands rides an elk among his ravens, kills five men in black who were trailing the party, and will not show his face.',
      it: 'Il ragazzo che guida a nord dall’ultimo veggente verde. Manifredde cavalca un alce tra i suoi corvi, uccide cinque uomini in nero che seguivano il gruppo, e non mostra mai il viso.',
    },
  },
  chMeera276: {
    character: 'meera-reed',
    type: { en: 'Girl he guides', it: 'Ragazza che guida' },
    summary: {
      en: 'The Reed girl, who sees that he never eats, sleeps or breathes mist, and asks to see his face. Coldhands refuses.',
      it: 'La ragazza dei Reed, che nota come Manifredde non mangi, non dorma e non abbia fiato che fumi, e chiede di vederne il viso. Lui rifiuta.',
    },
  },
  chJojen276: {
    character: 'jojen-reed',
    type: { en: 'Boy he guides', it: 'Ragazzo che guida' },
    summary: {
      en: 'The Reed boy, growing weak, who knows the men Coldhands killed were brothers of the Night’s Watch.',
      it: 'Il ragazzo dei Reed, sempre più debole, che sa che gli uomini uccisi da Manifredde erano confratelli dei Guardiani della notte.',
    },
  },
  chHodor276: {
    character: 'hodor',
    type: { en: 'Bran’s carrier', it: 'Chi porta Bran' },
    summary: {
      en: 'The giant who carries Bran.',
      it: 'Il gigante che porta Bran.',
    },
  },
  chBran285: {
    character: 'bran-stark',
    type: { en: 'Boy he guided', it: 'Ragazzo che ha guidato' },
    summary: {
      en: 'The boy he guided. Coldhands brought Bran to the cave in the hill and fought the dead outside it, but the cave’s wards kept Coldhands out.',
      it: 'Il ragazzo che ha guidato. Manifredde ha portato Bran alla grotta nella collina e ha combattuto i morti davanti all’ingresso, ma le protezioni della grotta hanno tenuto fuori Manifredde.',
    },
  },
  chMeera285: {
    character: 'meera-reed',
    type: { en: 'Girl he guided', it: 'Ragazza che ha guidato' },
    summary: {
      en: 'The Reed girl, who helped her brother up to the cave as the dead attacked.',
      it: 'La ragazza dei Reed, che ha aiutato il fratello a salire fino alla grotta mentre i morti attaccavano.',
    },
  },
  chJojen285: {
    character: 'jojen-reed',
    type: { en: 'Boy he guided', it: 'Ragazzo che ha guidato' },
    summary: {
      en: 'The Reed boy, by then the weakest of them, whom Meera helped up to the cave.',
      it: 'Il ragazzo dei Reed, ormai il più debole del gruppo, che Meera ha aiutato a salire fino alla grotta.',
    },
  },
  chHodor285: {
    character: 'hodor',
    type: { en: 'Bran’s carrier', it: 'Chi porta Bran' },
    summary: {
      en: 'The giant who carried Bran up the hill, where a dead man pulled Hodor down in the snow.',
      it: 'Il gigante che ha portato Bran su per la collina, dove un morto ha trascinato Hodor a terra nella neve.',
    },
  },
} satisfies Record<string, Relationship>

export const season4Relationships = {
  // King's Landing (#1763). Books only: Tyrion IX (chapter 210), the trial.
  // The show has no Taena; episode 36, its trial, only orders the entry.
  'taena-merryweather': [
    {
      episode: 36,
      chapter: 210,
      source: 'chapter',
      value: [kingsLanding.taeCersei, kingsLanding.taeTyrion],
    },
    // Stage 5 (#1858). Books only: Cersei II (233), III (238), IV (243),
    // IX (265) and X (269). Their episodes only order the entries.
    {
      episode: 41,
      chapter: 233,
      source: 'chapter',
      value: [kingsLanding5.taeCersei233, kingsLanding5.taeTyrion233],
    },
    {
      episode: 43,
      chapter: 238,
      source: 'chapter',
      value: [
        kingsLanding5.taeCersei238,
        kingsLanding5.taeMargaery238,
        kingsLanding5.taeTyrion233,
      ],
    },
    {
      episode: 42,
      chapter: 243,
      source: 'chapter',
      value: [
        kingsLanding5.taeCersei243,
        kingsLanding5.taeOsney243,
        kingsLanding5.taeOrton243,
        kingsLanding5.taeMargaery243,
      ],
    },
    {
      episode: 46,
      chapter: 265,
      source: 'chapter',
      value: [
        kingsLanding5.taeCersei265,
        kingsLanding5.taeBlueBard265,
        kingsLanding5.taeOrton265,
        kingsLanding5.taeMargaery265,
      ],
    },
    {
      episode: 47,
      chapter: 269,
      source: 'chapter',
      value: [
        kingsLanding5.taeCersei269,
        kingsLanding5.taeOrton269,
        kingsLanding5.taeMargaery269,
      ],
    },
    // Stage 6 (#1963), books only: Cersei I (326).
    {
      episode: 48,
      chapter: 326,
      source: 'chapter',
      value: [
        kingsLanding6.taeCersei326,
        kingsLanding6.taeMargaery326,
        kingsLanding5.taeOrton269,
      ],
    },
  ],
  // The Eyrie (#1765). Books only: Sansa VI (chapter 212), his gate. The
  // show has no Oswell; episode 35 only orders the entry.
  'oswell-kettleblack': [
    {
      episode: 35,
      chapter: 212,
      source: 'chapter',
      value: [eyrie.oswPetyr, eyrie.oswSansa, eyrie.oswDontos, eyrie.oswOsmund],
    },
    // Stage 5 (#1862): Sansa I (236).
    {
      episode: 49,
      chapter: 236,
      source: 'chapter',
      value: [
        winterfell5.oswPetyr236,
        winterfell5.oswLothor236,
        winterfell5.oswSansa236,
        eyrie.oswDontos,
        eyrie.oswOsmund,
      ],
    },
  ],
  // Essos and Meereen (#1770). Books only: Daenerys V (chapter 201), his
  // gate, where he dies. The show names no champion; episode 33 only
  // orders the entry.
  'oznak-zo-pahl': [
    {
      episode: 33,
      chapter: 201,
      source: 'chapter',
      value: [essos.ozDaenerys, essos.ozBelwas],
    },
  ],
  // The Wall and beyond (#1768). Show only: "Oathkeeper" (34), his gate,
  // and his death in "First of His Name" (35). Chapter 276, which these
  // episodes adapt, only orders them.
  'karl-tanner': [
    {
      episode: 34,
      chapter: 276,
      source: 'episode',
      value: [
        wall.kaJeor34,
        wall.kaRast34,
        wall.kaBran34,
        wall.kaJojen34,
        wall.kaMeera34,
      ],
    },
    {
      episode: 35,
      chapter: 276,
      source: 'episode',
      value: [
        wall.kaJon35,
        wall.kaJojen35,
        wall.kaMeera35,
        wall.kaRast35,
        wall.kaJeor34,
      ],
    },
  ],
  // Books only: Bran IV (chapter 200), his gate. Episode 30 only orders it.
  'coldhands': [
    {
      episode: 30,
      chapter: 200,
      source: 'chapter',
      value: [wall.chSam200, wall.chGilly200, wall.chBran200],
    },
    // Stage 6 (#1966): Bran I (276) and Bran II (285), ordered by "Oathkeeper"
    // (34) and "Blood of My Blood" (56).
    {
      episode: 34,
      chapter: 276,
      source: 'chapter',
      value: [
        beyond6.chBran276,
        beyond6.chMeera276,
        beyond6.chJojen276,
        beyond6.chHodor276,
      ],
    },
    {
      episode: 56,
      chapter: 285,
      source: 'chapter',
      value: [
        beyond6.chBran285,
        beyond6.chMeera285,
        beyond6.chJojen285,
        beyond6.chHodor285,
      ],
    },
  ],
  // Books only: Samwell V (chapter 222), his gate, and Jon XII (223), the
  // choosing. Episode 40 only orders them.
  'cotter-pyke': [
    {
      episode: 40,
      chapter: 222,
      source: 'chapter',
      value: [wall.cpSam222, wall.cpJon222, wall.cpJanos222, wall.cpStannis222],
    },
    {
      episode: 40,
      chapter: 223,
      source: 'chapter',
      value: [wall.cpJon223, wall.cpSam222, wall.cpJanos223, wall.cpStannis223],
    },
    // Stage 6, the Wall (#1964): the stage opens (272) with the earlier cards
    // made true for the whole stretch before the next snapshot.
    {
      episode: 51,
      chapter: 272,
      source: 'chapter',
      value: [
        wall6.cpJon272,
        wall6.cpSam272,
        wall6.cpJanos272,
        wall6.cpStannis272,
      ],
    },
    // Jon IV (289): Stannis plans his march south from the Wall.
    {
      episode: 53,
      chapter: 289,
      source: 'chapter',
      value: [
        wall6.cpJon272,
        wall6.cpSam321,
        wall6.cpJanos321,
        wall6.cpStannis289,
      ],
    },
    // Jon V (293): Stannis has gone south from the Wall.
    {
      episode: 53,
      chapter: 293,
      source: 'chapter',
      value: [
        wall6.cpJon272,
        wall6.cpSam321,
        wall6.cpJanos321,
        wall6.cpStannis321,
      ],
    },
    // Stage 6, the Wall (#1964): the books' Jon X (321) and Jon XII (330).
    // See `wall6`.
    {
      episode: 57,
      chapter: 321,
      source: 'chapter',
      value: [
        wall6.cpJon321,
        wall6.cpJanos321,
        wall6.cpSam321,
        wall6.cpStannis321,
      ],
    },
    {
      episode: 58,
      chapter: 330,
      source: 'chapter',
      value: [
        wall6.cpJon330,
        wall6.cpJanos321,
        wall6.cpSam321,
        wall6.cpStannis321,
      ],
    },
  ],
  // The show: "The Children" (40), his gate. His book gate, Bran III of A
  // Dance with Dragons (chapter 306), is past the stage and only orders the
  // entry (#852).
  'three-eyed-crow': [
    {
      episode: 40,
      chapter: 306,
      source: 'episode',
      value: [wall.tcBran40, wall.tcJojen40, wall.tcMeera40, wall.tcHodor40],
    },
    // Stage 6 (#1966). The show: "Home" (52), "Oathbreaker" (53) and "The
    // Door" (55), where he dies; his page keeps those cards. The books: Bran III
    // (306), his book gate; "Home" (52) orders it.
    {
      episode: 52,
      chapter: 306,
      source: 'episode',
      value: [
        beyond6.tcBran52,
        beyond6.tcHodor52,
        wall.tcMeera40,
        wall.tcJojen40,
      ],
    },
    {
      episode: 53,
      chapter: 344,
      source: 'episode',
      value: [
        beyond6.tcBran53,
        beyond6.tcMeera53,
        beyond6.tcHodor52,
        wall.tcJojen40,
      ],
    },
    {
      episode: 55,
      chapter: 344,
      source: 'episode',
      value: [
        beyond6.tcBran55,
        beyond6.tcNightKing55,
        beyond6.tcMeera55,
        beyond6.tcHodor55,
      ],
    },
    // Season 8 (#2692), "The Long Night" (70): the Night King is destroyed.
    {
      episode: 70,
      chapter: 344,
      source: 'episode',
      value: [
        beyond6.tcBran55,
        beyond6.tcNightKing70,
        beyond6.tcMeera55,
        beyond6.tcHodor55,
      ],
    },
    {
      episode: 52,
      chapter: 306,
      source: 'chapter',
      value: [
        beyond6.tcBran306,
        beyond6.tcJojen306,
        beyond6.tcMeera306,
        beyond6.tcColdhands306,
      ],
    },
  ],
} satisfies Record<string, Timeline<Relationship[]>>
