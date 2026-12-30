import type { SeriesWords } from '~/i18n/types'

/**
 * Hunter x Hunter's own copy, in Italian, typed against `./en.ts`. Names
 * follow the 2011 Italian dub, as Italian Wikipedia gives them.
 */
export const hunterXHunterIt: SeriesWords<'hunter-x-hunter'> = {
  // The categories as Italian Wikipedia names them, the names the chronicles
  // already use.
  'character.nen': 'Tipo di Nen',
  'nen.conjurer': 'Materializzazione',
  'nen.emitter': 'Emissione',
  'nen.enhancer': 'Potenziamento',
  'nen.manipulator': 'Manipolazione',
  'nen.specialist': 'Specializzazione',
  'nen.transmuter': 'Trasformazione',
  'nen.unknown': 'Non ancora noto',
  // Le abilità Nen (#923). Nessun nome di abilità: arrivano con i loro record.
  'nav.abilities': 'Abilità',
  'kind.ability': 'Abilità',
  'character.abilities': 'Abilità',
  'abilities.title': 'Abilità Nen',
  'abilities.count':
    '{count} abilità Nen, divise per tipo di Nen e nell’ordine in cui la storia le mostra. Quelle nella nebbia non compaiono nei risultati della ricerca.',
  'abilities.countOne':
    '1 abilità Nen, divisa per tipo di Nen. Quelle nella nebbia non compaiono nei risultati della ricerca.',
  'abilities.pageTitle': 'Abilità Nen | {series} | Zero Spoiler',
  'abilities.pageDescription':
    'Le abilità Nen di Hunter x Hunter, divise per tipo di Nen, ognuna nascosta fino all’episodio in cui viene mostrata per la prima volta.',
  'abilities.searchLabel': 'Cerca un’abilità',
  'abilities.searchClear': 'Cancella la ricerca',
  'abilities.searchPlaceholder': 'Abilità o personaggio',
  'abilities.searchOpen': 'Cerca',
  'abilities.controls': 'Filtri',
  'abilities.typeLegend': 'Tipo di Nen',
  'abilities.all': 'Tutte',
  'abilities.shown': 'Risultati: {count} su {total} abilità visibili',
  'abilities.noMatch': 'Nessuna abilità visibile corrisponde a “{query}”.',
  'abilities.noType': 'Tipo non rivelato',
  'abilities.noTypeLede':
    'Abilità che la storia mostra prima di dirne il tipo di Nen.',
  'abilities.bandCount': '{count} abilità',
  'abilities.bandCountOne': '1 abilità',
  'abilities.foggedTitle': '{count} nella nebbia',
  'abilities.foggedTitleOne': '1 nella nebbia',
  'abilities.foggedHint':
    'I loro nomi e i tipi di Nen sono nascosti, quindi la ricerca non le trova. Sposta avanti il segnalibro per vederle.',
  'abilities.foggedHintUnset':
    'I loro nomi e i tipi di Nen sono nascosti, quindi la ricerca non le trova. Imposta il segnalibro per vederle.',
  'abilities.allOpen': 'Nessuna abilità è nella nebbia.',
  'abilities.moreUsers': 'e altri {count} personaggi che la usano',
  'abilities.moreUsersOne': 'e un altro personaggio che la usa',
  // La pagina delle cariche (#1441), con le parole di One Piece.
  'nav.ranks': 'Cariche',
  'character.ranks': 'Cariche',
  'ranks.title': 'Le cariche del mondo',
  'ranks.lede':
    'Le cariche di ogni gruppo che hai raggiunto e chi le ricopre al punto del tuo segnalibro.',
  'ranks.pageTitle': 'Le cariche del mondo | {series} | Zero Spoiler',
  'ranks.pageDescription':
    'Chi ricopre ogni carica nel mondo di Hunter x Hunter, ognuno nascosto fino al capitolo o all’episodio che lo nomina.',
  'ranks.none':
    'Niente di questa pagina è visibile al punto del tuo segnalibro.',
  'ranks.vacant': 'Vacante',
  'ranks.unknown': 'Nella nebbia',
  'ranks.ended': 'Questo gruppo è stato sciolto.',
  'ranks.fogged': 'Altri gruppi nella nebbia',
  'ranks.allFogged': 'Ogni gruppo che hai raggiunto è nella nebbia.',
  'ability.opensAt.episode':
    'Mostrata per la prima volta nell’episodio {threshold}',
  'ability.opensAt.season': 'Mostrata per la prima volta in {threshold}',
  'ability.opensAt.chapter':
    'Mostrata per la prima volta nel capitolo {threshold}',
  'ability.opensAt.film': 'Mostrata per la prima volta nel film {threshold}',
  'ability.opensAt.book':
    'Mostrata per la prima volta nel libro {book}, capitolo {chapter}',
  'ability.foggedName': 'Un’abilità nella nebbia',
  'ability.foggedTitle': 'Un’abilità nella nebbia | {series} | Zero Spoiler',
  'ability.foggedDescription.episode':
    'Un’abilità Nen di Hunter x Hunter mostrata per la prima volta nell’episodio {threshold}. Imposta il segnalibro per leggere la pagina.',
  'ability.foggedDescription.season':
    'Un’abilità Nen di Hunter x Hunter mostrata per la prima volta in {threshold}. Imposta il segnalibro per leggere la pagina.',
  'ability.foggedDescription.chapter':
    'Un’abilità Nen di Hunter x Hunter mostrata per la prima volta nel capitolo {threshold}. Imposta il segnalibro per leggere la pagina.',
  'ability.foggedDescription.film':
    'Un’abilità Nen di Hunter x Hunter mostrata per la prima volta nel film {threshold}. Imposta il segnalibro per leggere la pagina.',
  'ability.foggedDescription.book':
    'Un’abilità Nen di Hunter x Hunter mostrata per la prima volta nel libro {book}, capitolo {chapter}. Imposta il segnalibro per leggere la pagina.',
  'ability.pageTitle': '{name} | {series} | Zero Spoiler',
  'ability.back': 'Tutte le abilità Nen',
  'ability.usersTitle': 'Chi la usa',
  'ability.usersLede':
    'I personaggi a cui sei arrivato che usano questa abilità.',
  'ability.usersNone': 'Nessun personaggio a cui sei arrivato la usa.',
  'ability.notFoundTitle': 'Abilità non trovata',
  'ability.notFoundBody':
    'A questo indirizzo non c’è nessuna abilità. Le trovi tutte nella pagina Abilità Nen.',
  'characters.bookLede':
    'Tutti i personaggi della wiki, divisi per la saga in cui compaiono per la prima volta.',
  'dialog.saga': 'Saga · {name}',
  'onboarding.arcs': 'Saghe',
  'characters.sectionFogged': 'Saga nella nebbia',
  'characters.searchPlaceholder': 'Gon',
  'kind.arc': 'Saga',
  // The factions' index and a faction's own page (#2005), in the series'
  // words.
  'kind.faction': 'Fazione',
  'factions.title': 'Fazioni',
  'factions.pageTitle': 'Fazioni | {series} | Zero Spoiler',
  'factions.pageDescription':
    'Le famiglie, le bande e le associazioni di Hunter x Hunter. Ognuna è nascosta fino all’episodio o al capitolo che la nomina.',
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
  'ranks.faction': 'Chi ricopre le sue cariche',
  // The arcs' index and an arc's own page (#1997), in the series' words.
  'arcs.title': 'Saghe',
  'arcs.pageTitle': 'Saghe | {series} | Zero Spoiler',
  'arcs.pageDescription':
    'Le saghe di Hunter x Hunter in ordine, con i personaggi, i luoghi e le abilità Nen che compaiono per la prima volta in ognuna. Ogni saga è nascosta fino all’episodio o al capitolo in cui comincia.',
  'arcs.count':
    '{count} saghe, nell’ordine della storia. Ognuna si apre all’episodio o al capitolo in cui comincia.',
  'arcs.countOne':
    '1 saga. Si apre all’episodio o al capitolo in cui comincia.',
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
  'arc.pageTitle': '{name} | Saghe | {series} | Zero Spoiler',
  'arc.notFoundBody':
    'A questo indirizzo non c’è nessuna saga. Le trovi tutte nella pagina Saghe.',
  'debut.also': 'Altre prime apparizioni di questa saga',
  'places.allSagas': 'Tutte le saghe',
  'places.arc': 'Saga',
  'places.saga': 'Saga',
  'chart.seeSaga': 'La tua saga',
  'place.order': 'Luogo {index} di {total}',
  'characters.count':
    '{count} personaggi, nell’ordine in cui compaiono nell’anime. Quelli nella nebbia non compaiono nei risultati della ricerca.',
  'characters.featuredLede': 'I personaggi chiave della storia.',
  'character.chronicleLede':
    'Le sue vicende fino al tuo segnalibro, dalla più recente. Ogni parte inizia dall’episodio in cui avviene.',
  'credits.coverage':
    'Per Hunter x Hunter non c’è ancora una verifica documentata delle fonti, quindi nessuno dei riferimenti qui sotto lo riguarda. I numeri di episodio e di capitolo sono confrontati con la Hunter x Hunter Wiki inglese, i nomi italiani con Wikipedia in italiano.',
  'credits.otherTerms':
    'I fatti e le citazioni presi da una fonte non autorizzano a copiarne testi, immagini o un’intera raccolta. I titoli ufficiali e il materiale di Hunter x Hunter non vengono offerti come contenuti di proprietà del progetto.',
  'credits.source.wiki-en':
    'Contributori della Hunter x Hunter Wiki inglese: revisione della fonte',
  'credits.source.wiki-it':
    'Contributori di Wikipedia in italiano: revisione della fonte',
  'credits.wikiEn': 'Hunter x Hunter Wiki inglese',
  'credits.wikiIt': 'Wikipedia in italiano',
  'credits.wikiTerms':
    'La Hunter x Hunter Wiki inglese dichiara CC BY-SA 3.0 Unported come licenza predefinita dei testi della comunità, Wikipedia in italiano CC BY-SA 4.0. Eccezioni, materiali importati e immagini possono avere condizioni diverse. Entrambe consentono di attribuire gli autori tramite collegamenti agli articoli a cui hanno contribuito.',
  'faq.animeA':
    'Tutti e due. Puoi contare per episodio dell’anime, per stagione ed episodio o per capitolo del manga. Ogni voce ha un numero di episodio e uno di capitolo. Quando il punto esatto è incerto si usa quello più avanti, così è più facile che una voce si apra tardi che presto.',
  'faq.animeQ': 'Anime o manga?',
  'faq.bookmarkA':
    'In un cookie su questo dispositivo e, se colleghi altri dispositivi da “Altri dispositivi?”, in un record che condividono. Il server lo legge prima di generare la pagina, quindi le voci dopo il segnalibro non sono nella pagina che ricevi. Senza segnalibro, questa pagina contiene l’Esame Hunter per il cursore e niente dopo. Non serve un account e non c’è nessun tracciamento.',
  'legal.credits':
    'Hunter x Hunter è un’opera di Yoshihiro Togashi. Crediti dell’anime del 2011: © POT (Yoshihiro Togashi) 1998-2011 © VAP・NTV・Madhouse/Shueisha per gli episodi 1–100 e © POT (Yoshihiro Togashi) 1998-2011 © VAP・NTV・Madhouse per gli episodi 101–148.',
  'onboarding.lede':
    'Sposta il cursore lungo l’Esame Hunter. Le voci fino a quel punto sono visibili, quelle dopo restano nella nebbia. Quando imposti il segnalibro, ogni pagina della wiki funziona così.',
  'onboarding.places': 'Luoghi',
  'onboarding.tailTitle': 'Dopo l’Esame Hunter',
  'places.count':
    '{count} luoghi, raggruppati per regione. Ognuno si apre all’episodio in cui compare per la prima volta.',
  'places.pageDescription':
    'I luoghi di Hunter x Hunter, raggruppati per regione, ognuno nascosto fino all’episodio in cui compare per la prima volta.',
  'site.description':
    'Una wiki di Hunter x Hunter che nasconde personaggi, saghe e luoghi oltre l’ultimo episodio visto o l’ultimo capitolo letto.',
}
