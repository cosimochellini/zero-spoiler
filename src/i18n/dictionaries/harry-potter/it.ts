import type { SeriesWords } from '~/i18n/types'

/**
 * Harry Potter's own copy, in Italian, typed against `./en.ts`. Names follow
 * the Italian dub of the films, not the show's.
 */
export const harryPotterIt: SeriesWords<'harry-potter'> = {
  'characters.bookLede':
    'Tutti i personaggi della wiki, divisi per la storia in cui compaiono per la prima volta.',
  // Blank: the wiki files two stories so far, and the dialog would name the last
  // for every number past it. The line keeps its height.
  'dialog.saga': '',
  'onboarding.arcs': 'Storie',
  'characters.sectionFogged': 'Storia nella nebbia',
  'characters.searchPlaceholder': 'Hagrid',
  'kind.arc': 'Storia',
  'kind.faction': 'Casa',
  'factions.title': 'Case',
  'factions.pageTitle': 'Case | {series} | Zero Spoiler',
  'factions.pageDescription':
    'Le case della scuola e i personaggi di ognuna. Ogni casa è nascosta fino al capitolo, al film o all’episodio che la nomina.',
  'factions.count':
    '{count} case. Ognuna si apre al capitolo, al film o all’episodio che la nomina.',
  'factions.countOne':
    '1 casa. Si apre al capitolo, al film o all’episodio che la nomina.',
  'faction.foggedName': 'Una casa nella nebbia',
  'faction.foggedTitle': 'Una casa nella nebbia | {series} | Zero Spoiler',
  'faction.foggedDescription.episode':
    'Una casa di {series} nominata per la prima volta nell’episodio {threshold}. Imposta il segnalibro per leggere la pagina.',
  'faction.foggedDescription.season':
    'Una casa di {series} nominata per la prima volta in {threshold}. Imposta il segnalibro per leggere la pagina.',
  'faction.foggedDescription.chapter':
    'Una casa di {series} nominata per la prima volta nel capitolo {threshold}. Imposta il segnalibro per leggere la pagina.',
  'faction.foggedDescription.film':
    'Una casa di {series} nominata per la prima volta nel film {threshold}. Imposta il segnalibro per leggere la pagina.',
  'faction.foggedDescription.book':
    'Una casa di {series} nominata per la prima volta nel libro {book}, capitolo {chapter}. Imposta il segnalibro per leggere la pagina.',
  'faction.back': 'Tutte le case',
  'faction.pageTitle': '{name} | Case | {series} | Zero Spoiler',
  'faction.notFoundTitle': 'Casa non trovata',
  'faction.notFoundBody':
    'A questo indirizzo non c’è nessuna casa. Le trovi tutte nella pagina Case.',
  'faction.nobody': 'Nessun membro da mostrare a questo punto della storia.',
  'arcs.title': 'Storie',
  'arcs.pageTitle': 'Storie | {series} | Zero Spoiler',
  'arcs.pageDescription':
    'Le storie di Harry Potter in ordine, con i personaggi e i luoghi che compaiono per la prima volta in ognuna.',
  'arcs.count': '{count} storie, in ordine. Ognuna si apre dove comincia.',
  'arcs.countOne': '1 storia. Si apre dove comincia.',
  'arc.foggedName': 'Una storia nella nebbia',
  'arc.foggedTitle': 'Una storia nella nebbia | {series} | Zero Spoiler',
  'arc.foggedDescription.episode':
    'Una storia di {series} che comincia nell’episodio {threshold}. Imposta il segnalibro per leggere la pagina.',
  'arc.foggedDescription.season':
    'Una storia di {series} che comincia in {threshold}. Imposta il segnalibro per leggere la pagina.',
  'arc.foggedDescription.chapter':
    'Una storia di {series} che comincia nel capitolo {threshold}. Imposta il segnalibro per leggere la pagina.',
  'arc.foggedDescription.film':
    'Una storia di {series} che comincia nel film {threshold}. Imposta il segnalibro per leggere la pagina.',
  'arc.foggedDescription.book':
    'Una storia di {series} che comincia nel libro {book}, capitolo {chapter}. Imposta il segnalibro per leggere la pagina.',
  'arc.back': 'Tutte le storie',
  'home.arcLink': 'Pagina della storia',
  'arc.notFoundTitle': 'Storia non trovata',
  'arc.pageTitle': '{name} | {series} | Zero Spoiler',
  'arc.notFoundBody':
    'A questo indirizzo non c’è nessuna storia. Le trovi tutte nella pagina Storie.',
  'debut.also': 'Altre prime apparizioni di questa storia',
  'places.allSagas': 'Tutte le storie',
  'places.arc': 'Storia',
  'places.saga': 'Storia',
  'chart.seeSaga': 'La tua storia',
  'place.order': 'Luogo {index} di {total}',
  'characters.count':
    '{count} personaggi, nell’ordine in cui compaiono. Quelli nella nebbia non compaiono nei risultati della ricerca.',
  'characters.featuredLede': 'I personaggi chiave della storia.',
  'character.chronicleLede':
    'Le sue vicende fino al tuo segnalibro, dalla più recente. Ogni parte inizia dal capitolo, dal film o dall’episodio in cui avviene.',
  'credits.coverage':
    'Per Harry Potter non c’è ancora una verifica documentata delle fonti, quindi nessuno dei riferimenti qui sotto lo riguarda. I numeri di capitolo, film ed episodio sono confrontati con la Harry Potter Wiki, i nomi italiani con Wikipedia in italiano.',
  'credits.otherTerms':
    'I fatti e le citazioni presi da una fonte non autorizzano a copiarne testi, immagini o un’intera raccolta. I titoli ufficiali e il materiale di Harry Potter non vengono offerti come contenuti di proprietà del progetto.',
  'credits.source.wiki-en':
    'Contributori della Harry Potter Wiki: revisione della fonte',
  'credits.source.wiki-it':
    'Contributori di Wikipedia in italiano: revisione della fonte',
  'credits.wikiEn': 'Harry Potter Wiki',
  'credits.wikiIt': 'Wikipedia in italiano',
  'credits.wikiTerms':
    'La Harry Potter Wiki dichiara CC BY-SA 3.0 Unported come licenza predefinita dei testi della comunità, Wikipedia in italiano CC BY-SA 4.0. Eccezioni, materiali importati e immagini possono avere condizioni diverse. Entrambe consentono di attribuire gli autori tramite collegamenti agli articoli a cui hanno contribuito.',
  'faq.animeA':
    'Tutti e tre. Puoi contare per libro e capitolo, per film o per stagione ed episodio. Un film conta quando hai finito di vederlo. Una voce che i tuoi libri, i tuoi film o i tuoi episodi non hanno raccontato resta nascosta, anche se un’altra versione l’ha già raccontata. Quando il punto esatto è incerto si usa quello più avanti, così è più facile che una voce si apra tardi che presto.',
  'faq.animeQ': 'Libri, film o serie?',
  'faq.bookmarkA':
    'In un cookie su questo dispositivo e, se colleghi altri dispositivi da “Altri dispositivi?”, in un record che condividono. Il server lo legge prima di generare la pagina, quindi le voci dopo il segnalibro non sono nella pagina che ricevi. Senza segnalibro, questa pagina contiene la prima storia per il cursore e niente dopo. Non serve un account e non c’è nessun tracciamento.',
  'legal.credits':
    'Harry Potter è una serie di libri di J. K. Rowling, da cui sono tratti i film della Warner Bros. e una serie HBO. I personaggi, i nomi e i segni distintivi di Harry Potter sono © e ™ Warner Bros. Entertainment Inc. Tutti i diritti riservati.',
  'onboarding.lede':
    'Sposta il cursore lungo la prima storia. Le voci fino a quel punto sono visibili, quelle dopo restano nella nebbia. Quando imposti il segnalibro, ogni pagina della wiki funziona così.',
  'onboarding.places': 'Luoghi',
  'onboarding.tailTitle': 'Dopo la prima storia',
  'places.count':
    '{count} luoghi, raggruppati per regione. Ognuno si apre al capitolo, al film o all’episodio che lo nomina.',
  'places.pageDescription':
    'I luoghi di Harry Potter, raggruppati per regione, ognuno nascosto fino al capitolo, al film o all’episodio che lo nomina.',
  'site.description':
    'Una wiki di Harry Potter che nasconde personaggi e luoghi che non hai ancora raggiunto. Indica il capitolo, il film o l’episodio a cui sei e leggi fino a lì.',
}
