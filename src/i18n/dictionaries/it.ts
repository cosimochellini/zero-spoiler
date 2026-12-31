import type { Dictionary } from '~/i18n/types'

/**
 * The copy every series shares, in Italian. The `Dictionary` annotation is
 * load-bearing: drop a key that `en.ts` declares and `npm run typecheck`
 * fails.
 *
 * It is written in Italian, not translated from `en.ts`: each key means the
 * same thing in both, and the `tone-of-voice` skill in `.claude/skills` sets
 * the wording. See `en.ts` for why this is not called `it`.
 */
export const itDictionary: Dictionary = {
  'site.name': 'Zero Spoiler',
  'site.title': 'Zero Spoiler | La wiki di {series} senza spoiler',
  'hub.title': 'Zero Spoiler | Wiki senza spoiler',
  'hub.description':
    'Wiki senza spoiler, una per serie. Ogni serie ha il suo segnalibro, e le voci che vengono dopo restano nella nebbia.',
  'hub.headline': 'Wiki senza spoiler',
  'hub.lede':
    'Una wiki per ogni serie, ognuna con il suo segnalibro. Le voci dopo il segnalibro restano nella nebbia.',
  'hub.count': '{count} voci',
  'hub.countOpen': '{open} su {count} visibili',
  'hub.noBookmark': 'Nessun segnalibro',
  'hub.coming': 'In arrivo',
  'hub.request': 'Richiedi una nuova wiki',
  'hub.requestHint': 'Apre un modulo su GitHub',
  'hub.how': 'Come funziona',
  'hub.tour.title': 'Come funziona',
  'hub.tour.lede':
    'Scorri la pagina e lo schermo segue il testo. Puoi anche spostare il segnalibro a mano.',
  'hub.tour.bookmark.title': 'Un segnalibro per ogni serie',
  'hub.tour.bookmark.body':
    'Indichi l’ultimo episodio che hai visto o l’ultimo capitolo che hai letto. Ogni voce diventa visibile quando il segnalibro la raggiunge.',
  'hub.tour.fog.title': 'Il resto è nella nebbia',
  'hub.tour.fog.body':
    'Di una voce nella nebbia vedi solo da quale episodio diventa visibile. Oltre il segnalibro, le pagine della serie non ne contengono né il nome, né il disegno, né il testo.',
  'hub.tour.anyway.title': 'Mostra comunque',
  'hub.tour.anyway.body':
    'Nella pagina di una voce puoi aprirla a mano. Le altre restano nella nebbia e il segnalibro non si sposta.',
  'hub.tour.grows.title': 'Ogni voce segue il segnalibro',
  'hub.tour.grows.body':
    'Ruolo, affiliazione, taglia e disegno cambiano quando arrivi al cambiamento. Prima vedi la versione che conosci.',
  'hub.tour.groups.title': 'Ciurme e casate',
  'hub.tour.groups.body':
    'Anche ciurme, casate e fazioni seguono il segnalibro. Se qualcuno cambia schieramento, lo vedi quando arrivi a quell’episodio.',
  'hub.tour.bonds.title': 'Relazioni e Nen',
  'hub.tour.bonds.body':
    'Le relazioni tra i personaggi cambiano con il segnalibro. Le abilità Nen che non hai raggiunto restano nella nebbia.',
  'hub.tour.end': 'Scegli la tua serie',
  'hub.tour.screen': 'Anteprima di {series}',
  'hub.tour.past':
    'Altre {count} voci dopo l’episodio {last}, tutte nella nebbia',
  'hub.tour.anywayDone': 'Aperta a mano',
  'hub.tour.nen': 'Abilità Nen',
  'hub.tour.bondsOf': 'Relazioni di {name}',
  'seo.imageAlt':
    'La card di Zero Spoiler: un segnalibro, e le voci che lo seguono nella nebbia.',

  'nav.skip': 'Vai al contenuto',
  'nav.characters': 'Personaggi',
  'nav.places': 'Luoghi',
  'nav.label': 'Pagine',
  'nav.hub': 'Tutte le serie',

  'hero.headline': 'La wiki di {series} senza spoiler',
  'hero.setBookmark': 'Imposta il segnalibro',
  'hero.changeBookmark': 'Cambia segnalibro · {threshold}',

  'onboarding.dial': 'Punto della storia',
  'onboarding.unitEpisode': 'Episodio',
  'onboarding.unitChapter': 'Capitolo',
  'onboarding.unitFilm': 'Film',
  'onboarding.unitBook': 'Libro {book}, capitolo',
  'onboarding.here': 'Sono qui',
  'onboarding.further': 'Sono più avanti',
  'onboarding.start': 'Inizio ora · EP 1',
  'onboarding.cast': 'Personaggi',
  'onboarding.tryHint':
    'Apri una voce per vederne la pagina a questo punto. Il segnalibro non viene salvato.',

  'trial.episode':
    'Stai provando l’episodio {threshold}. Non viene salvato niente.',
  'trial.chapter':
    'Stai provando il capitolo {threshold}. Non viene salvato niente.',
  'trial.book':
    'Stai provando il libro {book}, capitolo {chapter}. Non viene salvato niente.',
  'trial.film': 'Stai provando il film {threshold}. Non viene salvato niente.',
  'trial.save': 'Salva questo punto',
  'trial.leave': 'Esci dalla prova',

  'visitor.record':
    'Vedi {name} alla prima apparizione ({at}). Il resto rimane nella nebbia.',
  'visitor.arc':
    'Vedi {name} com’era alla prima apparizione ({at}). Quello che vi compare per la prima volta è visibile fino all’episodio {episode} e al capitolo {chapter}. Il resto rimane nella nebbia.',
  'visitor.faction':
    'Vedi {name} alla prima apparizione ({at}). I membri sono visibili fino all’episodio {episode} e al capitolo {chapter}. Il resto rimane nella nebbia.',
  'visitor.list':
    'Senza segnalibro è visibile solo l’inizio della storia. Il resto rimane nella nebbia.',
  'visitor.listEmpty':
    'Senza segnalibro è visibile solo l’inizio della storia. Niente di questa pagina compare così presto, quindi è tutto nella nebbia.',

  'status.set': 'Segnalibro impostato: {point}.',
  'status.moved': 'Segnalibro spostato: {point}.',
  'status.cleared': 'Segnalibro cancellato.',
  'status.opened': 'Altre {count} voci sono visibili.',
  'status.openedOne': 'Un’altra voce è visibile.',
  'status.fogged': '{count} voci sono tornate nella nebbia.',
  'status.foggedOne': 'Una voce è tornata nella nebbia.',
  'status.undo': 'Annulla',

  'welcome.title': 'Cosa puoi fare ora',
  'welcome.lede':
    'Il segnalibro è salvato. Ogni pagina mostra quello che hai già raggiunto e tiene il resto nella nebbia.',
  'welcome.dismiss': 'Chiudi',

  'home.point.episode': 'Episodio {threshold}',
  'home.point.season': 'Stagione {season} · episodio {episode}',
  'home.point.chapter': 'Capitolo {threshold}',
  'home.point.film': 'Film {threshold}',
  'home.point.book': 'Libro {book}, capitolo {chapter}',
  'home.recent': 'Appena successo',
  'home.before': 'Poco prima',
  'home.noStories': 'Ancora nessuna storia.',
  'home.storyAt.episode': 'Episodio {threshold}',
  'home.storyAt.season': '{threshold}',
  'home.storyAt.chapter': 'Circa capitolo {threshold}',
  'home.storyAt.film': 'Circa film {threshold}',
  'home.storyAt.book': 'Circa libro {book}, capitolo {chapter}',
  'home.more': 'Altre storie',
  'home.cast': 'Chi conta adesso',
  'home.met': 'Appena incontrati',

  'mark.unset': 'Imposta episodio',
  'mark.unsetShort': 'EP ?',
  'mark.episode': 'EP {threshold}',
  'mark.season': '{threshold}',
  'mark.chapter': 'CH {threshold}',
  'mark.film': 'FILM {threshold}',
  'mark.book': 'L{book} · CH {chapter}',
  'mark.change': 'Cambia segnalibro ({threshold})',
  'mark.trial': 'In prova',
  'mark.trialHint': 'In prova {threshold}, non salvato',

  'dialog.title': 'A che punto sei?',
  'dialog.lede': 'Quello che viene dopo resta nella nebbia.',
  'dialog.modeLabel': 'Conta per',
  'dialog.modeEpisode': 'Episodio',
  'dialog.modeSeason': 'Stagione',
  'dialog.modeChapter': 'Capitolo',
  'dialog.modeFilm': 'Film',
  'dialog.modeBook': 'Libro',
  'dialog.episodeLabel': 'Ultimo episodio che hai visto',
  'dialog.chapterLabel': 'Ultimo capitolo che hai letto',
  'dialog.filmLabel': 'Ultimo film visto',
  'dialog.seasonLabel': 'Stagione',
  'dialog.seasonPlaceholder': 'Scegli una stagione',
  'dialog.seasonOption': 'Stagione {season} · episodi {first}–{last}',
  'dialog.seasonOptionOpen': 'Stagione {season} · dall’episodio {first} in poi',
  'dialog.seasonEpisodeLabel': 'Episodio della stagione',
  'dialog.bookLabel': 'Libro',
  'dialog.bookPlaceholder': 'Scegli un libro',
  'dialog.bookOption': 'Libro {book} · {count} capitoli',
  'dialog.bookChapterLabel': 'Capitolo del libro',
  'dialog.hint': 'Da 1 a {max}.',
  'dialog.errorEmpty': 'Inserisci un numero.',
  'dialog.errorRange': 'Inserisci un numero da 1 a {max}.',
  'dialog.errorSeason': 'Scegli prima una stagione.',
  'dialog.errorBook': 'Scegli prima un libro.',
  'dialog.decrease': 'Uno in meno',
  'dialog.increase': 'Uno in più',
  'dialog.save': 'Salva',
  'dialog.forget': 'Cancella il segnalibro',
  'dialog.cancel': 'Annulla',
  'dialog.loading': 'Caricamento…',
  'dialog.loadFailed':
    'Caricamento non riuscito. Controlla la connessione e riprova.',
  'dialog.retry': 'Riprova',
  'sync.pageTitle': 'Sincronizza i segnalibri | Zero Spoiler',

  'veil.locked.episode': 'Nella nebbia fino all’episodio {threshold}',
  'veil.locked.season': 'Nella nebbia fino a {threshold}',
  'veil.locked.chapter': 'Nella nebbia fino al capitolo {threshold}',
  'veil.locked.film': 'Nella nebbia fino al film {threshold}',
  'veil.locked.book': 'Nella nebbia fino al libro {book}, capitolo {chapter}',
  'veil.reveal': 'Mostra comunque',
  'veil.revealShort': 'Mostra',
  'veil.ask': 'Mostrare comunque?',
  'veil.confirm': 'Sì, mostra',
  'veil.revealing': 'Caricamento…',
  'veil.peekFailed': 'Caricamento non riuscito. Riprova.',
  'veil.entry': 'Voce nella nebbia',

  'fog.run': 'Altre {count} voci più avanti nella storia',
  'fog.runOne': 'Un’altra voce più avanti nella storia',
  'fog.next.episode': 'le prossime agli episodi {list}',
  'fog.next.season': 'le prossime a {list}',
  'fog.next.chapter': 'le prossime ai capitoli {list}',
  'fog.next.film': 'le prossime ai film {list}',
  'fog.next.book': 'le prossime {list}',
  'fog.nextOne.episode': 'la prossima all’episodio {list}',
  'fog.nextOne.season': 'la prossima a {list}',
  'fog.nextOne.chapter': 'la prossima al capitolo {list}',
  'fog.nextOne.film': 'la prossima al film {list}',
  'fog.nextOne.book': 'la prossima {list}',
  'fog.at.book': 'al libro {book}, capitolo {chapter}',

  'chart.opensAt.episode': 'Episodio {threshold}',
  'chart.opensAt.season': '{threshold}',
  'chart.opensAt.chapter': 'Capitolo {threshold}',
  'chart.opensAt.film': 'Film {threshold}',
  'chart.opensAt.book': 'Libro {book}, capitolo {chapter}',
  'chart.hereSet.episode': 'Sei qui · episodio {threshold}',
  'chart.hereSet.season': 'Sei qui · {threshold}',
  'chart.hereSet.chapter': 'Sei qui · capitolo {threshold}',
  'chart.hereSet.film': 'Sei qui · film {threshold}',
  'chart.hereSet.book': 'Sei qui · libro {book}, capitolo {chapter}',
  'chart.hereUnset': 'Nessun segnalibro · è tutto nella nebbia',
  'chart.title': 'Mappa dei luoghi',
  'chart.fog': '{count} tappe nella nebbia',
  'chart.fogOne': '1 tappa nella nebbia',
  'chart.peekOpen': 'Apri la scheda',
  'chart.peekClose': 'Chiudi',
  'chart.zoom': 'Zoom',
  'chart.zoomIn': 'Ingrandisci',
  'chart.zoomOut': 'Riduci',
  'chart.seeAll': 'Vedi tutto',
  'chart.zoomHint':
    'Ctrl o ⌘ con la rotellina per ingrandire, trascina per spostarti.',

  'faq.bookmarkQ': 'Dove viene salvato il segnalibro?',
  'faq.peekQ': 'Posso vedere una voce nascosta?',
  'faq.peekA':
    'Sì. Nella pagina della voce premi “Mostra comunque”. Gli elenchi raccolgono le voci nella nebbia in un solo blocco, senza un pulsante per ciascuna. La scelta non viene salvata e le altre voci restano nella nebbia.',

  'legal.title': 'Note legali',
  'legal.pageTitle': 'Note legali | Zero Spoiler',
  'legal.description':
    'Avviso sul progetto non ufficiale, contatti per i diritti, privacy e cookie, fonti e licenze.',

  'footer.lead':
    'Una wiki di {series} che nasconde quello che viene dopo il tuo segnalibro.',
  'footer.colophon':
    'Tutti i disegni sono fatti per questo sito e non ci sono immagini ufficiali. Il segnalibro viene salvato in un cookie su questo dispositivo e, se colleghi altri dispositivi, in un record condiviso.',

  'footer.unofficial':
    'Progetto amatoriale non ufficiale, non approvato dai titolari dei diritti di {series}.',
  'footer.sharedLead':
    'Wiki che nascondono quello che viene dopo il tuo segnalibro.',
  'footer.sharedColophon':
    'Tutti i disegni sono fatti per questo sito e non ci sono immagini ufficiali. I segnalibri vengono salvati in cookie su questo dispositivo, uno per ogni serie, e, se colleghi altri dispositivi, in un record condiviso.',
  'footer.sharedUnofficial':
    'Progetto amatoriale non ufficiale, non approvato dai titolari dei diritti delle serie.',
  'footer.openSource': 'Zero Spoiler è open source: se ti è utile,',
  'footer.star': 'lascia una stella su GitHub',

  'report.question': 'Qualcosa non torna in questa pagina?',
  'report.link': 'Segnalalo su GitHub',

  'characters.title': 'Personaggi',
  'characters.searchLabel': 'Cerca un personaggio',
  'characters.searchClear': 'Cancella la ricerca',
  'characters.searchOpen': 'Cerca',
  'characters.shown': 'Risultati: {count} su {total} personaggi visibili',
  'characters.noMatch': 'Nessun personaggio visibile corrisponde alla ricerca.',
  'characters.foggedTitle': '{count} nella nebbia',
  'characters.foggedHint':
    'I loro nomi sono nascosti, quindi la ricerca non li trova. Sposta avanti il segnalibro per vederli.',
  'characters.foggedHintUnset':
    'I loro nomi sono nascosti, quindi la ricerca non li trova. Imposta il segnalibro per vederli.',
  'characters.foggedTitleOne': '1 nella nebbia',
  'characters.allOpen': 'Non c’è niente nella nebbia: vedi tutti i personaggi.',
  'characters.pageTitle': 'Personaggi | {series} | Zero Spoiler',
  'characters.pageDescription':
    'I personaggi di {series}, ognuno nascosto fino al punto della storia in cui compare per la prima volta.',
  'characters.featuredTitle': 'Personaggi principali',
  'characters.bookTitle': 'Tutti i personaggi',
  'characters.loading': 'Caricamento dei personaggi…',
  'characters.sectionOpensAt.episode': 'Dall’episodio {threshold}',
  'characters.sectionOpensAt.season': 'Da {threshold}',
  'characters.sectionOpensAt.chapter': 'Dal capitolo {threshold}',
  'characters.sectionOpensAt.film': 'Dal film {threshold}',
  'characters.sectionOpensAt.book': 'Dal libro {book}, capitolo {chapter}',
  'characters.sectionCount': '{count} personaggi',
  'characters.sectionCountOne': '1 personaggio',

  'character.opensAt.episode':
    'Compare per la prima volta nell’episodio {threshold}',
  'character.opensAt.season': 'Compare per la prima volta in {threshold}',
  'character.opensAt.chapter':
    'Compare per la prima volta nel capitolo {threshold}',
  'character.opensAt.film': 'Compare per la prima volta nel film {threshold}',
  'character.opensAt.book':
    'Compare per la prima volta nel libro {book}, capitolo {chapter}',
  'character.foggedName': 'Un personaggio nella nebbia',
  'character.foggedTitle':
    'Un personaggio nella nebbia | {series} | Zero Spoiler',
  'character.foggedDescription.episode':
    'Un personaggio di {series} che compare per la prima volta nell’episodio {threshold}. Imposta il segnalibro per leggere la pagina.',
  'character.foggedDescription.season':
    'Un personaggio di {series} che compare per la prima volta in {threshold}. Imposta il segnalibro per leggere la pagina.',
  'character.foggedDescription.chapter':
    'Un personaggio di {series} che compare per la prima volta nel capitolo {threshold}. Imposta il segnalibro per leggere la pagina.',
  'character.foggedDescription.film':
    'Un personaggio di {series} che compare per la prima volta nel film {threshold}. Imposta il segnalibro per leggere la pagina.',
  'character.foggedDescription.book':
    'Un personaggio di {series} che compare per la prima volta nel libro {book}, capitolo {chapter}. Imposta il segnalibro per leggere la pagina.',
  'character.pageTitle': '{name} | {series} | Zero Spoiler',
  'character.back': 'Tutti i personaggi',
  'character.relationshipHistoryFor': 'Storia del legame con {name}',
  'character.relationshipHistory': 'Storia del legame',
  'character.relationshipAt.episode': 'Visibile dall’episodio {threshold}',
  'character.relationshipAt.chapter': 'Visibile dal capitolo {threshold}',
  'character.relationshipAt.film': 'Visibile dal film {threshold}',
  'character.relationshipAt.book':
    'Visibile dal libro {book}, capitolo {chapter}',
  'character.relationshipAt.season': 'Visibile da {threshold}',
  'character.relationshipsTitle': 'Relazioni',
  'character.relationshipsLede':
    'I legami importanti del personaggio fino al tuo segnalibro.',
  'character.status': 'Stato',
  'character.epithet': 'Epiteto',
  'character.affiliation': 'Affiliazione',
  'character.origin': 'Origine',
  'character.factsLabel': 'Fatti fino al tuo segnalibro',
  'character.chronicleTitle': 'La storia finora',
  'character.chronicleMore': 'Mostra altre storie',
  'character.chronicleMoreError':
    'Caricamento delle altre storie non riuscito. Riprova.',

  'debut.title': 'Prima apparizione',
  'debut.lede.episode':
    'La storia fino all’episodio {threshold}, in cui questa voce compare per la prima volta.',
  'debut.lede.season':
    'La storia fino a {threshold}, in cui questa voce compare per la prima volta.',
  'debut.lede.chapter':
    'La storia fino al capitolo {threshold}, in cui questa voce compare per la prima volta.',
  'debut.lede.film':
    'La storia fino al film {threshold}, in cui questa voce compare per la prima volta.',
  'debut.lede.book':
    'La storia fino al libro {book}, capitolo {chapter}, in cui questa voce compare per la prima volta.',
  'debut.namedTitle': 'Nominato per la prima volta',
  'debut.namedLede.episode':
    'La storia fino all’episodio {threshold}, in cui questo frutto viene nominato per la prima volta.',
  'debut.namedLede.season':
    'La storia fino a {threshold}, in cui questo frutto viene nominato per la prima volta.',
  'debut.namedLede.chapter':
    'La storia fino al capitolo {threshold}, in cui questo frutto viene nominato per la prima volta.',
  'debut.namedLede.film':
    'La storia fino al film {threshold}, in cui questo frutto viene nominato per la prima volta.',
  'debut.namedLede.book':
    'La storia fino al libro {book}, capitolo {chapter}, in cui questo frutto viene nominato per la prima volta.',
  'debut.label': 'Dati della prima apparizione',
  'debut.place': 'Luogo',
  'debut.more': 'e altri {count}',
  'debut.moreOne': 'e un altro',

  'notFound.title': 'Pagina non trovata',
  'notFound.body': 'A questo indirizzo non c’è nessuna pagina.',
  'notFound.pageTitle': 'Pagina non trovata | Zero Spoiler',
  'error.title': 'Qualcosa è andato storto',
  'error.body': 'Non è stato possibile caricare questa pagina.',

  'character.notFoundTitle': 'Personaggio non trovato',
  'character.notFoundBody':
    'A questo indirizzo non c’è nessun personaggio. Li trovi tutti nella pagina Personaggi.',

  'places.title': 'Luoghi',
  'places.pageTitle': 'Luoghi | {series} | Zero Spoiler',
  'places.foggedName': 'Un luogo nella nebbia',
  'places.foggedDescription.episode':
    'Un luogo di {series} che compare per la prima volta nell’episodio {threshold}. Imposta il segnalibro per leggerne la voce.',
  'places.foggedDescription.season':
    'Un luogo di {series} che compare per la prima volta in {threshold}. Imposta il segnalibro per leggerne la voce.',
  'places.foggedDescription.chapter':
    'Un luogo di {series} che compare per la prima volta nel capitolo {threshold}. Imposta il segnalibro per leggerne la voce.',
  'places.foggedDescription.film':
    'Un luogo di {series} che compare per la prima volta nel film {threshold}. Imposta il segnalibro per leggerne la voce.',
  'places.foggedDescription.book':
    'Un luogo di {series} che compare per la prima volta nel libro {book}, capitolo {chapter}. Imposta il segnalibro per leggerne la voce.',
  'places.firstSeen.episode':
    'Compare per la prima volta nell’episodio {threshold}',
  'places.firstSeen.season': 'Compare per la prima volta in {threshold}',
  'places.firstSeen.chapter':
    'Compare per la prima volta nel capitolo {threshold}',
  'places.firstSeen.film': 'Compare per la prima volta nel film {threshold}',
  'places.firstSeen.book':
    'Compare per la prima volta nel libro {book}, capitolo {chapter}',
  'places.form': 'Tipo',
  'places.landmark': 'Punto di riferimento',
  'places.filedHere': 'Collegati a questo luogo',
  'places.searchLabel': 'Cerca un luogo',
  'places.searchPlaceholder': 'Nome di un luogo',
  'places.searchClear': 'Cancella la ricerca',
  'places.searchOpen': 'Cerca',
  'places.controls': 'Filtri',
  'places.shown': 'Risultati: {count} su {total} luoghi visibili',
  'places.noMatch': 'Nessun luogo visibile corrisponde a “{query}”.',
  'places.noneShown': 'Nessun luogo visibile corrisponde a questi filtri.',
  'places.showAll': 'Mostra tutti',
  'places.allForms': 'Tutti i tipi',
  'places.groupCount': '{count} luoghi',
  'places.groupCountOne': '1 luogo',

  'place.pageTitle': '{name} | {series} | Zero Spoiler',
  'place.foggedTitle': 'Un luogo nella nebbia | {series} | Zero Spoiler',
  'place.back': 'Tutti i luoghi',
  'place.mapTitle': 'Sulla mappa',
  'place.mapLede':
    'Dove si colloca questo luogo nella storia, con le tappe subito prima e subito dopo.',
  'place.nativesTitle': 'Vengono da qui',
  'place.visitsTitle': 'Ritorni',
  'place.drawingsTitle': 'Come cambia il disegno',
  'place.drawingsLede':
    'Ogni disegno di questo luogo fino al tuo segnalibro, dal più vecchio.',
  'place.notFoundTitle': 'Luogo non trovato',
  'place.notFoundBody':
    'A questo indirizzo non c’è nessun luogo. Li trovi tutti nella pagina Luoghi.',

  'arcs.here': 'Sei qui',

  'arc.opensAt.episode': 'Comincia nell’episodio {threshold}',
  'arc.opensAt.season': 'Comincia in {threshold}',
  'arc.opensAt.chapter': 'Comincia nel capitolo {threshold}',
  'arc.opensAt.film': 'Comincia nel film {threshold}',
  'arc.opensAt.book': 'Comincia nel libro {book}, capitolo {chapter}',
  'faction.opensAt.episode':
    'Nominata per la prima volta nell’episodio {threshold}',
  'faction.opensAt.season': 'Nominata per la prima volta in {threshold}',
  'faction.opensAt.chapter':
    'Nominata per la prima volta nel capitolo {threshold}',
  'faction.opensAt.film': 'Nominata per la prima volta nel film {threshold}',
  'faction.opensAt.book':
    'Nominata per la prima volta nel libro {book}, capitolo {chapter}',
  'faction.member': 'Membro',
  'faction.members': 'Membri',
  'faction.formerMember': 'Ex membro',
  'faction.formerMembers': 'Ex membri',
  'arc.debuts': 'Prime apparizioni',
  'arc.stories': 'Storie',
  'arc.story': 'Storia',
  'arc.span.episode': 'Episodi',
  'arc.span.season': 'Episodi',
  'arc.span.chapter': 'Capitoli',
  'arc.span.film': 'Film',
  'arc.spanFrom.episode': 'Dall’episodio',
  'arc.spanFrom.season': 'Da',
  'arc.spanFrom.chapter': 'Dal capitolo',
  'arc.spanFrom.film': 'Dal film',

  'form.village': 'Villaggio',
  'form.town': 'Cittadina',
  'form.restaurant': 'Ristorante galleggiante',
  'form.island': 'Isola',
  'form.region': 'Regione',
  'form.city': 'Città',
  'form.archipelago': 'Arcipelago',
  'form.sea': 'Tratto di mare',
  'form.ship': 'Nave',
  'form.prison': 'Prigione',
  'form.fortress': 'Fortezza',

  'status.alive': 'In vita',
  'status.deceased': 'Morte confermata',
  'status.presumed-dead': 'Morte presunta',
  'status.captured': 'In cattività',
  'status.imprisoned': 'In prigione',
  'status.missing': 'Irreperibile',
  'status.unknown': 'Sorte ignota',

  'kind.character': 'Personaggio',
  'kind.place': 'Luogo',

  'locale.label': 'Lingua',
  'locale.it': 'Italiano',
  'locale.en': 'English',
}
