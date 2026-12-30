import type { SeriesWords } from '~/i18n/types'

/**
 * One Piece's own copy, in Italian, typed against `../one-piece/en.ts` as the
 * shared copy is against `../en.ts`.
 */
export const onePieceIt: SeriesWords<'one-piece'> = {
  'characters.bookLede':
    'Tutti i personaggi della wiki, divisi per la saga in cui compaiono per la prima volta.',
  'dialog.saga': 'Saga · {name}',
  'onboarding.arcs': 'Saghe',
  'characters.sectionFogged': 'Saga nella nebbia',
  'characters.searchPlaceholder': 'Rufy',
  'kind.arc': 'Saga',
  // The factions' index and a faction's own page (#2005), in the series'
  // words.
  'kind.faction': 'Fazione',
  'factions.title': 'Fazioni',
  'factions.pageTitle': 'Fazioni | {series} | Zero Spoiler',
  'factions.pageDescription':
    'Le ciurme, le organizzazioni e le alleanze di One Piece. Ognuna è nascosta fino all’episodio o al capitolo che la nomina.',
  'factions.count':
    '{count} fazioni. Ognuna si apre all’episodio o al capitolo che la nomina.',
  'factions.countOne':
    '1 fazione. Si apre all’episodio o al capitolo che la nomina.',
  'faction.foggedName': 'Una fazione nella nebbia',
  'faction.foggedTitle': 'Una fazione nella nebbia | {series} | Zero Spoiler',
  'faction.foggedDescription.episode':
    'Una fazione di {series} nominata per la prima volta nell’episodio {threshold}. Imposta il segnalibro per leggere la pagina.',
  'faction.foggedDescription.season':
    'Una fazione di {series} nominata per la prima volta in {threshold}. Imposta il segnalibro per leggere la pagina.',
  'faction.foggedDescription.chapter':
    'Una fazione di {series} nominata per la prima volta nel capitolo {threshold}. Imposta il segnalibro per leggere la pagina.',
  'faction.foggedDescription.film':
    'Una fazione di {series} nominata per la prima volta nel film {threshold}. Imposta il segnalibro per leggere la pagina.',
  'faction.foggedDescription.book':
    'Una fazione di {series} nominata per la prima volta nel libro {book}, capitolo {chapter}. Imposta il segnalibro per leggere la pagina.',
  'faction.back': 'Tutte le fazioni',
  'faction.pageTitle': '{name} | Fazioni | {series} | Zero Spoiler',
  'faction.notFoundTitle': 'Fazione non trovata',
  'faction.notFoundBody':
    'A questo indirizzo non c’è nessuna fazione. Le trovi tutte nella pagina Fazioni.',
  'faction.nobody': 'Nessun membro da mostrare a questo punto della storia.',
  'ranks.faction': 'Chi ricopre le sue cariche',
  // The arcs' index and an arc's own page (#1997), in the series' words.
  'arcs.title': 'Saghe',
  'arcs.pageTitle': 'Saghe | {series} | Zero Spoiler',
  'arcs.pageDescription':
    'Le saghe di One Piece in ordine, con i personaggi, i luoghi e i frutti del diavolo che compaiono per la prima volta in ognuna. Ogni saga è nascosta fino all’episodio in cui comincia.',
  'arcs.count':
    '{count} saghe, nell’ordine della storia. Ognuna si apre all’episodio in cui comincia.',
  'arcs.countOne': '1 saga. Si apre all’episodio in cui comincia.',
  'arc.pageTitle': '{name} | Saghe | {series} | Zero Spoiler',
  'arc.foggedName': 'Una saga nella nebbia',
  'arc.foggedTitle': 'Una saga nella nebbia | {series} | Zero Spoiler',
  'arc.foggedDescription.episode':
    'Una saga di {series} che comincia nell’episodio {threshold}. Imposta il segnalibro per leggere la pagina.',
  'arc.foggedDescription.season':
    'Una saga di {series} che comincia in {threshold}. Imposta il segnalibro per leggere la pagina.',
  'arc.foggedDescription.chapter':
    'Una saga di {series} che comincia nel capitolo {threshold}. Imposta il segnalibro per leggere la pagina.',
  'arc.foggedDescription.film':
    'Una saga di {series} che comincia nel film {threshold}. Imposta il segnalibro per leggere la pagina.',
  'arc.foggedDescription.book':
    'Una saga di {series} che comincia nel libro {book}, capitolo {chapter}. Imposta il segnalibro per leggere la pagina.',
  'arc.back': 'Tutte le saghe',
  // The home's link to the page of the arc the reader is in (#2003).
  'home.arcLink': 'Pagina della saga',
  'arc.notFoundTitle': 'Saga non trovata',
  'arc.notFoundBody':
    'A questo indirizzo non c’è nessuna saga. Le trovi tutte nella pagina Saghe.',
  'debut.also': 'Altre prime apparizioni di questa saga',
  'places.allSagas': 'Tutte le saghe',
  'places.arc': 'Saga',
  'places.saga': 'Saga',
  'chart.seeSaga': 'La tua saga',
  'place.order': 'Tappa {index} di {total}',
  'characters.count':
    '{count} personaggi, nell’ordine in cui compaiono nell’anime. Quelli nella nebbia non compaiono nei risultati della ricerca.',
  'characters.featuredLede':
    'La ciurma di Cappello di Paglia e gli altri personaggi chiave della storia.',
  'character.chronicleLede':
    'Le sue vicende fino al tuo segnalibro, dalla più recente. Ogni parte inizia dall’episodio in cui avviene.',
  'credits.coverage':
    'L’elenco copre il campione verificato il 20 ottobre 2026 e la sostituzione del riassunto verificata il 22 ottobre 2026. Altri testi storici, traduzioni e disegni restano non verificati o con questioni aperte. Questi riferimenti non certificano i diritti su tutte le voci.',
  'credits.otherTerms':
    'Non è stata accertata una licenza generale aperta per AnimeFillerList o per la sinossi ufficiale dell’episodio. Le classificazioni e le citazioni delle fonti non autorizzano a copiare testi, immagini o un’intera raccolta. I titoli ufficiali e il materiale di One Piece non vengono offerti come contenuti di proprietà del progetto.',
  'credits.source.wiki-en':
    'Contributori della One Piece Wiki inglese: revisione della fonte',
  'credits.source.wiki-it':
    'Contributori della One Piece Wiki italiana: revisione della fonte',
  'credits.wikiEn': 'One Piece Wiki inglese',
  'credits.wikiIt': 'One Piece Wiki italiana',
  'credits.wikiTerms':
    'Le One Piece Wiki inglese e italiana dichiarano CC BY-SA 3.0 Unported come licenza predefinita dei testi della comunità. Eccezioni, materiali importati e immagini possono avere condizioni diverse. Fandom consente di attribuire gli autori tramite collegamenti agli articoli a cui hanno contribuito.',
  'faq.animeA':
    'Tutti e due. Puoi contare per episodio dell’anime, per stagione ed episodio o per capitolo del manga. Ogni voce ha un numero di episodio e uno di capitolo. Quando il punto esatto è incerto si usa quello più avanti, così è più facile che una voce si apra tardi che presto.',
  'faq.animeQ': 'Anime o manga?',
  'faq.bookmarkA':
    'In un cookie su questo dispositivo e, se colleghi altri dispositivi da “Altri dispositivi?”, in un record che condividono. Il server lo legge prima di generare la pagina, quindi le voci dopo il segnalibro non sono nella pagina che ricevi. Senza segnalibro, questa pagina contiene le prime quattro saghe per il cursore e niente dopo. Non serve un account e non c’è nessun tracciamento.',
  'legal.credits':
    'One Piece è un’opera di Eiichiro Oda. Crediti dell’anime: © Eiichiro Oda/Shueisha, Toei Animation.',
  'onboarding.lede':
    'Sposta il cursore lungo le prime quattro saghe. Le voci fino a quel punto sono visibili, quelle dopo restano nella nebbia. Quando imposti il segnalibro, ogni pagina della wiki funziona così.',
  'onboarding.places': 'Luoghi e navi',
  'onboarding.tailTitle': 'Dopo le prime quattro saghe',
  'places.count':
    '{count} luoghi, nell’ordine in cui la ciurma li raggiunge. Ognuno si apre all’episodio in cui compare per la prima volta.',
  'places.pageDescription':
    'I luoghi di One Piece nell’ordine in cui la ciurma li raggiunge, ognuno nascosto fino all’episodio in cui compare per la prima volta.',
  'site.description':
    'Una wiki di One Piece che nasconde personaggi, saghe, luoghi e frutti del diavolo oltre l’ultimo episodio visto o l’ultimo capitolo letto.',

  'credits.source.official': 'ONE PIECE.com: sinossi ufficiale dell’episodio',
  'credits.fillerList': 'AnimeFillerList: riferimento per le classificazioni',
  'credits.scope.filler':
    'Titolo dell’opera e riassunto nel campione verificato',
  'places.sea': 'Mare',
  'places.allSeas': 'Tutti i mari',
  'form.train': 'Treno del mare',

  'nav.fruits': 'Frutti',
  'nav.ranks': 'Cariche',

  'home.filler.title': 'Occhio ai filler',
  'home.filler.link': 'Vedi tutti i filler',

  'footer.filler': 'Guardi l’anime?',
  'footer.fillerLink': 'Vedi quali episodi sono filler',

  'dialog.filler': 'Filler',

  'character.ranks': 'Cariche',
  'character.devilFruit': 'Frutto del diavolo',
  'character.bounty': 'Taglia',
  'character.bountyValue': '{amount} Berry',

  'ship.foggedName': 'Una nave nella nebbia',
  'ship.foggedTitle': 'Una nave nella nebbia | {series} | Zero Spoiler',
  'ship.foggedDescription.episode':
    'Una nave di One Piece, nella nebbia fino all’episodio {threshold}. Imposta il segnalibro per leggerne la voce.',
  'ship.foggedDescription.season':
    'Una nave di One Piece, nella nebbia fino a {threshold}. Imposta il segnalibro per leggerne la voce.',
  'ship.foggedDescription.chapter':
    'Una nave di One Piece, nella nebbia fino al capitolo {threshold}. Imposta il segnalibro per leggerne la voce.',
  'ship.foggedDescription.film':
    'Una nave di One Piece, nella nebbia fino al film {threshold}. Imposta il segnalibro per leggerne la voce.',
  'ship.foggedDescription.book':
    'Una nave di One Piece, nella nebbia fino al libro {book}, capitolo {chapter}. Imposta il segnalibro per leggerne la voce.',
  'ship.drawingsLede':
    'Ogni disegno di questa nave fino al tuo segnalibro, dal più vecchio.',

  'filler.title': 'Episodi filler',
  'filler.count':
    '{episodes} episodi filler in tutto o in parte, e {unnumbered} tra film e speciali. Ognuno è visibile dall’episodio in cui va in onda.',
  'filler.pageTitle': 'Episodi filler | {series} | Zero Spoiler',
  'filler.pageDescription':
    'Quali episodi di One Piece sono filler, misti o riassunti, i gruppi che puoi saltare e dove vanno i film e gli speciali.',
  'filler.stripTitle': 'Tutta la serie',
  'filler.stripLede': 'Ogni episodio da 1 a {aired}, cento per riga.',
  'filler.stripLabel':
    'Episodi da 1 a {aired}: {filler} filler, {mixed} misti e {recap} riassunti.',
  'filler.legendCanon': 'Canonico',
  'filler.legendHere': 'Il tuo segnalibro',
  'filler.kind.filler': 'Filler',
  'filler.kind.mixed': 'Misto',
  'filler.kind.recap': 'Riassunto',
  'filler.kind.film': 'Film',
  'filler.kind.special': 'Speciale',
  'filler.skipTitle': 'Cosa puoi saltare',
  'filler.skipLede':
    'Filler puri e riassunti, raggruppati. Un episodio misto interrompe il gruppo, perché saltarlo fa perdere una parte della storia.',
  'filler.skipCount': '{count} episodi',
  'filler.skipCountOne': '1 episodio',
  'filler.episode': 'EP {value}',
  'filler.episodes': 'EP {first}–{last}',
  'filler.after': 'Dopo {value}',
  'filler.catalogueTitle': 'Episodio per episodio',
  'filler.catalogueLede':
    'Raggruppati per la saga in cui vanno in onda. Le voci dopo il tuo segnalibro sono nella nebbia.',
  'filler.countdown.next': 'Il prossimo filler è tra {count} episodi.',
  'filler.countdown.nextOne': 'Il prossimo episodio è un filler.',
  'filler.countdown.inRun':
    'Sei dentro un gruppo filler. Il canon riprende da {resume}, tra {count} episodi.',
  'filler.countdown.inRunOne':
    'Sei dentro un gruppo filler. Il canon riprende con il prossimo episodio.',
  'filler.countdown.none':
    'Non ci sono filler in vista fino all’episodio {aired}, l’ultimo uscito.',
  'filler.countdown.span': 'Il prossimo gruppo da saltare: {span}.',
  'filler.countdown.label': 'Il tuo episodio e i cinque successivi',
  'filler.countdown.here': 'il tuo segnalibro',
  'filler.cell.here': 'Ora',
  'filler.cell.filler': 'Filler',
  'filler.cell.mixed': 'Misto',
  'filler.cell.recap': 'Recap',
  'filler.cell.film': 'Film',
  'filler.cell.special': 'Speciale',
  'filler.entries': '{count} voci',
  'filler.entriesOne': '1 voce',

  'ships.title': 'Navi',
  'ships.builder': 'Progettata da',
  'ships.launched': 'Ricevuta a',
  'ships.fate': 'Sorte',
  'ships.ports': 'Luoghi che raggiunge',

  'fruits.title': 'Frutti del diavolo',
  'fruits.count':
    '{count} frutti del diavolo, divisi per tipo e nell’ordine in cui la storia li nomina. Quelli nella nebbia non compaiono nei risultati della ricerca.',
  'fruits.countSaga':
    '{count} frutti del diavolo, divisi per saga e nell’ordine in cui la storia li nomina. Quelli nella nebbia non compaiono nei risultati della ricerca.',
  'fruits.countFaction':
    '{count} frutti del diavolo, divisi per la fazione di chi li ha mangiati, al punto del tuo segnalibro. Un frutto sta sotto ognuna delle loro fazioni. Quelli nella nebbia non compaiono nei risultati della ricerca.',
  'fruits.pageTitle': 'Frutti del diavolo | {series} | Zero Spoiler',
  'fruits.pageDescription':
    'I frutti del diavolo di One Piece, ognuno nascosto fino all’episodio in cui viene nominato per la prima volta.',
  'ranks.title': 'Le cariche del mondo',
  'ranks.lede':
    'Le cariche di ogni gruppo che hai raggiunto e chi le ricopre al punto del tuo segnalibro.',
  'ranks.pageTitle': 'Le cariche del mondo | {series} | Zero Spoiler',
  'ranks.pageDescription':
    'Chi ricopre ogni carica nel mondo di One Piece, ognuno nascosto fino al capitolo o all’episodio che lo nomina.',
  'ranks.none':
    'Niente di questa pagina è visibile al punto del tuo segnalibro.',
  'ranks.vacant': 'Vacante',
  'ranks.unknown': 'Nella nebbia',
  'ranks.ended': 'Questo gruppo è stato sciolto.',
  'ranks.fogged': 'Altri gruppi nella nebbia',
  'ranks.allFogged': 'Ogni gruppo che hai raggiunto è nella nebbia.',
  'fruits.searchLabel': 'Cerca un frutto',
  'fruits.searchClear': 'Cancella la ricerca',
  'fruits.searchPlaceholder': 'Gom Gom, Rufy',
  'fruits.controls': 'Filtri',
  'fruits.searchOpen': 'Cerca',
  'fruits.view.legend': 'Raggruppa per',
  'fruits.view.type': 'Tipo',
  'fruits.view.saga': 'Saga',
  'fruits.view.faction': 'Fazione',
  'fruits.form.legend': 'Tipo di frutto',
  'fruits.form.all': 'Tutti',
  'fruits.shown': 'Risultati: {count} su {total} frutti visibili',
  'fruits.noMatch': 'Nessun frutto visibile corrisponde a “{query}”.',
  'fruits.plate': 'Gruppo {index}',
  'fruits.bandCount': '{count} frutti',
  'fruits.bandCountOne': '1 frutto',
  'fruits.lede.paramecia':
    'Frutti che danno a chi li mangia un potere specifico.',
  'fruits.lede.zoan': 'Frutti che permettono di trasformarsi in un animale.',
  'fruits.lede.logia': 'Frutti che permettono di diventare un elemento.',
  'fruits.foggedTitle': '{count} nella nebbia',
  'fruits.foggedTitleOne': '1 nella nebbia',
  'fruits.foggedHint':
    'I loro nomi sono nascosti, quindi la ricerca non li trova. Sposta avanti il segnalibro per vederli.',
  'fruits.foggedHintUnset':
    'I loro nomi sono nascosti, quindi la ricerca non li trova. Imposta il segnalibro per vederli.',
  'fruits.allOpen': 'Nessun frutto di questo tipo è nella nebbia.',
  'fruits.albumFailed': 'Caricamento dei frutti del diavolo non riuscito.',
  'fruits.albumRetry': 'Riprova',
  'fruits.marquee': '{saga}: {count} frutti finora',
  'fruits.marqueeOne': '{saga}: 1 frutto finora',
  'fruits.marqueeNone': 'Ancora nessun frutto nuovo in questa saga.',
  'fruits.marqueeLink': 'Vedi tutta la saga',
  'fruits.later': '{count} frutti delle saghe successive, nella nebbia',
  'fruits.laterOne': '1 frutto di una saga successiva, nella nebbia',
  'fruits.laterAllOpen':
    'Qui nessun frutto delle saghe successive è nella nebbia.',
  'fruits.noFaction': 'Ancora senza fazione',
  'fruits.noneFogged': 'Qui niente è nella nebbia.',
  'fruits.lastFruit.episode':
    'L’ultimo è stato il {name}, nell’episodio {threshold}.',
  'fruits.lastFruit.season': 'L’ultimo è stato il {name}, in {threshold}.',
  'fruits.lastFruit.chapter':
    'L’ultimo è stato il {name}, nel capitolo {threshold}.',
  'fruits.lastFruit.film': 'L’ultimo è stato il {name}, nel film {threshold}.',
  'fruits.lastFruit.book':
    'L’ultimo è stato il {name}, nel libro {book}, capitolo {chapter}.',
  'fruits.moreEaters': 'e altri {count} personaggi che l’hanno mangiato',
  'fruits.moreEatersOne': 'e un altro personaggio che l’ha mangiato',

  'fruit.opensAt.episode':
    'Nominato per la prima volta nell’episodio {threshold}',
  'fruit.opensAt.season': 'Nominato per la prima volta in {threshold}',
  'fruit.opensAt.chapter':
    'Nominato per la prima volta nel capitolo {threshold}',
  'fruit.opensAt.film': 'Nominato per la prima volta nel film {threshold}',
  'fruit.opensAt.book':
    'Nominato per la prima volta nel libro {book}, capitolo {chapter}',
  'fruit.foggedName': 'Un frutto nella nebbia',
  'fruit.foggedTitle': 'Un frutto nella nebbia | {series} | Zero Spoiler',
  'fruit.foggedDescription.episode':
    'Un frutto del diavolo di One Piece nominato per la prima volta nell’episodio {threshold}. Imposta il segnalibro per leggere la pagina.',
  'fruit.foggedDescription.season':
    'Un frutto del diavolo di One Piece nominato per la prima volta in {threshold}. Imposta il segnalibro per leggere la pagina.',
  'fruit.foggedDescription.chapter':
    'Un frutto del diavolo di One Piece nominato per la prima volta nel capitolo {threshold}. Imposta il segnalibro per leggere la pagina.',
  'fruit.foggedDescription.film':
    'Un frutto del diavolo di One Piece nominato per la prima volta nel film {threshold}. Imposta il segnalibro per leggere la pagina.',
  'fruit.foggedDescription.book':
    'Un frutto del diavolo di One Piece nominato per la prima volta nel libro {book}, capitolo {chapter}. Imposta il segnalibro per leggere la pagina.',
  'fruit.pageTitle': '{name} | {series} | Zero Spoiler',
  'fruit.back': 'Tutti i frutti del diavolo',
  'fruit.form': 'Tipo',
  'fruit.eatersTitle': 'Chi l’ha mangiato',
  'fruit.eatersLede':
    'I personaggi che hanno mangiato questo frutto. Ognuno resta nella nebbia finché non ci arrivi.',
  'fruit.eatersLoading': 'Caricamento dei personaggi…',
  'fruit.eatersNone': 'Nessun personaggio della wiki l’ha ancora mangiato.',
  'fruit.siblingsTitle': 'Altri frutti di questo tipo',
  'fruit.siblingsLede':
    'I frutti dello stesso tipo nominati subito prima e subito dopo questo.',
  'fruit.siblingsLoading': 'Caricamento dei frutti…',
  'fruit.siblingsNone': 'Non ci sono ancora altri frutti di questo tipo.',
  'fruit.looks': 'Disegni di questo frutto',
  'fruit.look.power': 'Potere',
  'fruit.look.real': 'Frutto vero',
  'fruit.look.awakening': 'Risveglio',
  'fruit.historyTitle': 'Storia',
  'fruit.historyLede': 'Cosa succede a questo frutto, fino al tuo segnalibro.',
  'fruit.history.named': 'Nominato per la prima volta nella {saga}',
  'fruit.history.eaten': '{name} lo mangia',
  'fruit.history.deceased': '{name} muore',
  'fruit.history.presumed-dead': '{name}: morte presunta',
  'fruit.sagaTitle': 'Altri frutti di questa saga',
  'fruit.sagaLede':
    'I frutti visibili nominati per la prima volta nella stessa saga, i più vicini a questo.',
  'fruit.notFoundTitle': 'Frutto non trovato',
  'fruit.notFoundBody':
    'A questo indirizzo non c’è nessun frutto. Li trovi tutti nella pagina Frutti del diavolo.',

  // `Zoo Zoo` and not `Zoan`: the names here are the Italian dub's, the same
  // rule that makes the captain Rufy and the clown Bagy, and the dub calls
  // that class of fruit Zoo Zoo. The other two classes the dub leaves as they
  // are, which is why they read the same as the English.
  'fruitForm.paramecia': 'Paramecia',
  'fruitForm.zoan': 'Zoo Zoo',
  'fruitForm.logia': 'Logia',

  'kind.ship': 'Nave',
  'kind.fruit': 'Frutto del diavolo',
}
