import type { SeriesWords } from '~/i18n/types'

/**
 * Game of Thrones' own copy, in Italian, typed against `./en.ts`. Names
 * follow the Italian dub, as Italian Wikipedia gives them; a fact of the
 * books alone, the Mondadori translation.
 */
export const gameOfThronesIt: SeriesWords<'game-of-thrones'> = {
  'characters.bookLede':
    'Tutti i personaggi della wiki, divisi per la stagione in cui compaiono per la prima volta.',
  // Blank: the dialog names the last heading at or below the number, and
  // only the seasons with records have one, so every number past the last
  // of them would read its name (#856); a chapter would read a season's
  // name too (#1456). The line keeps its height.
  'dialog.saga': '',
  'onboarding.arcs': 'Stagioni',
  'characters.sectionFogged': 'Stagione nella nebbia',
  'characters.searchPlaceholder': 'Waymar Royce',
  'kind.arc': 'Stagione',
  // The factions' index and a faction's own page (#2005, #2032).
  'kind.faction': 'Fazione',
  'factions.title': 'Fazioni',
  'factions.pageTitle': 'Fazioni | {series} | Zero Spoiler',
  'factions.pageDescription':
    'Le casate del Trono di Spade e altri gruppi, come i Guardiani della notte. Ogni fazione è nascosta fino all’episodio o al capitolo che la nomina.',
  'factions.count':
    '{count} tra casate e altri gruppi. Ogni fazione si apre all’episodio o al capitolo che la nomina.',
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
  // The arcs' index and an arc's own page (#1997), in the series' words.
  'arcs.title': 'Stagioni',
  'arcs.pageTitle': 'Stagioni | {series} | Zero Spoiler',
  'arcs.pageDescription':
    'Le stagioni del Trono di Spade in ordine, con i personaggi e i luoghi che compaiono per la prima volta in ognuna. Ogni stagione è nascosta fino all’episodio in cui comincia.',
  'arcs.count':
    '{count} stagioni della serie, in ordine. Ognuna si apre all’episodio in cui comincia.',
  'arcs.countOne':
    '1 stagione della serie. Si apre all’episodio in cui comincia.',
  'arc.foggedName': 'Una stagione nella nebbia',
  'arc.foggedTitle': 'Una stagione nella nebbia | {series} | Zero Spoiler',
  'arc.foggedDescription.episode':
    'Una stagione di {series} che comincia nell’episodio {threshold}. Imposta il segnalibro per leggere la pagina.',
  'arc.foggedDescription.season':
    'Una stagione di {series} che comincia in {threshold}. Imposta il segnalibro per leggere la pagina.',
  'arc.foggedDescription.chapter':
    'Una stagione di {series} che comincia nel capitolo {threshold}. Imposta il segnalibro per leggere la pagina.',
  'arc.foggedDescription.film':
    'Una stagione di {series} che comincia nel film {threshold}. Imposta il segnalibro per leggere la pagina.',
  'arc.foggedDescription.book':
    'Una stagione di {series} che comincia nel libro {book}, capitolo {chapter}. Imposta il segnalibro per leggere la pagina.',
  'arc.back': 'Tutte le stagioni',
  // The home's link to the page of the arc the reader is in (#2003).
  'home.arcLink': 'Pagina della stagione',
  'showEnd.note': 'Hai raggiunto la fine della serie.',
  'arc.notFoundTitle': 'Stagione non trovata',
  'arc.pageTitle': '{name} | {series} | Zero Spoiler',
  'arc.notFoundBody':
    'A questo indirizzo non c’è nessuna stagione. Le trovi tutte nella pagina Stagioni.',
  'debut.also': 'Altre prime apparizioni di questa stagione',
  'places.allSagas': 'Tutte le stagioni',
  'places.arc': 'Stagione',
  'places.saga': 'Stagione',
  'chart.seeSaga': 'La tua stagione',
  'place.order': 'Luogo {index} di {total}',
  'place.mapAround':
    'Dove si trova questo luogo, con le regioni e i luoghi intorno fino al tuo segnalibro.',
  'chart.fogPlaces': '{count} luoghi nella nebbia',
  'chart.fogPlacesOne': '1 luogo nella nebbia',
  // The world map names regions alone, each a link to its own page, which
  // names its places (#1921).
  'chart.regionOpen': '{name}, mappa della regione',
  'region.pageTitle': '{name} | {series} | Zero Spoiler',
  'region.pageDescription':
    '{name}: la mappa della regione e i luoghi fino al tuo segnalibro.',
  // La pagina delle cariche (#2505), con le parole di One Piece e di Hunter
  // x Hunter, prima l'episodio come nel resto di questo testo.
  'nav.ranks': 'Cariche',
  'character.ranks': 'Cariche',
  'ranks.title': 'Le cariche del mondo',
  'ranks.lede':
    'Le cariche di ogni gruppo che hai raggiunto e chi le ricopre al punto del tuo segnalibro.',
  'ranks.pageTitle': 'Le cariche del mondo | {series} | Zero Spoiler',
  'ranks.pageDescription':
    'Chi ricopre ogni carica nel mondo del Trono di Spade, ognuno nascosto fino all’episodio o al capitolo che lo nomina.',
  'ranks.none':
    'Niente di questa pagina è visibile al punto del tuo segnalibro.',
  'ranks.vacant': 'Vacante',
  'ranks.unknown': 'Nella nebbia',
  'ranks.ended': 'Questo gruppo è stato sciolto.',
  'ranks.fogged': 'Altri gruppi nella nebbia',
  'ranks.allFogged': 'Ogni gruppo che hai raggiunto è nella nebbia.',
  'ranks.faction': 'Chi ricopre le sue cariche',
  'characters.count':
    '{count} personaggi, nell’ordine in cui compaiono nella serie. Quelli nella nebbia non compaiono nei risultati della ricerca.',
  'characters.featuredLede': 'I personaggi chiave della storia.',
  'character.chronicleLede':
    'Le sue vicende fino al tuo segnalibro, dalla più recente. Ogni parte inizia dall’episodio o dal capitolo in cui avviene.',
  'credits.coverage':
    'Per il Trono di Spade non c’è ancora una verifica documentata delle fonti, quindi nessuno dei riferimenti qui sotto lo riguarda. I numeri di capitolo sono confrontati con A Wiki of Ice and Fire, quelli di episodio con la Game of Thrones Wiki, i nomi italiani con Wikipedia in italiano.',
  'credits.otherTerms':
    'I fatti e le citazioni presi da una fonte non autorizzano a copiarne testi, immagini o un’intera raccolta. I titoli ufficiali e il materiale del Trono di Spade non vengono offerti come contenuti di proprietà del progetto.',
  'credits.source.wiki-en':
    'Contributori di A Wiki of Ice and Fire: revisione della fonte',
  'credits.source.wiki-it':
    'Contributori di Wikipedia in italiano: revisione della fonte',
  'credits.wikiEn': 'A Wiki of Ice and Fire',
  'credits.wikiIt': 'Wikipedia in italiano',
  'credits.wikiShow': 'Game of Thrones Wiki',
  'credits.wikiTerms':
    'A Wiki of Ice and Fire e la Game of Thrones Wiki dichiarano CC BY-SA 3.0 Unported come licenza predefinita dei testi della comunità, Wikipedia in italiano CC BY-SA 4.0. Eccezioni, materiali importati e immagini possono avere condizioni diverse. Tutte e tre consentono di attribuire gli autori tramite collegamenti agli articoli a cui hanno contribuito.',
  'faq.animeA':
    'Tutti e due. Puoi contare per episodio della serie, per stagione ed episodio o per libro e capitolo. Ogni voce ha un numero di episodio e uno di capitolo. Una voce che compare solo in uno dei due resta nascosta a chi conta con l’altro. Quando il punto esatto è incerto si usa quello più avanti, così è più facile che una voce si apra tardi che presto.',
  'faq.animeQ': 'Serie o libri?',
  'faq.bookmarkA':
    'In un cookie su questo dispositivo e, se colleghi altri dispositivi da “Altri dispositivi?”, in un record che condividono. Il server lo legge prima di generare la pagina, quindi le voci dopo il segnalibro non sono nella pagina che ricevi. Senza segnalibro, questa pagina contiene la prima stagione e il primo libro per il cursore e niente dopo. Non serve un account e non c’è nessun tracciamento.',
  'legal.credits':
    'Il Trono di Spade (Game of Thrones) è una serie HBO tratta dalle Cronache del ghiaccio e del fuoco di George R. R. Martin. © Home Box Office, Inc. Tutti i diritti riservati.',
  'onboarding.lede':
    'Sposta il cursore lungo la prima stagione e il primo libro. Le voci fino a quel punto sono visibili, quelle dopo restano nella nebbia. Quando imposti il segnalibro, ogni pagina della wiki funziona così.',
  'onboarding.places': 'Luoghi',
  'onboarding.tailTitle': 'Dopo la prima stagione',
  'places.count':
    '{count} luoghi, raggruppati per regione. Ognuno si apre all’episodio in cui compare per la prima volta.',
  'places.pageDescription':
    'I luoghi del Trono di Spade, raggruppati per regione, ognuno nascosto fino all’episodio in cui compare per la prima volta.',
  'site.description':
    'Una wiki del Trono di Spade che nasconde personaggi e luoghi oltre l’ultimo episodio visto o l’ultimo capitolo letto.',
}
