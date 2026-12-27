import type { Story, Timeline } from '~/data/types'

/** Chimera Ant phase 2; gates checked against each medium’s wiki synopsis. */
export const chimeraAntPhase2Chronicles = {
  'morel-mackernasey': [
    {
      episode: 86,
      chapter: 199,
      value: {
        title: { it: 'L’arrivo con Netero', en: 'Arriving with Netero' },
        body: {
          it: 'Morau arriva al confine di NGL insieme a [[netero|Netero]] e a un altro Hunter. [[killua|Killua]] riferisce la forza della guardia reale incontrata con [[kite|Kaito]]. Morau lo rimprovera per essersi lasciato dominare dalla paura e spiega che l’aura non basta a decidere l’esito di uno scontro Nen. La squadra prosegue verso le formichimere.',
          en: 'Morel arrives at NGL’s border with [[netero|Netero]] and another Hunter. [[killua|Killua]] reports the strength of the Royal Guard encountered with [[kite|Kite]]. Morel rebukes him for letting fear decide his actions and explains that aura alone cannot determine a Nen battle’s outcome. The team proceeds toward the Chimera Ants.',
        },
      },
    },
    {
      episode: 88,
      chapter: 205,
      value: {
        event: 'one-opponent-at-a-time',
        title: { it: 'Separare le divisioni', en: 'Separating the squads' },
        body: {
          it: 'Morau avvolge le formichimere nel fumo e rende confusi i contatti fra le divisioni. [[knov|Nobu]] usa i portali per trasferire i soldati da [[netero|Netero]], che li elimina. I due Hunter controllano l’operazione da lontano. Netero chiede altri avversari, mentre nel nido gli insetti contano le divisioni che non fanno ritorno.',
          en: 'Morel surrounds the Chimera Ants with smoke and disrupts contact between their squads. [[knov|Knov]] uses portals to transfer soldiers to [[netero|Netero]], who kills them. The two Hunters monitor the operation from a distance. Netero asks for more opponents while the ants inside the nest count the squads that fail to return.',
        },
      },
    },
    {
      episode: 92,
      chapter: 215,
      value: {
        title: {
          it: 'La protezione offerta a Coluto',
          en: 'Offering Colt protection',
        },
        body: {
          it: 'Morau accompagna [[colt|Coluto]] e i medici al nido per tentare di salvare la regina. Quando lei muore, Coluto trova un minuscolo neonato e promette di proteggerlo. Morau gli chiede di promettere che non mangerà esseri umani. In cambio offre a Coluto la propria protezione.',
          en: 'Morel accompanies [[colt|Colt]] and the doctors to the nest in an attempt to save the Queen. After she dies, Colt finds a tiny newborn and vows to protect it. Morel asks him to promise that he will not eat humans. In return, he offers Colt his protection.',
        },
      },
    },
  ],
  'knov': [
    {
      episode: 86,
      chapter: 200,
      value: {
        title: { it: 'Il maestro di Pahm', en: 'Palm’s teacher' },
        body: {
          it: 'Nobu arriva in NGL con [[netero|Netero]] e [[morel-mackernasey|Morau]] per affrontare le formichimere. La sua allieva [[palm-siberia|Pahm]] vuole raggiungerlo, ma deve prima rispettare una condizione. [[gon-freecss|Gon]] e [[killua|Killua]] dovranno battere gli altri due candidati alla missione. La squadra entrata nel paese intanto prepara l’intervento contro la colonia.',
          en: 'Knov arrives in NGL with [[netero|Netero]] and [[morel-mackernasey|Morel]] to face the Chimera Ants. His student [[palm-siberia|Palm]] wants to join him but must first meet a condition. [[gon-freecss|Gon]] and [[killua|Killua]] have to defeat the other two candidates for the mission. Meanwhile, the team inside the country prepares its operation against the colony.',
        },
      },
    },
    {
      episode: 88,
      chapter: 205,
      value: {
        event: 'one-opponent-at-a-time',
        title: {
          it: 'I portali nella nebbia di fumo',
          en: 'Portals in the smoke',
        },
        body: {
          it: 'Nobu usa i portali per separare le formichimere immerse nel fumo di [[morel-mackernasey|Morau]]. I nemici vengono trasferiti da [[netero|Netero]], che li uccide lontano dai compagni. La squadra riduce così le divisioni senza affrontarle tutte insieme. Quando il presidente chiede altri avversari, Nobu osserva che è molto più forte di quanto abbia lasciato intendere.',
          en: 'Knov uses his portals to separate Chimera Ants trapped in [[morel-mackernasey|Morel]]’s smoke. The enemies are transferred to [[netero|Netero]], who kills them away from their companions. The team reduces the squads without confronting them all at once. When the chairman requests more opponents, Knov notes that he is much stronger than he suggested.',
        },
      },
    },
    {
      episode: 94,
      chapter: 220,
      value: {
        event: 'the-date-and-the-crystal-ball',
        title: {
          it: 'Il potere usato senza permesso',
          en: 'Power used without permission',
        },
        body: {
          it: 'Nobu incontra [[palm-siberia|Pahm]] mentre si prepara a inseguire [[gon-freecss|Gon]] e [[killua|Killua]]. Lei li ha trovati usando il proprio sangue e la sfera di cristallo. Nobu le ricorda che non doveva usare l’abilità senza un ordine. Vuole osservare ancora i ragazzi prima di decidere se possano affrontare le condizioni in cui si trova Kaito.',
          en: 'Knov encounters [[palm-siberia|Palm]] as she prepares to pursue [[gon-freecss|Gon]] and [[killua|Killua]]. She found them by using her blood and crystal ball. Knov reminds her that she was not to use the ability without an order. He wants to observe the boys further before deciding whether they can face Kite’s condition.',
        },
      },
    },
  ],
  'palm-siberia': [
    {
      episode: 86,
      chapter: 200,
      value: {
        event: 'the-condition-for-entering-ngl',
        title: {
          it: 'La condizione per entrare in NGL',
          en: 'The condition for entering NGL',
        },
        body: {
          it: 'Pahm si presenta a [[gon-freecss|Gon]] e [[killua|Killua]] come allieva di [[knov|Nobu]]. Vuole raggiungere il maestro in NGL, ma il permesso dipende dai due ragazzi. Entro un mese devono battere [[knuckle-bine|Nackul]] e [[shoot-mcmahon|Schult]], gli allievi di [[morel-mackernasey|Morau]]. Soltanto una delle due squadre potrà prendere parte alla missione.',
          en: 'Palm introduces herself to [[gon-freecss|Gon]] and [[killua|Killua]] as [[knov|Knov]]’s student. She wants to join her teacher in NGL, but permission depends on the boys. Within a month, they must defeat [[knuckle-bine|Knuckle]] and [[shoot-mcmahon|Shoot]], [[morel-mackernasey|Morel]]’s students. Only one of the two teams will be allowed to take part in the mission.',
        },
      },
    },
    {
      episode: 88,
      chapter: 205,
      value: {
        title: {
          it: 'La promessa prima della scadenza',
          en: 'The promise before the deadline',
        },
        body: {
          it: 'Pahm osserva l’allenamento di [[gon-freecss|Gon]] e [[killua|Killua]] e teme che non riescano a battere gli avversari in tempo. Durante un pasto preparato da lei, Gon le promette che vinceranno e la porteranno in NGL. I due stringono i mignoli per confermare la promessa. Pahm comincia a provare interesse per il ragazzo.',
          en: 'Palm watches [[gon-freecss|Gon]] and [[killua|Killua]] train and fears that they will not defeat their opponents before the deadline. During a meal she prepares, Gon promises that they will win and take her to NGL. They link their little fingers to seal the promise. Palm begins to develop an interest in him.',
        },
      },
    },
    {
      episode: 94,
      chapter: 220,
      value: {
        event: 'the-date-and-the-crystal-ball',
        title: {
          it: 'L’appuntamento e la sfera',
          en: 'The date and the crystal ball',
        },
        body: {
          it: 'Pahm esce con [[gon-freecss|Gon]], che le mostra le lucciole attirate dalla linfa di un ramo. Si arrabbia quando il ragazzo spiega di volersi concentrare sull’allenamento. Dopo averlo punito e inseguito con [[killua|Killua]], usa il sangue per vederli nella sfera di cristallo. [[knov|Nobu]] la ferma e la rimprovera per aver usato il potere senza permesso.',
          en: 'Palm goes out with [[gon-freecss|Gon]], who shows her fireflies attracted by a branch’s sap. She becomes angry when he explains that he wants to focus on training. After punishing him and chasing him with [[killua|Killua]], she uses her blood to see them in a crystal ball. [[knov|Knov]] stops her and rebukes her for using her power without permission.',
        },
      },
    },
  ],
  'knuckle-bine': [
    {
      episode: 86,
      chapter: 200,
      value: {
        event: 'the-condition-for-entering-ngl',
        title: { it: 'Uno dei due avversari', en: 'One of the two opponents' },
        body: {
          it: 'Nackul è un allievo di [[morel-mackernasey|Morau]] e uno dei candidati alla missione in NGL. [[palm-siberia|Pahm]] spiega a [[gon-freecss|Gon]] e [[killua|Killua]] che dovranno battere lui e [[shoot-mcmahon|Schult]]. I due gruppi si contendono i gettoni ricevuti. La scadenza è un mese: chi vince potrà raggiungere la squadra già nel paese.',
          en: 'Knuckle is [[morel-mackernasey|Morel]]’s student and a candidate for the NGL mission. [[palm-siberia|Palm]] explains to [[gon-freecss|Gon]] and [[killua|Killua]] that they must defeat him and [[shoot-mcmahon|Shoot]]. The two groups compete for the tokens they received. Their deadline is one month, after which the winners can join the team already inside the country.',
        },
      },
    },
    {
      episode: 87,
      chapter: 203,
      value: {
        event: 'winning-without-stealing',
        title: { it: 'Il pugno e il gettone', en: 'The punch and the token' },
        body: {
          it: 'Nackul sfida [[gon-freecss|Gon]] a colpirlo per dimostrare la differenza fra loro. Il pugno carico di aura lo manda invece a terra privo di sensi. Quando si risveglia, scopre che Gon non gli ha preso il gettone: vuole vincere onestamente. Nackul accetta altre sfide durante i giorni rimasti per la selezione.',
          en: 'Knuckle challenges [[gon-freecss|Gon]] to hit him to demonstrate the gap between them. Instead, the aura-charged punch knocks him unconscious. When he wakes, he learns that Gon did not take his token because he wants an honest victory. Knuckle agrees to more challenges during the days remaining before selection.',
        },
      },
    },
    {
      episode: 89,
      chapter: 209,
      value: {
        event: 'the-feint-and-exhausted-aura',
        title: { it: 'I limiti del Jajanken', en: 'The limits of Jajanken' },
        body: {
          it: 'Nackul spiega a [[gon-freecss|Gon]] che il Jajanken richiede tempo per caricarsi e lascia il corpo meno protetto. Gon usa queste debolezze per creare finte, poi combina Carta con Sasso. Il piano sorprende Nackul, ma il ragazzo esaurisce l’aura prima dell’ultimo colpo. Nackul promette che nella sfida successiva combatterà davvero al massimo.',
          en: 'Knuckle explains to [[gon-freecss|Gon]] that Jajanken takes time to charge and leaves his body less protected. Gon turns those weaknesses into feints, then combines Paper with Rock. The plan surprises Knuckle, but Gon runs out of aura before the final blow. Knuckle promises to fight at full strength in their next match.',
        },
      },
    },
    {
      episode: 91,
      chapter: 214,
      value: {
        event: 'thirty-days-without-nen',
        title: { it: 'La vittoria e la promessa', en: 'Victory and a promise' },
        body: {
          it: 'Nackul usa Hakoware contro [[gon-freecss|Gon]], prestandogli aura che accumula interessi. Quando il debito supera le riserve del ragazzo, la tecnica gli impedisce di usare il Nen per trenta giorni. Nackul e [[shoot-mcmahon|Schult]] vincono la selezione. Al confine di NGL, Nackul promette a Gon che riporteranno indietro [[kite|Kaito]].',
          en: 'Knuckle uses Hakoware against [[gon-freecss|Gon]], lending aura that accrues interest. When the debt exceeds the boy’s reserves, the technique prevents him from using Nen for thirty days. Knuckle and [[shoot-mcmahon|Shoot]] win the selection. At NGL’s border, Knuckle promises Gon that they will bring [[kite|Kite]] back.',
        },
      },
    },
    {
      episode: 95,
      chapter: 221,
      value: {
        event: 'speed-is-not-enough',
        title: {
          it: 'Il debito assegnato a Jeedo',
          en: 'Putting Cheetu in debt',
        },
        body: {
          it: 'Nackul combatte contro [[cheetu|Jeedo]] insieme a [[morel-mackernasey|Morau]]. La velocità dell’insetto impedisce ai due di colpirlo, finché i duplicati di fumo creano un’apertura. Nackul mette a segno il pugno e gli assegna il debito di aura. Quando Jeedo fugge, spiega che il potere rimane sul bersaglio e può indicarne la posizione.',
          en: 'Knuckle fights [[cheetu|Cheetu]] alongside [[morel-mackernasey|Morel]]. The insect’s speed prevents them from landing a blow until smoke duplicates create an opening. Knuckle lands his punch and attaches an aura debt. After Cheetu runs away, Knuckle explains that the power remains on its target and can indicate his location.',
        },
      },
    },
  ],
  'shoot-mcmahon': [
    {
      episode: 86,
      chapter: 200,
      value: {
        event: 'the-condition-for-entering-ngl',
        title: {
          it: 'La selezione per la missione',
          en: 'The mission selection',
        },
        body: {
          it: 'Schult e [[knuckle-bine|Nackul]] sono gli allievi di [[morel-mackernasey|Morau]] scelti come possibili rinforzi in NGL. [[gon-freecss|Gon]] e [[killua|Killua]] devono batterli per ottenere il posto nella missione. [[palm-siberia|Pahm]] spiega ai ragazzi che anche il proprio ingresso dipende dal risultato. I due gruppi hanno un mese per decidere chi raggiungerà gli Hunter.',
          en: 'Shoot and [[knuckle-bine|Knuckle]] are [[morel-mackernasey|Morel]]’s students, selected as possible reinforcements in NGL. [[gon-freecss|Gon]] and [[killua|Killua]] must defeat them to earn their places on the mission. [[palm-siberia|Palm]] explains that her own entry also depends on the result. The two groups have a month to decide who will join the Hunters.',
        },
      },
    },
    {
      episode: 88,
      chapter: 205,
      value: {
        title: { it: 'L’occasione mancata', en: 'The missed opportunity' },
        body: {
          it: 'Schult osserva [[gon-freecss|Gon]] e [[killua|Killua]] dopo uno scontro con [[knuckle-bine|Nackul]]. I due sono feriti e stanchi, e lui pensa di attaccarli mentre tornano all’alloggio. Ha un’occasione favorevole, ma la paura gli impedisce di muoversi. I ragazzi gli passano davanti senza essere aggrediti e Schult rimane nascosto, incapace di approfittarne.',
          en: 'Shoot watches [[gon-freecss|Gon]] and [[killua|Killua]] after a fight with [[knuckle-bine|Knuckle]]. The boys are injured and exhausted, and he considers attacking them on their way back to their lodgings. He has a favorable opportunity, but fear prevents him from moving. They pass without being attacked while Shoot remains hidden, unable to act.',
        },
      },
    },
    {
      episode: 91,
      chapter: 214,
      value: {
        event: 'defeat-and-protecting-gon',
        title: { it: 'La vittoria su Killua', en: 'Defeating Killua' },
        body: {
          it: 'Schult affronta [[killua|Killua]] usando tre mani fluttuanti e una gabbia. Gli attacchi e il timore di una tecnica sconosciuta mettono in difficoltà il ragazzo. Schult vince e si unisce a [[knuckle-bine|Nackul]] per entrare in NGL. I due lasciano [[gon-freecss|Gon]] e Killua al confine, pronti a raggiungere la squadra contro le formichimere.',
          en: 'Shoot fights [[killua|Killua]] with three floating hands and a cage. His attacks and the fear of an unknown technique trouble the boy. Shoot wins and joins [[knuckle-bine|Knuckle]] in entering NGL. They leave [[gon-freecss|Gon]] and Killua at the border, ready to join the operation against the Chimera Ants.',
        },
      },
    },
    {
      episode: 95,
      chapter: 222,
      value: {
        title: {
          it: 'La gabbia di Hotel Rafflesia',
          en: 'The Hotel Rafflesia cage',
        },
        body: {
          it: 'Schult mostra a [[gon-freecss|Gon]] e [[killua|Killua]] il corpo di [[kite|Kaito]], rinchiuso nella propria gabbia. Spiega che Hotel Rafflesia può imprigionare parti del corpo o una persona intera dopo averle inflitto abbastanza danni. Per catturare Kaito ha dovuto ferirlo gravemente. Lo libera e avverte i ragazzi che il corpo continua ad attaccare chi si avvicina.',
          en: 'Shoot shows [[gon-freecss|Gon]] and [[killua|Killua]] [[kite|Kite]]’s body, held inside his cage. He explains that Hotel Rafflesia can imprison body parts or an entire person after enough damage has been inflicted. Capturing Kite required severe injuries. He releases him and warns the boys that the body still attacks anyone who approaches.',
        },
      },
    },
  ],
  'shaiapouf': [
    {
      episode: 86,
      chapter: 202,
      value: {
        event: 'a-second-royal-guard',
        title: { it: 'Una seconda guardia reale', en: 'A second Royal Guard' },
        body: {
          it: 'Shawapf raggiunge [[neferpitou|Neferpito]] mentre la guardia osserva i conigli di fumo che si avvicinano al nido. Suggerisce di aspettare prima di attaccarli, perché potrebbero essere esche. Poi si presenta come un’altra guardia reale della regina. Annuncia che [[menthuthuyoupi|Montowtoyupih]] si risveglierà presto e risponde ai pensieri di Neferpito come se fossero parole.',
          en: 'Shaiapouf joins [[neferpitou|Neferpitou]] as they watch smoke rabbits approach the nest. He suggests waiting before attacking because the creatures could be decoys. He introduces himself as another of the Queen’s Royal Guards. He announces that [[menthuthuyoupi|Menthuthuyoupi]] will awaken soon and answers Neferpitou’s thoughts as though they had been spoken aloud.',
        },
      },
    },
    {
      episode: 91,
      chapter: 213,
      value: {
        title: { it: 'La partenza con il re', en: 'Leaving with the King' },
        body: {
          it: 'Shawapf si inginocchia davanti al re appena nato insieme alle altre guardie reali. Si dichiara pronto a obbedire ai suoi ordini e lo accompagna al pasto preparato in cima al nido. Per raggiungerlo apre le ali e vola. Poi le guardie lasciano la colonia con il sovrano, abbandonando la regina ferita.',
          en: 'Shaiapouf kneels before the newborn King with the other Royal Guards. He declares his readiness to obey and accompanies him to the meal prepared at the top of the nest. He spreads his wings to fly up after him. The guards then leave the colony with their ruler, abandoning the injured Queen.',
        },
      },
    },
    {
      episode: 93,
      chapter: 217,
      value: {
        title: { it: 'Il potere degli umani', en: 'Human authority' },
        body: {
          it: 'Shawapf segue [[meruem|Meruem]] nel palazzo del Golt Orientale. Il re non capisce perché gli umani chiamino sovrano un uomo privo di forza. Shawapf spiega che per gli umani re è un titolo e che può riceverlo anche chi è debole. Meruem rifiuta questa idea e uccide il dittatore davanti alle guardie reali.',
          en: 'Shaiapouf follows [[meruem|Meruem]] into East Gorteau’s palace. The King cannot understand why humans call a powerless man their ruler. Shaiapouf explains that humans use king as a title, which even someone weak can hold. Meruem rejects the idea and kills the dictator in front of the Royal Guards accompanying him.',
        },
      },
    },
  ],
  'menthuthuyoupi': [
    {
      episode: 86,
      chapter: 202,
      value: {
        event: 'a-second-royal-guard',
        title: {
          it: 'La guardia ancora nel bozzolo',
          en: 'The guard still in the cocoon',
        },
        body: {
          it: 'Montowtoyupih è la terza guardia reale della regina e non è ancora uscito dal bozzolo. [[shaiapouf|Shawapf]] ne annuncia il prossimo risveglio a [[neferpitou|Neferpito]], mentre i due valutano i conigli di fumo avvistati intorno al nido. Le guardie reali si preparano a difendere la colonia in attesa della nascita del re.',
          en: 'Menthuthuyoupi is the Queen’s third Royal Guard and has not yet emerged from his cocoon. [[shaiapouf|Shaiapouf]] announces his coming awakening to [[neferpitou|Neferpitou]] while the two assess the smoke rabbits sighted around the nest. The Royal Guards prepare to defend the colony as they wait for the King’s birth.',
        },
      },
    },
    {
      episode: 88,
      chapter: 206,
      value: {
        event: 'the-body-used-for-training',
        title: { it: 'L’uscita dal bozzolo', en: 'Emerging from the cocoon' },
        body: {
          it: 'Montowtoyupih si risveglia e raggiunge le altre guardie reali. [[neferpitou|Neferpito]] lo accoglie, mentre [[shaiapouf|Shawapf]] suona il violino. Nel nido si trova anche il corpo di [[kite|Kaito]], controllato dal potere di Neferpito. Con l’arrivo della terza guardia, tutte le guardie reali sono ora sveglie e aspettano la nascita del re.',
          en: 'Menthuthuyoupi awakens and joins the other Royal Guards. [[neferpitou|Neferpitou]] welcomes him while [[shaiapouf|Shaiapouf]] plays the violin. [[kite|Kite]]’s body is also inside the nest, controlled by Neferpitou’s power. With the third guard’s arrival, all the Royal Guards are now awake and waiting for the King to be born.',
        },
      },
    },
    {
      episode: 91,
      chapter: 213,
      value: {
        title: {
          it: 'Le ali per seguire il re',
          en: 'Wings to follow the King',
        },
        body: {
          it: 'Montowtoyupih si mette al servizio del re appena nato insieme alle altre guardie reali. Il sovrano raggiunge l’esterno del nido per salire al luogo del pasto. Montowtoyupih crea un paio di ali per seguirlo, ma perde l’equilibrio e urta la parete. Dopo il pasto lascia la colonia con il re e le altre guardie.',
          en: 'Menthuthuyoupi enters the newborn King’s service with the other Royal Guards. Their ruler goes outside the nest to reach the place prepared for his meal. Menthuthuyoupi creates a pair of wings to follow him but loses his balance and hits the wall. After the meal, he leaves the colony with the King and the other guards.',
        },
      },
    },
  ],
  'gyro': [
    {
      episode: 78,
      chapter: 203,
      value: {
        title: { it: 'Il re degli uomini armati', en: 'The gunmen’s king' },
        body: {
          it: 'In un villaggio, uomini armati chiamano Giairo il loro re. Da lui ricevono l’ordine di eliminare le formiche che attaccano gli abitanti, e sparano contro gli insetti. La resistenza umana colpisce alcuni soldati della colonia, ma le formichimere continuano a espandersi nel paese.',
          en: 'In a village, gunmen call Gyro their king. They receive orders from him to eliminate the ants attacking the inhabitants, and they fire on the insects. The human resistance kills some of the colony’s soldiers, but the Chimera Ants continue spreading through the country.',
        },
      },
      source: 'episode',
    },
    {
      episode: 78,
      chapter: 203,
      value: {
        title: {
          it: 'La volontà che sopravvive',
          en: 'The will that survives',
        },
        body: {
          it: 'Giairo, il capo di NGL, rinasce come formichimera. Il suo nuovo corpo non cancella la volontà e la determinazione che aveva da uomo. Rifiuta di obbedire agli ordini della regina e lascia la colonia. Coperto da un soprabito scuro, attraversa la stessa città in cui si trovano [[gon-freecss|Gon]] e [[killua|Killua]].',
          en: 'Gyro, NGL’s ruler, is reborn as a Chimera Ant. His new body does not erase the will and determination he possessed as a human. He refuses to obey the Queen’s orders and leaves the colony. Wearing a dark overcoat, he walks through the same town as [[gon-freecss|Gon]] and [[killua|Killua]].',
        },
      },
      source: 'chapter',
    },
    {
      episode: 80,
      chapter: 204,
      value: {
        title: { it: 'L’infanzia e la droga', en: 'Childhood and the drug' },
        body: {
          it: 'Giairo cresce lavorando e subendo le violenze del padre. Crede di essere stato accudito da lui durante una malattia, poi scopre che a curarlo era stato un vicino. Uccide il padre e lascia il campo in cui vive. In seguito fonda NGL e usa la produzione della droga D² per diffondere sofferenza nel mondo.',
          en: 'Gyro grows up working and enduring abuse from his father. He believes his father cared for him during an illness, then learns that a neighbor actually nursed him. He kills his father and leaves the camp where he lives. Later, he establishes NGL and uses the production of the drug D² to spread suffering throughout the world.',
        },
      },
    },
  ],
  'baital': [
    {
      episode: 88,
      chapter: 205,
      value: {
        title: { it: 'Senza contatti nel fumo', en: 'Cut off in the smoke' },
        body: {
          it: 'Baital cerca di comunicare con le altre divisioni mentre il fumo di [[morel-mackernasey|Morau]] avvolge le formichimere. Le risposte diventano confuse e alcuni soldati scompaiono. Gli Hunter separano i nemici e li mandano da [[netero|Netero]]. Nel nido gli altri comandanti si accorgono che la divisione di Baital non è tornata.',
          en: 'Baital tries to contact the other squads while [[morel-mackernasey|Morel]]’s smoke surrounds the Chimera Ants. The replies become confused, and soldiers disappear. The Hunters separate their enemies and send them to [[netero|Netero]]. Inside the nest, the other commanders notice that Baital’s squad has not returned from the operation.',
        },
      },
      source: 'chapter',
    },
  ],
  'dr-lee': [
    {
      episode: 92,
      chapter: 215,
      value: {
        title: {
          it: 'L’intervento sulla regina',
          en: 'Operating on the Queen',
        },
        body: {
          it: 'La dottoressa Lee arriva al nido con una squadra di chirurghi per salvare la regina delle formichimere. Prova a sostituire gli organi distrutti con organi artificiali. [[colt|Coluto]] offre il proprio sangue e i propri organi, ma le differenze fra le generazioni rendono impossibile il trapianto. La dottoressa gli chiede di ascoltare le ultime parole della regina.',
          en: 'Dr. Lee arrives at the nest with a surgical team to save the Chimera Ant Queen. She tries to replace the destroyed organs with artificial ones. [[colt|Colt]] offers his own blood and organs, but differences between generations make transplantation impossible. The doctor asks him to listen to the Queen’s final words.',
        },
      },
      source: 'chapter',
    },
  ],
  'meruem': [
    {
      episode: 92,
      chapter: 215,
      value: {
        title: {
          it: 'Il nome scelto dalla regina',
          en: 'The name chosen by the Queen',
        },
        body: {
          it: 'Il re nasce lacerando il corpo della regina e lascia il nido con le tre guardie reali. La madre, ferita mortalmente, pensa ancora alla sua salute. Prima di morire rivela il nome scelto per lui: Meruem. Chiede alle formiche rimaste al suo fianco di comunicarglielo, senza che il figlio sia presente ad ascoltarla.',
          en: 'The King is born by tearing through the Queen’s body and leaves the nest with his three Royal Guards. His mortally wounded mother remains concerned about his health. Before dying, she reveals the name she chose for him: Meruem. She asks the ants still beside her to tell him, while her son is absent.',
        },
      },
    },
    {
      episode: 93,
      chapter: 217,
      value: {
        event: 'the-dictators-corpse',
        title: { it: 'La conquista del palazzo', en: 'Taking the palace' },
        body: {
          it: 'Meruem raggiunge il palazzo del Golt Orientale con le guardie reali. Uccide i soldati e mangia il cervello di un utilizzatore del Nen, assorbendone la forza. Non capisce perché gli umani seguano un sovrano tanto debole e uccide il dittatore. [[neferpitou|Neferpito]] propone di usare il cadavere per controllare la popolazione, mentre il re sceglie il palazzo come residenza.',
          en: 'Meruem reaches East Gorteau’s palace with the Royal Guards. He kills the soldiers and eats a Nen user’s brain, absorbing his strength. He cannot understand why humans follow such a weak ruler and kills the dictator. [[neferpitou|Neferpitou]] proposes using the corpse to control the population while the King chooses the palace as his residence.',
        },
      },
    },
  ],
  'colt': [
    {
      episode: 92,
      chapter: 214,
      value: {
        title: { it: 'La richiesta di aiuto', en: 'The plea for help' },
        body: {
          it: 'Coluto lascia il nido con una bandiera bianca dopo che il re ha ferito mortalmente la regina. Chiede a [[morel-mackernasey|Morau]] e [[knov|Nobu]] di salvarla, anche a costo di consegnarsi agli Hunter. Spiega che le altre formiche potrebbero disperdersi e fondare colonie proprie. Quando Morau gli chiede il nome, risponde e accetta di incontrare il loro capo.',
          en: 'Colt leaves the nest with a white flag after the King mortally injures the Queen. He asks [[morel-mackernasey|Morel]] and [[knov|Knov]] to save her, even if it means surrendering to the Hunters. He explains that other ants could disperse and form their own colonies. When Morel asks his name, he answers and agrees to meet their leader.',
        },
      },
      source: 'chapter',
    },
    {
      episode: 92,
      chapter: 215,
      value: {
        title: {
          it: 'La regina e il neonato',
          en: 'The Queen and the newborn',
        },
        body: {
          it: 'Coluto chiede aiuto agli Hunter per salvare la regina, ma l’intervento non riesce. Lei muore dopo aver rivelato il nome di [[meruem|Meruem]]. Coluto trova un minuscolo neonato nel suo corpo e promette di proteggerlo. [[morel-mackernasey|Morau]] offre protezione a entrambi a condizione che non mangino mai più un essere umano.',
          en: 'Colt seeks the Hunters’ help to save the Queen, but the operation fails. She dies after revealing [[meruem|Meruem]]’s name. Colt finds a tiny newborn inside her body and vows to protect it. [[morel-mackernasey|Morel]] offers to protect them both on the condition that they never eat another human being.',
        },
      },
      source: 'episode',
    },
    {
      // Episode93 orders the manga continuation; the anime tells it in the source-specific episode92 opening.
      episode: 93,
      chapter: 215,
      value: {
        title: {
          it: 'La promessa al neonato',
          en: 'The promise to the newborn',
        },
        body: {
          it: 'Quando la regina muore, Coluto si accorge che qualcosa si muove nel suo corpo. Estrae un minuscolo neonato e promette di proteggerlo. [[morel-mackernasey|Morau]] gli chiede di giurare che nessuno dei due mangerà esseri umani e offre loro protezione. Coluto piange mentre ricorda la famiglia della sua precedente vita umana.',
          en: 'After the Queen dies, Colt notices something moving inside her body. He takes out a tiny newborn and promises to protect it. [[morel-mackernasey|Morel]] asks him to swear that neither of them will eat humans and offers them protection. Colt cries as he remembers the family from his previous human life.',
        },
      },
      source: 'chapter',
    },
  ],
  'kite': [
    {
      episode: 85,
      chapter: 199,
      value: {
        event: 'the-fight-with-the-royal-guard',
        title: {
          it: 'Lo scontro con la guardia reale',
          en: 'The fight with the Royal Guard',
        },
        body: {
          it: 'Kaito ordina a [[gon-freecss|Gon]] e [[killua|Killua]] di fuggire quando sente l’aura di [[neferpitou|Neferpito]]. La guardia reale lo raggiunge e gli taglia un braccio. Killua porta via Gon, lasciando Kaito a combattere con l’arma estratta da Crazy Slots. Dopo lo scontro Neferpito tiene sulle ginocchia la sua testa mozzata.',
          en: 'Kite orders [[gon-freecss|Gon]] and [[killua|Killua]] to flee when he senses [[neferpitou|Neferpitou]]’s aura. The Royal Guard reaches him and severs his arm. Killua carries Gon away, leaving Kite to fight with the weapon produced by Crazy Slots. After the battle, Neferpitou holds his severed head on their lap.',
        },
      },
    },
    {
      episode: 95,
      chapter: 222,
      value: {
        title: { it: 'Il corpo controllato', en: 'The controlled body' },
        body: {
          it: '[[shoot-mcmahon|Schult]] libera il corpo di Kaito dalla gabbia e lo mostra a [[gon-freecss|Gon]] e [[killua|Killua]]. Il corpo è coperto di ferite e attacca meccanicamente chi si avvicina, controllato dal potere di [[neferpitou|Neferpito]]. Gon si lascia colpire, poi evita un pugno e lo abbraccia. Promette di affrontare personalmente la guardia reale per rimetterlo a posto.',
          en: '[[shoot-mcmahon|Shoot]] releases Kite’s body from his cage and shows him to [[gon-freecss|Gon]] and [[killua|Killua]]. Covered in wounds, the body mechanically attacks anyone approaching, controlled by [[neferpitou|Neferpitou]]’s power. Gon lets himself be hit, then avoids a punch and embraces him. He vows to face the Royal Guard personally and put Kite right.',
        },
      },
    },
  ],
  'neferpitou': [
    {
      episode: 85,
      chapter: 199,
      value: {
        event: 'the-fight-with-the-royal-guard',
        title: {
          it: 'La prova della propria forza',
          en: 'Testing their strength',
        },
        body: {
          it: 'Neferpito affida agli altri le operazioni nel nido e parte per mettere alla prova la propria forza. Raggiunge [[kite|Kaito]] e gli taglia un braccio. [[killua|Killua]] porta via [[gon-freecss|Gon]], mentre Kaito rimane a combattere. Dopo lo scontro la guardia reale contempla la propria vittoria tenendo la testa dell’Hunter sulle ginocchia.',
          en: 'Neferpitou leaves the work inside the nest to the others and sets out to test their strength. They reach [[kite|Kite]] and sever his arm. [[killua|Killua]] carries [[gon-freecss|Gon]] away while Kite stays to fight. After the battle, the Royal Guard contemplates their victory with the Hunter’s head resting on their lap.',
        },
      },
    },
    {
      episode: 88,
      chapter: 206,
      value: {
        event: 'the-body-used-for-training',
        title: {
          it: 'Il corpo usato per allenarsi',
          en: 'The body used for training',
        },
        body: {
          it: 'Neferpito conserva il corpo di [[kite|Kaito]] dopo averlo ucciso e vuole usarlo per combattere ancora. Nel nido il corpo si muove sotto il suo controllo mentre [[shaiapouf|Shawapf]] suona il violino. [[menthuthuyoupi|Montowtoyupih]] si risveglia e raggiunge le altre guardie. La preparazione della colonia continua in attesa che nasca il re.',
          en: 'Neferpitou keeps [[kite|Kite]]’s body after killing him and wants to use it to fight again. Inside the nest, the body moves under their control while [[shaiapouf|Shaiapouf]] plays the violin. [[menthuthuyoupi|Menthuthuyoupi]] awakens and joins the other guards. The colony continues preparing as it waits for the King’s birth.',
        },
      },
    },
    {
      episode: 91,
      chapter: 214,
      value: {
        title: { it: 'Al servizio del re', en: 'Serving the King' },
        body: {
          it: 'Neferpito lascia la regina ferita dopo la nascita del re e si mette al servizio del nuovo sovrano. Le guardie reali lo accompagnano fuori dal nido. Quando Neferpito gli dà consigli sugli umani, lui lo colpisce con la coda. La guardia sopravvive e il re ne riconosce la forza: intendeva ucciderlo.',
          en: 'Neferpitou leaves the injured Queen after the King’s birth and enters the new ruler’s service. The Royal Guards accompany him out of the nest. When Neferpitou offers advice about humans, he strikes them with his tail. The guard survives, and the King acknowledges their strength: he had intended to kill them.',
        },
      },
    },
    {
      episode: 93,
      chapter: 217,
      value: {
        event: 'the-dictators-corpse',
        title: { it: 'Il cadavere del dittatore', en: 'The dictator’s corpse' },
        body: {
          it: 'Neferpito accompagna [[meruem|Meruem]] nel palazzo del Golt Orientale e osserva che mangiare un utilizzatore del Nen rende più forte il re. Quando il sovrano uccide il dittatore, la guardia propone di conservarne il cadavere per controllare gli umani. Meruem lascia che se ne occupi e decide di usare il palazzo come propria residenza.',
          en: 'Neferpitou accompanies [[meruem|Meruem]] into East Gorteau’s palace and observes that eating a Nen user makes the King stronger. When he kills the dictator, the guard proposes keeping the corpse to control the humans. Meruem lets them handle it and decides to use the palace as his own residence.',
        },
      },
    },
  ],
  'gon-freecss': [
    {
      episode: 85,
      chapter: 199,
      value: {
        title: { it: 'La fuga e la nuova prova', en: 'Escape and a new test' },
        body: {
          it: 'Gon vede [[neferpitou|Neferpito]] tagliare un braccio a [[kite|Kaito]] e perde il controllo. [[killua|Killua]] lo colpisce per portarlo via. Quando si sveglia, Gon ringrazia l’amico e insiste che Kaito sia ancora vivo. I due accettano la prova proposta da [[netero|Netero]]: battere gli altri candidati per poter tornare a combattere in NGL.',
          en: 'Gon sees [[neferpitou|Neferpitou]] sever [[kite|Kite]]’s arm and loses control. [[killua|Killua]] knocks him out to carry him away. When he wakes, Gon thanks his friend and insists that Kite is still alive. They accept [[netero|Netero]]’s test: defeat the other candidates to earn the right to fight in NGL again.',
        },
      },
    },
    {
      episode: 86,
      chapter: 201,
      value: {
        event: 'three-hours-of-ren',
        title: { it: 'Tre ore di Ren', en: 'Three hours of Ren' },
        body: {
          it: '[[palm-siberia|Pahm]] chiama [[biscuit-krueger|Biscuit]] perché alleni Gon e [[killua|Killua]]. Gon vuole tornare presto a salvare Kaito, ma l’insegnante gli impone di migliorare le basi. Devono mantenere il Ren per tre ore. All’inizio crollano molto prima del limite e recuperano con i massaggi di Cookie, per riprendere subito l’allenamento.',
          en: '[[palm-siberia|Palm]] calls in [[biscuit-krueger|Biscuit]] to train Gon and [[killua|Killua]]. Gon wants to return quickly to rescue Kite, but their teacher insists on strengthening their foundations. They must maintain Ren for three hours. At first, they collapse well before the target and recover through Cookie’s massages so they can resume training.',
        },
      },
    },
    {
      episode: 87,
      chapter: 203,
      value: {
        event: 'winning-without-stealing',
        title: {
          it: 'Una vittoria senza rubare',
          en: 'Winning without stealing',
        },
        body: {
          it: 'Gon accetta la sfida di [[knuckle-bine|Nackul]] e lo colpisce con Sasso, mandandolo a terra. Non prende il gettone dell’avversario svenuto: vuole la forza necessaria per batterlo in uno scontro vero. Quando Nackul si risveglia, i due parlano delle sue ragioni per partecipare alla missione. Lui accetta di affrontare ancora i ragazzi.',
          en: 'Gon accepts [[knuckle-bine|Knuckle]]’s challenge and knocks him down with Rock. He does not take the unconscious opponent’s token because he wants the strength to win a real fight. When Knuckle wakes, they discuss his reasons for joining the mission. He agrees to keep fighting the boys as they prepare for their test.',
        },
      },
    },
    {
      episode: 89,
      chapter: 209,
      value: {
        event: 'the-feint-and-exhausted-aura',
        title: {
          it: 'La finta e l’aura esaurita',
          en: 'The feint and exhausted aura',
        },
        body: {
          it: 'Gon combatte contro [[knuckle-bine|Nackul]], che gli mostra i punti deboli del Jajanken. Usa il tempo di carica per ingannare l’avversario, poi lancia Carta e tenta di colpirlo alle spalle con Sasso. La combinazione funziona come diversivo, ma Gon consuma tutta l’aura prima di concludere. Crolla e [[killua|Killua]] lo porta via.',
          en: 'Gon fights [[knuckle-bine|Knuckle]], who points out Jajanken’s weaknesses. He uses its charging time to deceive his opponent, then launches Paper and tries to strike from behind with Rock. The combination works as a distraction, but Gon exhausts his aura before finishing. He collapses, and [[killua|Killua]] carries him away.',
        },
      },
    },
    {
      episode: 91,
      chapter: 214,
      value: {
        event: 'thirty-days-without-nen',
        title: { it: 'Trenta giorni senza Nen', en: 'Thirty days without Nen' },
        body: {
          it: 'Gon perde contro [[knuckle-bine|Nackul]] quando il debito di aura accumulato con Hakoware supera le sue riserve. La tecnica lo costringe a restare senza Nen per trenta giorni. Al confine di NGL chiede al vincitore di salvare [[kite|Kaito]]. Poi scoppia a piangere per la propria debolezza, mentre [[killua|Killua]] rimane al suo fianco.',
          en: 'Gon loses to [[knuckle-bine|Knuckle]] when the aura debt accumulated through Hakoware exceeds his reserves. The technique leaves him unable to use Nen for thirty days. At NGL’s border, he asks the winner to rescue [[kite|Kite]]. He then breaks down over his own weakness while [[killua|Killua]] stays beside him.',
        },
      },
    },
    {
      episode: 94,
      chapter: 218,
      value: {
        title: { it: 'L’appuntamento con Pahm', en: 'The date with Palm' },
        body: {
          it: 'Gon accetta di uscire con [[palm-siberia|Pahm]] dopo non essere riuscito a portarla in NGL. Prepara una sorpresa vicino a un lago: un ramo la cui linfa attira le lucciole. Pahm lo ringrazia, ma Gon le spiega che deve dedicarsi all’allenamento per salvare Kaito. La risposta non è quella che lei voleva sentire.',
          en: 'Gon agrees to go on a date with [[palm-siberia|Palm]] after failing to take her to NGL. He prepares a surprise near a lake: a branch whose sap attracts fireflies. Palm thanks him, but Gon explains that he needs to concentrate on training to save Kite. His answer is not what she wanted to hear.',
        },
      },
    },
  ],
  'killua': [
    {
      episode: 85,
      chapter: 199,
      value: {
        title: { it: 'Portare Gon al sicuro', en: 'Getting Gon to safety' },
        body: {
          it: 'Killua capisce che lui e [[gon-freecss|Gon]] non possono aiutare [[kite|Kaito]] contro [[neferpitou|Neferpito]]. Colpisce l’amico e lo porta fino al confine di NGL. Qui incontra [[netero|Netero]] e i rinforzi. Si sente colpevole per aver lasciato Kaito, ma Gon vuole diventare più forte e tornare a salvarlo. Killua accetta di affrontare la nuova prova.',
          en: 'Killua realizes that he and [[gon-freecss|Gon]] cannot help [[kite|Kite]] against [[neferpitou|Neferpitou]]. He knocks his friend out and carries him to NGL’s border, where he meets [[netero|Netero]] and the reinforcements. He feels guilty for leaving Kite, but Gon wants to grow stronger and rescue him. Killua agrees to face the new test.',
        },
      },
    },
    {
      episode: 86,
      chapter: 201,
      value: {
        event: 'three-hours-of-ren',
        title: {
          it: 'Ripartire dalle basi',
          en: 'Starting again with the basics',
        },
        body: {
          it: 'Killua discute con [[gon-freecss|Gon]] su come battere i due avversari scelti per la prova. [[biscuit-krueger|Biscuit]] torna ad allenarli e chiede tre ore di Ren continuo. Il limite di Killua è molto più basso. Con il recupero accelerato di Cookie, i due ragazzi possono dedicare più tempo a migliorare le proprie riserve e la resistenza.',
          en: 'Killua discusses with [[gon-freecss|Gon]] how to defeat the two opponents chosen for their test. [[biscuit-krueger|Biscuit]] returns to train them and demands three continuous hours of Ren. Killua’s limit is much lower. With Cookie accelerating their recovery, the boys can spend more time improving their reserves and endurance.',
        },
      },
    },
    {
      episode: 89,
      chapter: 210,
      value: {
        event: 'biscuits-ultimatum',
        title: { it: 'L’ultimatum di Biscuit', en: 'Biscuit’s ultimatum' },
        body: {
          it: 'Killua si allena contro [[biscuit-krueger|Biscuit]], che riconosce il suo modo di cercare sempre una via di fuga. Lei gli spiega che uno scontro non dipende soltanto dalla forza apparente dei contendenti. Se continua così, potrebbe abbandonare [[gon-freecss|Gon]] nel momento sbagliato. Killua deve battere [[shoot-mcmahon|Schult]] oppure allontanarsi dal suo amico.',
          en: 'Killua trains against [[biscuit-krueger|Biscuit]], who recognizes his habit of always seeking an escape. She explains that a fight depends on more than the opponents’ apparent strength. If he continues this way, he could abandon [[gon-freecss|Gon]] at the wrong moment. Killua must defeat [[shoot-mcmahon|Shoot]] or leave his friend.',
        },
      },
    },
    {
      episode: 91,
      chapter: 214,
      value: {
        event: 'defeat-and-protecting-gon',
        title: {
          it: 'La sconfitta e la protezione di Gon',
          en: 'Defeat and protecting Gon',
        },
        body: {
          it: 'Killua affronta [[shoot-mcmahon|Schult]], ma le mani fluttuanti e il potere sconosciuto dell’avversario lo mettono in difficoltà. La voce di [[illumi|Illumi]] gli impone di fuggire. Dopo la sconfitta torna indietro con [[gon-freecss|Gon]], privo di Nen. Decide di proteggerlo per trenta giorni, poi di lasciarlo come gli ha ordinato [[biscuit-krueger|Biscuit]].',
          en: 'Killua fights [[shoot-mcmahon|Shoot]], but the floating hands and his opponent’s unknown power trouble him. [[illumi|Illumi]]’s voice urges him to flee. After losing, he returns with [[gon-freecss|Gon]], who cannot use Nen. He resolves to protect Gon for thirty days and then leave, as [[biscuit-krueger|Biscuit]] instructed.',
        },
      },
    },
    {
      episode: 94,
      chapter: 219,
      value: {
        event: 'illumis-needle',
        title: { it: 'L’ago di Illumi', en: 'Illumi’s needle' },
        body: {
          it: 'Killua porta [[rammot|Lamot]] lontano da [[gon-freecss|Gon]], ancora incapace di usare il Nen. La voce di [[illumi|Illumi]] gli ordina di fuggire e la paura lo paralizza. Per proteggere l’amico, Killua si ferisce alla fronte ed estrae l’ago che il fratello ha nascosto nel suo cervello. Libero dal controllo, uccide Lamot e ne distrugge la testa.',
          en: 'Killua draws [[rammot|Rammot]] away from [[gon-freecss|Gon]], who still cannot use Nen. [[illumi|Illumi]]’s voice orders him to flee, and fear paralyzes him. To protect his friend, Killua wounds his forehead and removes the needle his brother hid inside his brain. Freed from its control, he kills Rammot and destroys his head.',
        },
      },
    },
  ],
  'netero': [
    {
      episode: 85,
      chapter: 199,
      value: {
        title: {
          it: 'I rinforzi al confine',
          en: 'Reinforcements at the border',
        },
        body: {
          it: 'Netero arriva al confine di NGL con altri due Hunter. [[killua|Killua]] porta con sé [[gon-freecss|Gon]], privo di sensi, e descrive la forza della guardia reale incontrata. Netero propone ai ragazzi di battere due candidati già mandati nella città vicina. Soltanto chi dimostrerà di essere abbastanza forte potrà raggiungere la squadra contro le formichimere.',
          en: 'Netero arrives at NGL’s border with two other Hunters. [[killua|Killua]] carries the unconscious [[gon-freecss|Gon]] and describes the strength of the Royal Guard they encountered. Netero tells the boys to defeat two candidates already sent to the nearby town. Only those who prove strong enough may join the operation against the Chimera Ants.',
        },
      },
    },
    {
      episode: 86,
      chapter: 202,
      value: {
        title: { it: 'L’avvicinamento al nido', en: 'Approaching the nest' },
        body: {
          it: 'Netero osserva [[neferpitou|Neferpito]] e ammette che la guardia reale potrebbe essere più forte di lui. La squadra deve superarne la sorveglianza per raggiungere la regina. [[knov|Nobu]] propone di eliminare le formiche una alla volta, mentre [[morel-mackernasey|Morau]] crea conigli di fumo per esplorare la zona. Netero accetta di procedere senza attaccare direttamente il nido.',
          en: 'Netero observes [[neferpitou|Neferpitou]] and admits that the Royal Guard might be stronger than him. The team must get past their surveillance to reach the Queen. [[knov|Knov]] proposes eliminating ants one at a time, while [[morel-mackernasey|Morel]] creates smoke rabbits to scout the area. Netero accepts an approach that avoids attacking the nest directly.',
        },
      },
    },
    {
      episode: 88,
      chapter: 205,
      value: {
        event: 'one-opponent-at-a-time',
        title: { it: 'Un avversario alla volta', en: 'One opponent at a time' },
        body: {
          it: 'Netero aspetta gli insetti che [[knov|Nobu]] gli manda attraverso i portali. Il fumo di [[morel-mackernasey|Morau]] separa i nemici e impedisce alle divisioni di reagire come un gruppo unico. Il presidente li elimina e chiede che ne arrivino altri. La strategia continua a ridurre le forze che proteggono la regina nel nido.',
          en: 'Netero waits for the insects [[knov|Knov]] sends through his portals. [[morel-mackernasey|Morel]]’s smoke separates the enemies and prevents their squads from responding together. The chairman kills them and asks for more. Their strategy continues reducing the forces protecting the Queen inside the nest while keeping the Hunters away from its guards.',
        },
      },
    },
    {
      episode: 92,
      chapter: 215,
      value: {
        title: {
          it: 'Il confronto con il nuovo re',
          en: 'The comparison with the new King',
        },
        body: {
          it: 'Netero chiama una squadra medica per salvare la regina e mostra la propria aura a [[colt|Coluto]]. Gli chiede di confrontarla con quella del re. La formica risponde che non riuscirebbe neppure a raggiungerlo, perché una guardia reale lo ucciderebbe prima. Netero accoglie la difficoltà della sfida e parte per incontrare una vecchia conoscenza.',
          en: 'Netero calls a medical team to save the Queen and shows [[colt|Colt]] his aura. He asks the ant to compare it with the King’s. Colt replies that he would never even reach the ruler because a Royal Guard would kill him first. Netero welcomes the challenge and leaves to meet an old acquaintance.',
        },
      },
    },
  ],
  'biscuit-krueger': [
    {
      episode: 86,
      chapter: 201,
      value: {
        event: 'three-hours-of-ren',
        title: { it: 'Il nuovo allenamento', en: 'Training again' },
        body: {
          it: 'Chiamata da [[palm-siberia|Pahm]], Biscuit raggiunge [[gon-freecss|Gon]] e [[killua|Killua]] per prepararli alla prova. Impone di mantenere il Ren per tre ore, molto più di quanto riescano a fare. Quando i due crollano per la fatica, usa Cookie per ridurre il tempo necessario al riposo. Li avverte che la fretta non li aiuterà a salvare Kaito.',
          en: 'Called in by [[palm-siberia|Palm]], Biscuit joins [[gon-freecss|Gon]] and [[killua|Killua]] to prepare them for the test. She requires them to maintain Ren for three hours, far beyond their current limits. When they collapse from exhaustion, she uses Cookie to shorten their recovery time. She warns them that rushing will not help them save Kite.',
        },
      },
    },
    {
      episode: 89,
      chapter: 210,
      value: {
        event: 'biscuits-ultimatum',
        title: { it: 'Il difetto di Killua', en: 'Killua’s weakness' },
        body: {
          it: 'Biscuit affronta [[killua|Killua]] e gli mostra quanto sia abituato a pensare prima alla fuga. Il ragazzo valuta sempre gli avversari come se fossero al massimo della forza e teme di perdere. Lei avverte che questa abitudine potrebbe mettere in pericolo [[gon-freecss|Gon]]. Se non riuscirà a battere [[shoot-mcmahon|Schult]], dovrà lasciare il suo amico.',
          en: 'Biscuit spars with [[killua|Killua]] and exposes his habit of preparing to flee. He always judges opponents as though they are fighting at their strongest and expects to lose. She warns that this habit could endanger [[gon-freecss|Gon]]. If he cannot defeat [[shoot-mcmahon|Shoot]], he must leave his friend’s side.',
        },
      },
    },
  ],
  'peggy': [
    {
      episode: 91,
      chapter: 213,
      value: {
        title: {
          it: 'L’uccisione davanti alla regina',
          en: 'Killed before the Queen',
        },
        body: {
          it: 'Quando il re nasce, Pegyi corre verso la regina ferita invece di eseguire l’ordine di preparare il cibo. Il nuovo sovrano lo colpisce con la coda e lo decapita. Gli altri comandanti assistono alla sua morte. Il re ripete la richiesta e pretende che il sangue venga tolto dalla propria coda.',
          en: 'When the King is born, Peggy rushes toward the injured Queen rather than obeying the order to prepare food. The new ruler strikes with his tail and beheads him. The other commanders witness his death. The King repeats his demand and orders that the blood be cleaned from his tail.',
        },
      },
      source: 'chapter',
    },
  ],
  'zazan': [
    {
      episode: 91,
      chapter: 214,
      value: {
        title: { it: 'Diventare regina', en: 'Becoming a queen' },
        body: {
          it: 'Dopo la nascita del re, Zazan considera inutile restare nel nido: la regina ferita non può più riprodursi. Gli altri comandanti discutono se separarsi e fondare regni propri. Zazan sostiene questa scelta, mentre soltanto pochi soldati vogliono ancora salvare la regina. La colonia perde il legame che teneva unite le divisioni.',
          en: 'After the King’s birth, Zazan sees no reason to remain in the nest because the injured Queen can no longer reproduce. The other commanders discuss splitting up to establish kingdoms of their own. Zazan supports that choice while only a few soldiers still want to save the Queen. The colony loses the bond that united its squads.',
        },
      },
    },
  ],
  'hagya': [
    {
      // Episode107 only orders this manga story after the opening; the unnamed anime scene is in episode91.
      episode: 107,
      chapter: 214,
      value: {
        title: { it: 'I regni dei comandanti', en: 'The commanders’ kingdoms' },
        body: {
          it: 'Hagya afferma che restare al nido non ha più senso dopo la nascita del re. La regina è ferita e non potrà generare altre formiche. Propone ai comandanti di separarsi e diventare re a loro volta. La maggioranza sostiene la proposta, mentre pochi restano fedeli alla regina e vogliono salvarla.',
          en: 'Hagya argues that remaining in the nest has no purpose after the King’s birth. The Queen is injured and can no longer produce ants. He proposes that the commanders separate and become kings themselves. Most support his proposal while only a few remain loyal to the Queen and want to save her.',
        },
      },
      source: 'chapter',
    },
  ],
  'kurt': [
    {
      episode: 92,
      chapter: 215,
      value: {
        title: { it: 'I ricordi di Coluto', en: 'Colt’s memories' },
        body: {
          it: '[[colt|Coluto]] piange la morte della regina e dice di non essere riuscito a proteggere ancora una volta qualcuno a cui teneva. Nel suo nuovo corpo di formichimera riaffiorano i ricordi di Kurt. Ritrova le immagini di [[haruna|Haruna]] e [[reina|Reina]], mentre promette di difendere il minuscolo neonato trovato nel corpo della regina.',
          en: '[[colt|Colt]] mourns the Queen’s death and says that once again he has failed to protect someone he cared about. Memories of Kurt surface within his new Chimera Ant body. He remembers [[haruna|Haruna]] and [[reina|Reina]] while promising to defend the tiny newborn found inside the Queen’s body.',
        },
      },
      source: 'episode',
    },
  ],
  'spinner-clow': [
    {
      episode: 92,
      chapter: 216,
      value: {
        title: {
          it: 'Il debito per gli uccelli',
          en: 'The debt for the birds',
        },
        body: {
          it: 'Spinner accompagna [[gon-freecss|Gon]] e [[killua|Killua]] nel viaggio di ritorno e li invita a reagire alla sconfitta. Spiega che vuole diventare Hunter per ripagare un debito. [[kite|Kaito]] ha finanziato l’acquisto di una montagna legata agli uccelli che vuole proteggere. È stato il primo adulto ad ascoltare il progetto che riguardava la sua casa.',
          en: 'Spinner accompanies [[gon-freecss|Gon]] and [[killua|Killua]] on their journey back and urges them to recover from their defeat. She explains that she wants to become a Hunter to repay a debt. [[kite|Kite]] financed the purchase of a mountain associated with birds she wants to protect. He was the first adult to listen to the project concerning her home.',
        },
      },
    },
  ],
  'cheetu': [
    {
      episode: 93,
      chapter: 218,
      value: {
        title: {
          it: 'La città come territorio di caccia',
          en: 'The city as hunting ground',
        },
        body: {
          it: 'Jeedo lascia NGL e raggiunge una città, dove considera gli abitanti nuove prede. Uccide diverse persone e attira l’intervento della polizia. Gli agenti gli sparano, ma la sua velocità gli permette di evitare i proiettili. Mutila le mani degli uomini armati e continua a trattare l’inseguimento come un divertimento.',
          en: 'Cheetu leaves NGL and reaches a city, where he considers the inhabitants new prey. He kills several people and draws the police to him. The officers fire, but his speed allows him to avoid their bullets. He mutilates the armed men’s hands and continues treating the pursuit as entertainment.',
        },
      },
    },
    {
      episode: 95,
      chapter: 221,
      value: {
        event: 'speed-is-not-enough',
        title: { it: 'La velocità non basta', en: 'Speed is not enough' },
        body: {
          it: 'Jeedo affronta [[knuckle-bine|Nackul]] e [[morel-mackernasey|Morau]], convinto che non possano raggiungerlo. I due si abituano alla sua velocità e usano il fumo per sorprenderlo. Un pugno di Nackul gli assegna un debito di aura. Jeedo corre via, ma la creatura che annuncia gli interessi continua a seguirlo: essere più veloce non basta a liberarsene.',
          en: 'Cheetu faces [[knuckle-bine|Knuckle]] and [[morel-mackernasey|Morel]], convinced that they cannot catch him. They adapt to his speed and use smoke to surprise him. Knuckle’s punch attaches an aura debt. Cheetu runs away, but the creature announcing the interest keeps following him: being faster is not enough to escape it.',
        },
      },
    },
  ],
  'illumi': [
    {
      episode: 94,
      chapter: 219,
      value: {
        event: 'illumis-needle',
        title: {
          it: 'L’ago rimosso da Killua',
          en: 'The needle Killua removes',
        },
        body: {
          it: 'Durante lo scontro con [[rammot|Lamot]], [[killua|Killua]] sente la voce di Illumi che gli ordina di evitare una battaglia troppo rischiosa. Il ragazzo si ferisce alla fronte e trova un ago nel proprio cervello. Capisce che il fratello lo ha condizionato con quel mezzo. Dopo averlo estratto riesce a combattere senza il precedente impulso alla fuga.',
          en: 'During the fight with [[rammot|Rammot]], [[killua|Killua]] hears Illumi’s voice ordering him to avoid a dangerous battle. The boy wounds his forehead and finds a needle inside his brain. He realizes that his brother used it to condition him. After removing it, he can fight without the previous compulsion to flee.',
        },
      },
    },
  ],
  'rammot': [
    {
      episode: 94,
      chapter: 219,
      value: {
        event: 'illumis-needle',
        title: { it: 'La vendetta fallita', en: 'The failed revenge' },
        body: {
          it: 'Lamot ritrova [[killua|Killua]] e vuole vendicarsi di lui e di [[gon-freecss|Gon]]. La paura blocca inizialmente il ragazzo, permettendo alla formica di colpirlo più volte. Killua estrae però un ago dalla fronte e cambia atteggiamento. Lamot prova ancora ad attaccarlo, ma viene decapitato. Killua ne schiaccia la testa prima che il corpo cada.',
          en: 'Rammot finds [[killua|Killua]] again and seeks revenge against him and [[gon-freecss|Gon]]. Fear initially freezes the boy, allowing the ant to strike him repeatedly. Killua then removes a needle from his forehead and changes his manner. Rammot tries another attack but is beheaded. Killua crushes his head before the body falls.',
        },
      },
    },
  ],
  'chimera-ant-queen': [
    // Chapters 212–213 and episode 91. Colt (214 / 92) is not yet named.
    {
      episode: 91,
      chapter: 213,
      value: {
        title: { it: 'La nascita del re', en: 'The King’s birth' },
        body: {
          it: 'La regina entra in travaglio. Il re si apre la strada da solo, squarciandole il ventre e ferendola gravemente, poi la ignora e chiede da mangiare. Un comandante di divisione che corre da lei viene ucciso dalla coda del re. Quando un altro comandante supplica [[neferpitou|Neferpito]] di curarla, la guardia reale risponde che, ora che il re è nato, lei non serve più. Quel comandante va allora da [[morel-mackernasey|Morau]] e [[knov|Nobu]] con una bandiera bianca e chiede agli Hunter di salvarla.',
          en: 'The Queen goes into labour. The King forces his way out, tearing open her womb and gravely wounding her, then ignores her and demands food. A Squadron Leader who runs to her side is killed by his tail. When another Squadron Leader begs [[neferpitou|Neferpitou]] to heal her, the Royal Guard answers that now that the King is born, she is no longer needed. That Squadron Leader then goes to [[morel-mackernasey|Morel]] and [[knov|Knov]] under a white flag and asks the Hunters to save her.',
        },
      },
    },
    // Chapter 215 and episode 92, where her status turns to deceased.
    {
      episode: 92,
      chapter: 215,
      value: {
        title: { it: 'Il nome del re', en: 'The King’s name' },
        body: {
          it: 'Un’équipe di chirurghi chiamata dagli Hunter cerca di salvare la regina. [[colt|Coluto]] offre i propri organi, ma sono troppo diversi dai suoi. Parlando telepaticamente, la regina chiede del figlio, e Coluto le dice che è nato sano. Lei è contenta di aver compiuto il suo destino e sa che sta morendo. La sua ultima richiesta è che il figlio conosca il nome che ha scelto per lui: [[meruem|Meruem]], la luce che illumina ogni cosa. Muore pensando a lui.',
          en: 'A team of surgeons called in by the Hunters tries to save the Queen. [[colt|Colt]] offers his own organs, but they are too different from hers. Speaking telepathically, the Queen asks about her son, and Colt tells her that he was born healthy. She is glad to have fulfilled her purpose and knows that she is dying. Her last request is that her son be told the name she chose for him: [[meruem|Meruem]], the light that illuminates all. She dies thinking of him.',
        },
      },
    },
  ],
} satisfies Record<string, Timeline<Story>>
