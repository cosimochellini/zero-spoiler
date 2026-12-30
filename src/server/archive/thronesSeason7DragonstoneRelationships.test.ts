import { describe, expect, it } from 'vitest'

import { toldIn } from '~/data/reveal'
import { type Locale, LOCALES } from '~/i18n/locales'
import { loadedSeries } from '~/test/series'
import {
  cardOn,
  checkPins,
  people,
  type RelationshipPin,
  typeOn,
} from '~/test/thronesRelationships'

// The seventh stage's Dragonstone group (#2613): the season-7 cards of the
// returning characters Daenerys, Jon, Tyrion, Missandei, Grey Worm, Varys,
// Melisandre, Davos, Jorah, Theon and Yara, each the show's alone. Every row
// is written from the scene, as the Game of Thrones Wiki's synopses of
// "Stormborn" (62) to "The Dragon and the Wolf" (67) tell it. `order` is
// chapter 344, the books' last, which only orders a show entry. `type` is the
// card's type from that scene. Jon's cards on Sansa, Arya and Bran are the
// North's (#2615).
const PINS: (RelationshipPin & { type: Record<Locale, string> })[] = [
  {
    owner: 'daenerys-targaryen',
    person: 'tyrion-lannister',
    type: { en: 'Hand of the Queen', it: 'Primo Cavaliere della regina' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'Casterly Rock while Yara’s ships carry the Dornish to besiege the city',
      it: 'le navi di Yara devono portare i dorniani ad assediare la città',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'and Daenerys has Tyrion invite Jon to Dragonstone to bend the knee',
      it: 'gli fa invitare Jon a Roccia del Drago perché pieghi il ginocchio',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'varys',
    type: { en: 'Adviser', it: 'Consigliere' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'people, and she promises to burn him alive if he betrays her',
      it: 'deluderà il popolo, e lei promette di bruciarlo vivo se la tradirà',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'olenna-tyrell',
    type: { en: 'Ally', it: 'Alleata' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'sheep and that Daenerys is a dragon, and should act like one',
      it: 'pecore e che Daenerys è un drago, e deve comportarsi da drago',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'asha-greyjoy',
    type: { en: 'Ally', it: 'Alleata' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'on Tyrion’s plan, her fleet is to take Ellaria home to Dorne',
      it: 'il piano di Tyrion, la sua flotta deve riportare Ellaria a Dorne',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'She keeps him on the island, then lets him mine its dragonglass',
      it: 'lo trattiene sull’isola, poi gli permette di estrarre il vetro di drago',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'tyrion-lannister',
    type: { en: 'Hand of the Queen', it: 'Primo Cavaliere della regina' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'into Casterly Rock through a tunnel he built as a young man',
      it: 'dentro Castel Granito da un passaggio che lui stesso costruì da giovane',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'asha-greyjoy',
    type: { en: 'Ally', it: 'Alleata' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'hers, and Varys brings Daenerys word that Yara and Ellaria are prisoners',
      it: 'Varys porta a Daenerys la notizia che Yara ed Ellaria sono prigioniere',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'grey-worm',
    type: { en: 'Unsullied commander', it: 'Comandante degli Immacolati' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'it almost empty, while Euron’s fleet burns the Unsullied ships behind him',
      it: 'sue spalle la flotta di Euron dà fuoco alle navi degli Immacolati',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    unit: 'episode',
    at: 64,
    order: 344,
    words: {
      en: 'that it would make her no different from the tyrants before her',
      it: 'dice che così non sarebbe diversa dai tiranni venuti prima di lei',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'tyrion-lannister',
    type: { en: 'Hand of the Queen', it: 'Primo Cavaliere della regina' },
    unit: 'episode',
    at: 64,
    order: 344,
    words: {
      en: 'from a hill as she burns the Lannister army from Drogon’s back',
      it: 'una collina mentre lei brucia l’esercito dei Lannister dalla groppa di Drogon',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'drogon',
    type: { en: 'Dragon', it: 'Drago' },
    unit: 'episode',
    at: 64,
    order: 344,
    words: {
      en: 'a scorpion strikes him in the shoulder, and he comes down hurt',
      it: 'dardo di uno scorpione lo colpisce alla spalla, e lui atterra ferito',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'jaime-lannister',
    type: { en: 'Enemy', it: 'Nemico' },
    unit: 'episode',
    at: 64,
    order: 344,
    words: {
      en: 'Bronn knocks him into the river just before Drogon’s fire',
      it: 'Bronn lo butta nel fiume un attimo prima del fuoco di Drogon',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'grey-worm',
    type: { en: 'Unsullied commander', it: 'Comandante degli Immacolati' },
    unit: 'episode',
    at: 64,
    order: 344,
    words: {
      en: 'castle’s stores were empty, and Jaime’s army had marched on Highgarden instead',
      it: 'castello erano vuote, e l’esercito di Jaime aveva marciato su Alto Giardino',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'tells him on the beach that she has grown used to him',
      it: 'partire, e sulla spiaggia gli dice che si è abituata a lui',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'jorah-mormont',
    type: { en: 'Knight', it: 'Cavaliere' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'He leaves with Jon to bring back a wight',
      it: 'Riparte con Jon per catturare un non morto',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'tyrion-lannister',
    type: { en: 'Hand of the Queen', it: 'Primo Cavaliere della regina' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'Dragonstone he proposes to show Cersei a wight and win a truce',
      it: 'propone di mostrare a Cersei un non morto per ottenere una tregua',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'dickon-tarly',
    type: { en: 'Enemy prisoner', it: 'Prigioniero nemico' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'knee, Dickon refuses with him, and Daenerys has Drogon burn them both',
      it: 'ginocchio, anche Dickon rifiuta, e Daenerys li fa bruciare entrambi da Drogon',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'drogon',
    type: { en: 'Dragon', it: 'Drago' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'Back on Dragonstone he lets Jon touch him',
      it: 'Tornato a Roccia del Drago, si lascia toccare da Jon',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    unit: 'episode',
    at: 66,
    order: 344,
    words: {
      en: 'the ship he calls her his queen, and she takes his hand',
      it: 'nave lui la chiama sua regina, e lei gli prende la mano',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'tyrion-lannister',
    type: { en: 'Hand of the Queen', it: 'Primo Cavaliere della regina' },
    unit: 'episode',
    at: 66,
    order: 344,
    words: {
      en: 'She flies north against his advice',
      it: 'Vola a nord contro il suo parere',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'viserion',
    type: { en: 'Dragon', it: 'Drago' },
    unit: 'episode',
    at: 66,
    order: 344,
    words: {
      en: 'him down with a thrown spear, and he sinks under the ice',
      it: 'lo abbatte con una lancia scagliata, e lui affonda sotto il ghiaccio',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'night-king',
    type: { en: 'Enemy', it: 'Nemico' },
    unit: 'episode',
    at: 66,
    order: 344,
    words: {
      en: 'her eyes, and she promises Jon that together they will destroy him',
      it: 'i suoi occhi, e lei promette a Jon che lo distruggeranno insieme',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'jorah-mormont',
    type: { en: 'Knight', it: 'Cavaliere' },
    unit: 'episode',
    at: 66,
    order: 344,
    words: {
      en: 'with her on Drogon, and waits with her at Eastwatch for Jon',
      it: 'in groppa a Drogon, e con lei aspetta Jon al Forte Orientale',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'jon-snow',
    type: { en: 'Lover', it: 'Amante' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'to sail north with him, and on the ship they become lovers',
      it: 'di salpare per il Nord con lui, e sulla nave diventano amanti',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'cersei-lannister',
    type: { en: 'Enemy', it: 'Nemica' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'comes back to promise her army for the war in the North',
      it: 'poi torna e promette il suo esercito per la guerra al Nord',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'tyrion-lannister',
    type: { en: 'Hand of the Queen', it: 'Primo Cavaliere della regina' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'On the ship north he sees Jon go into the queen’s cabin',
      it: 'Sulla nave per il Nord vede Jon entrare nella cabina della regina',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'jorah-mormont',
    type: { en: 'Knight', it: 'Cavaliere' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'chooses to sail with Jon, Jorah gives her a look she avoids',
      it: 'di navigare con Jon, Jorah le lancia uno sguardo che lei evita',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'viserion',
    type: { en: 'Dragon', it: 'Drago' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'the Wall by the Night King, who raised him from the dead',
      it: 'dal Re della Notte, che lo ha riportato in vita dai morti',
    },
  },
  {
    owner: 'jon-snow',
    person: 'daenerys-targaryen',
    type: { en: 'Targaryen queen', it: 'Regina Targaryen' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'She keeps him on the island, then lets him mine its dragonglass',
      it: 'lo trattiene sull’isola, poi gli permette di estrarre il vetro di drago',
    },
  },
  {
    owner: 'jon-snow',
    person: 'tyrion-lannister',
    type: { en: 'Hand of the Queen', it: 'Primo Cavaliere della regina' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'Dragonstone, vouches for him before the queen and wins him the dragonglass',
      it: 'per lui davanti alla regina e gli ottiene il vetro di drago',
    },
  },
  {
    owner: 'jon-snow',
    person: 'davos-seaworth',
    type: { en: 'Adviser', it: 'Consigliere' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'Jon cuts him off when he starts to tell of the mutiny',
      it: 'favore di Jon, e Jon lo interrompe quando comincia a raccontare dell’ammutinamento',
    },
  },
  {
    owner: 'jon-snow',
    person: 'daenerys-targaryen',
    type: { en: 'Targaryen queen', it: 'Regina Targaryen' },
    unit: 'episode',
    at: 64,
    order: 344,
    words: {
      en: 'She will, once he bends the knee',
      it: 'Lei lo farà, quando lui piegherà il ginocchio',
    },
  },
  {
    owner: 'jon-snow',
    person: 'theon-greyjoy',
    type: { en: 'Old companion', it: 'Vecchio compagno' },
    unit: 'episode',
    at: 64,
    order: 344,
    words: {
      en: 'Jon seizes him, and lets him go only because Theon saved Sansa',
      it: 'lo afferra, e lo lascia andare solo perché Theon ha salvato Sansa',
    },
  },
  {
    owner: 'jon-snow',
    person: 'davos-seaworth',
    type: { en: 'Adviser', it: 'Consigliere' },
    unit: 'episode',
    at: 64,
    order: 344,
    words: {
      en: 'the North needs her, and that he has no time for that',
      it: 'ha bisogno di lei, e che non ha tempo per queste cose',
    },
  },
  {
    owner: 'jon-snow',
    person: 'daenerys-targaryen',
    type: { en: 'Targaryen queen', it: 'Regina Targaryen' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'but lets him go, and says she has grown used to him',
      it: 'lo lascia partire, e gli dice che si è abituata a lui',
    },
  },
  {
    owner: 'jon-snow',
    person: 'jorah-mormont',
    type: { en: 'Companion', it: 'Compagno' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'to the queen and goes north with Jon to catch a wight',
      it: 'torna dalla regina e parte con Jon per catturare un non morto',
    },
  },
  {
    owner: 'jon-snow',
    person: 'gendry',
    type: { en: 'Companion', it: 'Compagno' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'once who his father was, and joins the hunt beyond the Wall',
      it: 'chi era suo padre, e si unisce alla spedizione oltre la Barriera',
    },
  },
  {
    owner: 'jon-snow',
    person: 'tyrion-lannister',
    type: { en: 'Hand of the Queen', it: 'Primo Cavaliere della regina' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'catch a wight and show it to Cersei to win a truce',
      it: 'catturare un non morto e mostrarlo a Cersei per ottenere una tregua',
    },
  },
  {
    owner: 'jon-snow',
    person: 'davos-seaworth',
    type: { en: 'Adviser', it: 'Consigliere' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'there, since he thinks he would be a liability beyond the Wall',
      it: 'resta lì, perché pensa che oltre la Barriera sarebbe solo un peso',
    },
  },
  {
    owner: 'jon-snow',
    person: 'daenerys-targaryen',
    type: { en: 'Targaryen queen', it: 'Regina Targaryen' },
    unit: 'episode',
    at: 66,
    order: 344,
    words: {
      en: 'the ship Jon calls her his queen, and she takes his hand',
      it: 'nave Jon la chiama sua regina, e lei gli prende la mano',
    },
  },
  {
    owner: 'jon-snow',
    person: 'jorah-mormont',
    type: { en: 'Companion', it: 'Compagno' },
    unit: 'episode',
    at: 66,
    order: 344,
    words: {
      en: 'Jon to keep it, and to pass it on to his children',
      it: 'Jorah gli dice di tenerla, e di lasciarla ai suoi figli',
    },
  },
  {
    owner: 'jon-snow',
    person: 'benjen-stark',
    type: { en: 'Uncle', it: 'Zio' },
    unit: 'episode',
    at: 66,
    order: 344,
    words: {
      en: 'riding away, Jon sees the dead overwhelm him',
      it: 'mentre fugge, Jon vede i morti travolgerlo',
    },
  },
  {
    owner: 'jon-snow',
    person: 'beric-dondarrion',
    type: { en: 'Companion', it: 'Compagno' },
    unit: 'episode',
    at: 66,
    order: 344,
    words: {
      en: 'Jon that they were both brought back to fight for the living',
      it: 'Jon che sono stati entrambi riportati indietro per combattere per i vivi',
    },
  },
  {
    owner: 'jon-snow',
    person: 'gendry',
    type: { en: 'Companion', it: 'Compagno' },
    unit: 'episode',
    at: 66,
    order: 344,
    words: {
      en: 'in, Jon sends Gendry running back to Eastwatch to call for help',
      it: 'avvicinano, Jon manda Gendry di corsa al Forte Orientale a chiamare aiuto',
    },
  },
  {
    owner: 'jon-snow',
    person: 'daenerys-targaryen',
    type: { en: 'Lover', it: 'Amante' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'Daenerys sails north with him, and on the ship they become lovers',
      it: 'Daenerys salpa per il Nord con lui, e sulla nave diventano amanti',
    },
  },
  {
    owner: 'jon-snow',
    person: 'cersei-lannister',
    type: { en: 'Queen on the Iron Throne', it: 'Regina sul Trono di Spade' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'walks out, then comes back to promise her army against the dead',
      it: 'ne va, poi torna e promette il suo esercito contro i morti',
    },
  },
  {
    owner: 'jon-snow',
    person: 'theon-greyjoy',
    type: { en: 'Old companion', it: 'Vecchio compagno' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'both, forgives him what he can, and urges him to save Yara',
      it: 'due, gli perdona ciò che può, e lo spinge a salvare Yara',
    },
  },
  {
    owner: 'jon-snow',
    person: 'tyrion-lannister',
    type: { en: 'Hand of the Queen', it: 'Primo Cavaliere della regina' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'lie a little, then goes alone to Cersei to save the truce',
      it: 'un po’, poi va da solo da Cersei per salvare la tregua',
    },
  },
  {
    owner: 'tyrion-lannister',
    person: 'daenerys-targaryen',
    type: { en: 'Queen he serves', it: 'Regina che serve' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'On his word she invites Jon Snow to Dragonstone',
      it: 'Su suo consiglio invita Jon Snow a Roccia del Drago',
    },
  },
  {
    owner: 'tyrion-lannister',
    person: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'will make a good ally, and writes to invite him to Dragonstone',
      it: 'un buon alleato, e gli scrive per invitarlo a Roccia del Drago',
    },
  },
  {
    owner: 'tyrion-lannister',
    person: 'ellaria-sand',
    type: { en: 'Uneasy ally', it: 'Alleata scomoda' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'that her one deed in the war was poisoning his niece Myrcella',
      it: 'la sua sola impresa in guerra è stata avvelenare sua nipote Myrcella',
    },
  },
  {
    owner: 'tyrion-lannister',
    person: 'grey-worm',
    type: { en: 'Unsullied commander', it: 'Comandante degli Immacolati' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'whom Tyrion’s plan sends to take Casterly Rock, his own family’s seat',
      it: 'Tyrion manda a prendere Castel Granito, la sede della sua stessa famiglia',
    },
  },
  {
    owner: 'tyrion-lannister',
    person: 'varys',
    type: { en: 'Ally', it: 'Alleato' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'is with Tyrion and Daenerys on Dragonstone when she questions his loyalty',
      it: 'a Roccia del Drago quando lei mette in dubbio la sua lealtà',
    },
  },
  {
    owner: 'tyrion-lannister',
    person: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'believes what Jon says of the dead, and wins him the dragonglass',
      it: 'che Jon dice dei morti, e gli ottiene il vetro di drago',
    },
  },
  {
    owner: 'tyrion-lannister',
    person: 'daenerys-targaryen',
    type: { en: 'Queen he serves', it: 'Regina che serve' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'letting Jon mine the dragonglass, and out of flying against Euron’s fleet',
      it: 'drago, e a non andare in volo contro la flotta di Euron',
    },
  },
  {
    owner: 'tyrion-lannister',
    person: 'grey-worm',
    type: { en: 'Unsullied commander', it: 'Comandante degli Immacolati' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'finds the castle almost empty, and Euron’s fleet burns the Unsullied ships',
      it: 'vuoto, e la flotta di Euron dà fuoco alle navi degli Immacolati',
    },
  },
  {
    owner: 'tyrion-lannister',
    person: 'missandei',
    type: { en: 'Queen’s interpreter', it: 'Interprete della regina' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'of the prince who was promised, Missandei explains the High Valyrian word',
      it: 'Melisandre parla del principe promesso, Missandei spiega la parola in alto valyriano',
    },
  },
  {
    owner: 'tyrion-lannister',
    person: 'daenerys-targaryen',
    type: { en: 'Queen he serves', it: 'Regina che serve' },
    unit: 'episode',
    at: 64,
    order: 344,
    words: {
      en: 'rides Drogon against the Lannister army, while Tyrion watches from a hill',
      it: 'dei Lannister in groppa a Drogon, mentre Tyrion guarda da una collina',
    },
  },
  {
    owner: 'tyrion-lannister',
    person: 'jaime-lannister',
    type: { en: 'Brother', it: 'Fratello' },
    unit: 'episode',
    at: 64,
    order: 344,
    words: {
      en: 'while Drogon is down, and Tyrion, watching, curses him for an idiot',
      it: 'mentre Drogon è a terra, e Tyrion, che guarda, gli dà dell’idiota',
    },
  },
  {
    owner: 'tyrion-lannister',
    person: 'daenerys-targaryen',
    type: { en: 'Queen he serves', it: 'Regina che serve' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'Dragonstone he proposes to show Cersei a wight and win a truce',
      it: 'propone di mostrare a Cersei un non morto per ottenere una tregua',
    },
  },
  {
    owner: 'tyrion-lannister',
    person: 'jaime-lannister',
    type: { en: 'Brother', it: 'Fratello' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'him in secret and sets out the queen’s terms for a truce',
      it: 'in segreto e gli espone le condizioni della regina per una tregua',
    },
  },
  {
    owner: 'tyrion-lannister',
    person: 'randyll-tarly',
    type: { en: 'Enemy prisoner', it: 'Prigioniero nemico' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'Wall instead of death, but Randyll refuses, and burns with his son',
      it: 'Barriera invece della morte, ma Randyll rifiuta, e brucia con il figlio',
    },
  },
  {
    owner: 'tyrion-lannister',
    person: 'varys',
    type: { en: 'Ally', it: 'Alleato' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'King burned men alive, and asks him to rein the queen in',
      it: 'gli uomini vivi, e gli chiede di tenere a freno la regina',
    },
  },
  {
    owner: 'tyrion-lannister',
    person: 'davos-seaworth',
    type: { en: 'Smuggler', it: 'Contrabbandiere' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'takes Tyrion into King’s Landing in secret and back out with Gendry',
      it: 'di nascosto ad Approdo del Re e lo riporta indietro con Gendry',
    },
  },
  {
    owner: 'tyrion-lannister',
    person: 'daenerys-targaryen',
    type: { en: 'Queen he serves', it: 'Regina che serve' },
    unit: 'episode',
    at: 66,
    order: 344,
    words: {
      en: 'Against his advice, she flies north to save Jon',
      it: 'Contro il suo parere, vola a nord a salvare Jon',
    },
  },
  {
    owner: 'tyrion-lannister',
    person: 'cersei-lannister',
    type: { en: 'Sister', it: 'Sorella' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'She comes back to promise her army',
      it: 'Lei torna e promette il suo esercito',
    },
  },
  {
    owner: 'tyrion-lannister',
    person: 'jaime-lannister',
    type: { en: 'Brother', it: 'Fratello' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'He wishes Tyrion luck before Tyrion goes in to her alone',
      it: 'Augura buona fortuna a Tyrion prima che entri da lei da solo',
    },
  },
  {
    owner: 'tyrion-lannister',
    person: 'daenerys-targaryen',
    type: { en: 'Queen he serves', it: 'Regina che serve' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'with her, Tyrion sees Jon go into her cabin, and walks away',
      it: 'parlarle, Tyrion vede Jon entrare nella sua cabina, e se ne va',
    },
  },
  {
    owner: 'tyrion-lannister',
    person: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'to Daenerys, and Tyrion tells him to learn to lie a little',
      it: 'con Daenerys, e Tyrion gli dice di imparare a mentire un po’',
    },
  },
  {
    owner: 'varys',
    person: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'and she says she will burn him alive if he betrays her',
      it: 'il popolo, e lei dice che lo brucerà vivo se la tradirà',
    },
  },
  {
    owner: 'varys',
    person: 'melisandre',
    type: { en: 'Red priestess', it: 'Sacerdotessa rossa' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'comes to Dragonstone, and Varys questions her about the king she followed',
      it: 'Roccia del Drago, e Varys la interroga sul re che ha seguito',
    },
  },
  {
    owner: 'varys',
    person: 'tyrion-lannister',
    type: { en: 'Hand of the Queen', it: 'Primo Cavaliere della regina' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'warns the queen against attacking King’s Landing, and she takes his plan',
      it: 'regina di attaccare Approdo del Re, e lei accetta il suo piano',
    },
  },
  {
    owner: 'varys',
    person: 'melisandre',
    type: { en: 'Red priestess', it: 'Sacerdotessa rossa' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'Volantis, but will come back to die in Westeros, as Varys will',
      it: 'e partirà per Volantis, ma tornerà a morire a Westeros, come lui',
    },
  },
  {
    owner: 'varys',
    person: 'ellaria-sand',
    type: { en: 'Ally', it: 'Alleata' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'brings Daenerys word that Euron’s fleet has taken Ellaria and Yara prisoner',
      it: 'notizia che la flotta di Euron ha fatto prigioniere Ellaria e Yara',
    },
  },
  {
    owner: 'varys',
    person: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'her father burned men alive, and fears where her temper may lead',
      it: 'bruciava gli uomini vivi, e teme dove possa portarla il suo carattere',
    },
  },
  {
    owner: 'varys',
    person: 'tyrion-lannister',
    type: { en: 'Hand of the Queen', it: 'Primo Cavaliere della regina' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'Varys calls it suicide to appeal to her',
      it: 'Varys dice che appellarsi a lei è un suicidio',
    },
  },
  {
    owner: 'jorah-mormont',
    person: 'samwell-tarly',
    type: { en: 'Healer', it: 'Guaritore' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'one day left, Jorah lets Sam cut away the greyscale in secret',
      it: 'resta un solo giorno, Sam gli asporta il morbo grigio di nascosto',
    },
  },
  {
    owner: 'jorah-mormont',
    person: 'samwell-tarly',
    type: { en: 'Healer', it: 'Guaritore' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'Sam and shakes his hand before he leaves to find the queen',
      it: 'e gli stringe la mano prima di partire per raggiungere la regina',
    },
  },
  {
    owner: 'jorah-mormont',
    person: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'He goes north with Jon to bring back a wight',
      it: 'Lui parte per il Nord con Jon per portarle un non morto',
    },
  },
  {
    owner: 'jorah-mormont',
    person: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'sails with him to go beyond the Wall and catch a wight',
      it: 'con lui per andare oltre la Barriera a catturare un non morto',
    },
  },
  {
    owner: 'jorah-mormont',
    person: 'thoros-of-myr',
    type: { en: 'Old comrade', it: 'Vecchio commilitone' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'the siege of Pyke, and he joins the hunt for a wight',
      it: 'parte all’assedio di Pyke, e si unisce alla caccia al non morto',
    },
  },
  {
    owner: 'jorah-mormont',
    person: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    unit: 'episode',
    at: 66,
    order: 344,
    words: {
      en: 'Jorah waits with her at Eastwatch for Jon',
      it: 'Jorah aspetta Jon con lei al Forte Orientale',
    },
  },
  {
    owner: 'jorah-mormont',
    person: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    unit: 'episode',
    at: 66,
    order: 344,
    words: {
      en: 'it is Jon’s, and his children’s after him',
      it: 'è di Jon, e dopo di lui dei suoi figli',
    },
  },
  {
    owner: 'jorah-mormont',
    person: 'thoros-of-myr',
    type: { en: 'Old comrade', it: 'Vecchio commilitone' },
    unit: 'episode',
    at: 66,
    order: 344,
    words: {
      en: 'with dragonglass, and Thoros dies of his wounds on the frozen lake',
      it: 'il vetro di drago, e Thoros muore delle ferite sul lago ghiacciato',
    },
  },
  {
    owner: 'jorah-mormont',
    person: 'jeor-mormont',
    type: { en: 'Father', it: 'Padre' },
    unit: 'episode',
    at: 66,
    order: 344,
    words: {
      en: 'he lost the right to the sword when he shamed his house',
      it: 'aver perso il diritto alla spada quando ha disonorato la sua casata',
    },
  },
  {
    owner: 'jorah-mormont',
    person: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'to sail with Jon, Jorah gives her a look that she avoids',
      it: 'di navigare con Jon, Jorah le lancia uno sguardo che lei evita',
    },
  },
  {
    owner: 'theon-greyjoy',
    person: 'asha-greyjoy',
    type: { en: 'Sister', it: 'Sorella' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'and dares Theon to save her, and Theon jumps into the sea',
      it: 'Yara e sfida Theon a salvarla, e Theon si getta in mare',
    },
  },
  {
    owner: 'theon-greyjoy',
    person: 'euron-greyjoy',
    type: { en: 'Uncle', it: 'Zio' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'boards her ship, takes her prisoner, and laughs as Theon leaps overboard',
      it: 'nave, la fa prigioniera, e ride mentre Theon si butta in mare',
    },
  },
  {
    owner: 'theon-greyjoy',
    person: 'jon-snow',
    type: { en: 'Old companion', it: 'Vecchio compagno' },
    unit: 'episode',
    at: 64,
    order: 344,
    words: {
      en: 'for betraying the Starks, but lets him go because Theon saved Sansa',
      it: 'tradimento degli Stark, ma lo lascia andare perché Theon ha salvato Sansa',
    },
  },
  {
    owner: 'theon-greyjoy',
    person: 'jon-snow',
    type: { en: 'Old companion', it: 'Vecchio compagno' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'Stark, forgives him what he can, and tells him to save Yara',
      it: 'Stark, gli perdona ciò che può, e gli dice di salvare Yara',
    },
  },
  {
    owner: 'theon-greyjoy',
    person: 'asha-greyjoy',
    type: { en: 'Sister', it: 'Sorella' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'coward, and the ironborn agree to sail with him to rescue her',
      it: 'e gli uomini di ferro accettano di salpare con lui per liberarla',
    },
  },
  {
    owner: 'theon-greyjoy',
    person: 'euron-greyjoy',
    type: { en: 'Uncle', it: 'Zio' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'the Dragonpit Euron threatens to kill her unless Theon yields to him',
      it: 'Drago Euron minaccia di ucciderla se Theon non si arrende a lui',
    },
  },
  {
    owner: 'melisandre',
    person: 'daenerys-targaryen',
    type: { en: 'Targaryen queen', it: 'Regina Targaryen' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'that she has a part to play in the war to come',
      it: 'promesso, e le dice che avrà un ruolo nella guerra che verrà',
    },
  },
  {
    owner: 'melisandre',
    person: 'varys',
    type: { en: 'The queen’s adviser', it: 'Consigliere della regina' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'He questions Melisandre about her service to Stannis',
      it: 'Interroga Melisandre sui suoi servigi a Stannis',
    },
  },
  {
    owner: 'melisandre',
    person: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'too has a part to play, and urges her to meet him',
      it: 'Daenerys che anche lui avrà un ruolo, e la esorta a incontrarlo',
    },
  },
  {
    owner: 'melisandre',
    person: 'varys',
    type: { en: 'The queen’s adviser', it: 'Consigliere della regina' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'that she will come back to Westeros to die, as Varys will',
      it: 'partirà per Volantis, e che tornerà a Westeros a morire, come lui',
    },
  },
  {
    owner: 'davos-seaworth',
    person: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'and starts to tell of the mutiny until Jon cuts him off',
      it: 'di Jon, e comincia a raccontare dell’ammutinamento finché Jon non lo interrompe',
    },
  },
  {
    owner: 'davos-seaworth',
    person: 'daenerys-targaryen',
    type: { en: 'Targaryen queen', it: 'Regina Targaryen' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'it matters little who kneels if they all die to the dead',
      it: 'poco chi si inginocchia, se poi muoiono tutti per mano dei morti',
    },
  },
  {
    owner: 'davos-seaworth',
    person: 'missandei',
    type: { en: 'Queen’s interpreter', it: 'Interprete della regina' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'walk up to the castle she tells him she comes from Naath',
      it: 'Salendo al castello gli racconta di venire da Naath',
    },
  },
  {
    owner: 'davos-seaworth',
    person: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    unit: 'episode',
    at: 64,
    order: 344,
    words: {
      en: 'Jon answers that the North needs her',
      it: 'Jon risponde che il Nord ha bisogno di lei',
    },
  },
  {
    owner: 'davos-seaworth',
    person: 'missandei',
    type: { en: 'Queen’s interpreter', it: 'Interprete della regina' },
    unit: 'episode',
    at: 64,
    order: 344,
    words: {
      en: 'slavers took her from Naath, and that she serves Daenerys by choice',
      it: 'schiavi l’hanno portata via da Naath, e che serve Daenerys per scelta',
    },
  },
  {
    owner: 'davos-seaworth',
    person: 'gendry',
    type: { en: 'Old friend', it: 'Vecchio amico' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'when gold cloaks stop them on the shore, Gendry kills both',
      it: 'quando due cappe dorate li fermano sulla riva, Gendry li uccide entrambi',
    },
  },
  {
    owner: 'davos-seaworth',
    person: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'Davos stays there, saying he would be a liability beyond the Wall',
      it: 'Davos resta lì, dicendo che oltre la Barriera sarebbe solo un peso',
    },
  },
  {
    owner: 'davos-seaworth',
    person: 'tyrion-lannister',
    type: { en: 'Hand of the Queen', it: 'Primo Cavaliere della regina' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'queen’s Hand, whom Davos smuggles into King’s Landing to meet his brother',
      it: 'Davos porta di nascosto ad Approdo del Re per incontrare il fratello',
    },
  },
  {
    owner: 'davos-seaworth',
    person: 'gendry',
    type: { en: 'Old friend', it: 'Vecchio amico' },
    unit: 'episode',
    at: 66,
    order: 344,
    words: {
      en: 'Davos has a raven sent to the queen',
      it: 'Davos fa mandare un corvo alla regina',
    },
  },
  {
    owner: 'davos-seaworth',
    person: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    unit: 'episode',
    at: 66,
    order: 344,
    words: {
      en: 'Davos tends him on the ship',
      it: 'Davos lo cura sulla nave',
    },
  },
  {
    owner: 'asha-greyjoy',
    person: 'euron-greyjoy',
    type: { en: 'Uncle', it: 'Zio' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'boards her ship, beats her in a fight and takes her prisoner',
      it: 'Abborda la sua nave, la sconfigge in combattimento e la fa prigioniera',
    },
  },
  {
    owner: 'asha-greyjoy',
    person: 'theon-greyjoy',
    type: { en: 'Brother', it: 'Fratello' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'When Euron dares him to save her, Theon jumps overboard instead',
      it: 'Quando Euron lo sfida a salvarla, Theon invece si getta in mare',
    },
  },
  {
    owner: 'asha-greyjoy',
    person: 'ellaria-sand',
    type: { en: 'Ally', it: 'Alleata' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'aboard Yara’s ship until Euron attacks, and Ellaria is taken with her',
      it: 'di Yara finché Euron non attacca, ed Ellaria viene catturata con lei',
    },
  },
  {
    owner: 'asha-greyjoy',
    person: 'daenerys-targaryen',
    type: { en: 'Ally', it: 'Alleata' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'on Tyrion’s plan, her fleet is to take the Dornish home',
      it: 'piano di Tyrion, la sua flotta deve riportare a casa i dorniani',
    },
  },
  {
    owner: 'asha-greyjoy',
    person: 'euron-greyjoy',
    type: { en: 'Uncle', it: 'Zio' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'parades her in chains through King’s Landing and brings her before Cersei',
      it: 'in catene per Approdo del Re e la porta davanti a Cersei',
    },
  },
  {
    owner: 'asha-greyjoy',
    person: 'cersei-lannister',
    type: { en: 'Queen', it: 'Regina' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'She agrees to an alliance with him',
      it: 'Accetta un’alleanza con lui',
    },
  },
  {
    owner: 'asha-greyjoy',
    person: 'ellaria-sand',
    type: { en: 'Fellow prisoner', it: 'Compagna di prigionia' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'Sand, taken with her and paraded through the streets of King’s Landing',
      it: 'con lei e fatta sfilare per le strade di Approdo del Re',
    },
  },
  {
    owner: 'missandei',
    person: 'grey-worm',
    type: { en: 'Beloved', it: 'Amato' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'that she is his one weakness, and they spend the night together',
      it: 'che lei è la sua unica debolezza, e passano la notte insieme',
    },
  },
  {
    owner: 'missandei',
    person: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'that in High Valyrian the word means a prince or a princess',
      it: 'spiega che in alto valyriano la parola vuol dire principe o principessa',
    },
  },
  {
    owner: 'missandei',
    person: 'grey-worm',
    type: { en: 'Beloved', it: 'Amato' },
    unit: 'episode',
    at: 64,
    order: 344,
    words: {
      en: 'and she smiled when the queen asked what had passed between them',
      it: 'quando la regina le ha chiesto che cosa fosse successo tra loro',
    },
  },
  {
    owner: 'missandei',
    person: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    unit: 'episode',
    at: 64,
    order: 344,
    words: {
      en: 'he is called Snow, and he tells her he is a bastard',
      it: 'perché si chiama Snow, e lui le dice di essere un bastardo',
    },
  },
  {
    owner: 'missandei',
    person: 'davos-seaworth',
    type: { en: 'Jon’s adviser', it: 'Consigliere di Jon' },
    unit: 'episode',
    at: 64,
    order: 344,
    words: {
      en: 'has only changed masters, she answers that she serves Daenerys by choice',
      it: 'chiede se ha solo cambiato padrone, risponde che serve Daenerys per scelta',
    },
  },
  {
    owner: 'grey-worm',
    person: 'missandei',
    type: { en: 'Beloved', it: 'Amata' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'that she is his one weakness, and they spend the night together',
      it: 'che lei è la sua unica debolezza, e passano la notte insieme',
    },
  },
  {
    owner: 'grey-worm',
    person: 'tyrion-lannister',
    type: { en: 'Hand of the Queen', it: 'Primo Cavaliere della regina' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'whose plan sends Grey Worm and the Unsullied to take Casterly Rock',
      it: 'cui piano manda Verme Grigio e gli Immacolati a prendere Castel Granito',
    },
  },
  {
    owner: 'grey-worm',
    person: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'Tyrion’s plan to send Grey Worm and the Unsullied to Casterly Rock',
      it: 'di Tyrion di mandare Verme Grigio e gli Immacolati a Castel Granito',
    },
  },
  {
    owner: 'grey-worm',
    person: 'tyrion-lannister',
    type: { en: 'Hand of the Queen', it: 'Primo Cavaliere della regina' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'the Unsullied take Casterly Rock, but the castle was left almost empty',
      it: 'Immacolati prendono Castel Granito, ma il castello era stato lasciato quasi vuoto',
    },
  },
  {
    owner: 'grey-worm',
    person: 'euron-greyjoy',
    type: { en: 'Enemy', it: 'Nemico' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'comes up behind the Unsullied at Casterly Rock and burns their ships',
      it: 'spalle gli Immacolati a Castel Granito e dà fuoco alle loro navi',
    },
  },
]

/** Each owner's snapshots: the people the page shows from each count. */
const STEPS: Record<string, { at: number; shown: string[] }[]> = {
  'daenerys-targaryen': [
    {
      at: 62,
      shown: [
        'tyrion-lannister',
        'jon-snow',
        'varys',
        'olenna-tyrell',
        'asha-greyjoy',
      ],
    },
    {
      at: 63,
      shown: [
        'jon-snow',
        'tyrion-lannister',
        'asha-greyjoy',
        'grey-worm',
        'varys',
      ],
    },
    {
      at: 64,
      shown: [
        'jon-snow',
        'tyrion-lannister',
        'drogon',
        'jaime-lannister',
        'grey-worm',
      ],
    },
    {
      at: 65,
      shown: [
        'jon-snow',
        'jorah-mormont',
        'tyrion-lannister',
        'dickon-tarly',
        'drogon',
      ],
    },
    {
      at: 66,
      shown: [
        'jon-snow',
        'tyrion-lannister',
        'viserion',
        'night-king',
        'jorah-mormont',
      ],
    },
    {
      at: 67,
      shown: [
        'jon-snow',
        'cersei-lannister',
        'tyrion-lannister',
        'jorah-mormont',
        'viserion',
      ],
    },
  ],
  'jon-snow': [
    {
      at: 63,
      shown: [
        'daenerys-targaryen',
        'tyrion-lannister',
        'davos-seaworth',
        'sansa-stark',
      ],
    },
    {
      at: 64,
      shown: [
        'daenerys-targaryen',
        'theon-greyjoy',
        'davos-seaworth',
        'tyrion-lannister',
        'sansa-stark',
      ],
    },
    {
      at: 65,
      shown: [
        'daenerys-targaryen',
        'jorah-mormont',
        'gendry',
        'tyrion-lannister',
        'davos-seaworth',
      ],
    },
    {
      at: 66,
      shown: [
        'daenerys-targaryen',
        'jorah-mormont',
        'benjen-stark',
        'beric-dondarrion',
        'gendry',
      ],
    },
    {
      at: 67,
      shown: [
        'daenerys-targaryen',
        'cersei-lannister',
        'theon-greyjoy',
        'tyrion-lannister',
      ],
    },
  ],
  'tyrion-lannister': [
    {
      at: 62,
      shown: [
        'daenerys-targaryen',
        'jon-snow',
        'ellaria-sand',
        'grey-worm',
        'varys',
      ],
    },
    {
      at: 63,
      shown: [
        'jon-snow',
        'daenerys-targaryen',
        'grey-worm',
        'varys',
        'missandei',
      ],
    },
    {
      at: 64,
      shown: [
        'daenerys-targaryen',
        'jaime-lannister',
        'jon-snow',
        'grey-worm',
        'varys',
      ],
    },
    {
      at: 65,
      shown: [
        'daenerys-targaryen',
        'jaime-lannister',
        'randyll-tarly',
        'varys',
        'davos-seaworth',
      ],
    },
    {
      at: 66,
      shown: [
        'daenerys-targaryen',
        'jaime-lannister',
        'varys',
        'davos-seaworth',
        'jon-snow',
      ],
    },
    {
      at: 67,
      shown: [
        'cersei-lannister',
        'jaime-lannister',
        'daenerys-targaryen',
        'jon-snow',
        'varys',
      ],
    },
  ],
  'varys': [
    {
      at: 62,
      shown: [
        'daenerys-targaryen',
        'melisandre',
        'tyrion-lannister',
        'olenna-tyrell',
        'ellaria-sand',
      ],
    },
    {
      at: 63,
      shown: [
        'melisandre',
        'daenerys-targaryen',
        'tyrion-lannister',
        'ellaria-sand',
        'illyrio-mopatis',
      ],
    },
    {
      at: 65,
      shown: [
        'daenerys-targaryen',
        'tyrion-lannister',
        'melisandre',
        'ellaria-sand',
        'illyrio-mopatis',
      ],
    },
  ],
  'jorah-mormont': [
    { at: 62, shown: ['samwell-tarly', 'daenerys-targaryen', 'jeor-mormont'] },
    { at: 63, shown: ['samwell-tarly', 'daenerys-targaryen', 'jeor-mormont'] },
    {
      at: 65,
      shown: [
        'daenerys-targaryen',
        'jon-snow',
        'samwell-tarly',
        'jeor-mormont',
        'thoros-of-myr',
      ],
    },
    {
      at: 66,
      shown: [
        'daenerys-targaryen',
        'jon-snow',
        'thoros-of-myr',
        'jeor-mormont',
        'samwell-tarly',
      ],
    },
    {
      at: 67,
      shown: [
        'daenerys-targaryen',
        'jon-snow',
        'thoros-of-myr',
        'jeor-mormont',
        'samwell-tarly',
      ],
    },
  ],
  'theon-greyjoy': [
    {
      at: 62,
      shown: [
        'asha-greyjoy',
        'euron-greyjoy',
        'daenerys-targaryen',
        'sansa-stark',
      ],
    },
    {
      at: 64,
      shown: [
        'jon-snow',
        'asha-greyjoy',
        'euron-greyjoy',
        'sansa-stark',
        'daenerys-targaryen',
      ],
    },
    {
      at: 67,
      shown: [
        'jon-snow',
        'asha-greyjoy',
        'euron-greyjoy',
        'sansa-stark',
        'daenerys-targaryen',
      ],
    },
  ],
  'melisandre': [
    {
      at: 62,
      shown: [
        'daenerys-targaryen',
        'varys',
        'jon-snow',
        'davos-seaworth',
        'stannis-baratheon',
      ],
    },
    {
      at: 63,
      shown: [
        'varys',
        'daenerys-targaryen',
        'jon-snow',
        'davos-seaworth',
        'stannis-baratheon',
      ],
    },
  ],
  'davos-seaworth': [
    {
      at: 63,
      shown: [
        'jon-snow',
        'daenerys-targaryen',
        'missandei',
        'melisandre',
        'shireen-baratheon',
      ],
    },
    {
      at: 64,
      shown: [
        'jon-snow',
        'missandei',
        'daenerys-targaryen',
        'melisandre',
        'shireen-baratheon',
      ],
    },
    {
      at: 65,
      shown: [
        'gendry',
        'jon-snow',
        'tyrion-lannister',
        'missandei',
        'melisandre',
      ],
    },
    {
      at: 66,
      shown: [
        'gendry',
        'jon-snow',
        'tyrion-lannister',
        'missandei',
        'melisandre',
      ],
    },
  ],
  'asha-greyjoy': [
    {
      at: 62,
      shown: [
        'euron-greyjoy',
        'theon-greyjoy',
        'ellaria-sand',
        'daenerys-targaryen',
        'balon-greyjoy',
      ],
    },
    {
      at: 63,
      shown: [
        'euron-greyjoy',
        'cersei-lannister',
        'ellaria-sand',
        'theon-greyjoy',
        'daenerys-targaryen',
      ],
    },
  ],
  'missandei': [
    {
      at: 62,
      shown: [
        'grey-worm',
        'daenerys-targaryen',
        'tyrion-lannister',
        'daario-naharis',
      ],
    },
    {
      at: 64,
      shown: [
        'grey-worm',
        'jon-snow',
        'davos-seaworth',
        'daenerys-targaryen',
        'tyrion-lannister',
      ],
    },
  ],
  'grey-worm': [
    {
      at: 62,
      shown: [
        'missandei',
        'tyrion-lannister',
        'daenerys-targaryen',
        'daario-naharis',
      ],
    },
    {
      at: 63,
      shown: [
        'tyrion-lannister',
        'euron-greyjoy',
        'missandei',
        'daenerys-targaryen',
        'daario-naharis',
      ],
    },
  ],
}

/**
 * A card carried unchanged from one count through a later one: from the
 * snapshot that opens it to the count before the snapshot that drops or
 * rewrites it, or the show's end.
 */
const CARRIED: {
  from: number
  owner: string
  person: string
  through: number
}[] = [
  { owner: 'daenerys-targaryen', person: 'varys', from: 62, through: 63 },
  { owner: 'daenerys-targaryen', person: 'jon-snow', from: 67, through: 73 },
  {
    owner: 'daenerys-targaryen',
    person: 'cersei-lannister',
    from: 67,
    through: 73,
  },
  {
    owner: 'daenerys-targaryen',
    person: 'tyrion-lannister',
    from: 67,
    through: 73,
  },
  {
    owner: 'daenerys-targaryen',
    person: 'jorah-mormont',
    from: 67,
    through: 73,
  },
  { owner: 'daenerys-targaryen', person: 'viserion', from: 67, through: 73 },
  { owner: 'jon-snow', person: 'tyrion-lannister', from: 63, through: 64 },
  { owner: 'jon-snow', person: 'sansa-stark', from: 63, through: 64 },
  { owner: 'jon-snow', person: 'daenerys-targaryen', from: 67, through: 73 },
  { owner: 'jon-snow', person: 'cersei-lannister', from: 67, through: 73 },
  { owner: 'jon-snow', person: 'theon-greyjoy', from: 67, through: 73 },
  { owner: 'jon-snow', person: 'tyrion-lannister', from: 67, through: 73 },
  { owner: 'tyrion-lannister', person: 'varys', from: 62, through: 64 },
  { owner: 'tyrion-lannister', person: 'jon-snow', from: 63, through: 64 },
  { owner: 'tyrion-lannister', person: 'grey-worm', from: 63, through: 64 },
  {
    owner: 'tyrion-lannister',
    person: 'jaime-lannister',
    from: 65,
    through: 66,
  },
  { owner: 'tyrion-lannister', person: 'varys', from: 65, through: 73 },
  {
    owner: 'tyrion-lannister',
    person: 'davos-seaworth',
    from: 65,
    through: 66,
  },
  {
    owner: 'tyrion-lannister',
    person: 'cersei-lannister',
    from: 67,
    through: 73,
  },
  {
    owner: 'tyrion-lannister',
    person: 'jaime-lannister',
    from: 67,
    through: 73,
  },
  {
    owner: 'tyrion-lannister',
    person: 'daenerys-targaryen',
    from: 67,
    through: 73,
  },
  { owner: 'tyrion-lannister', person: 'jon-snow', from: 67, through: 73 },
  { owner: 'varys', person: 'daenerys-targaryen', from: 62, through: 64 },
  { owner: 'varys', person: 'tyrion-lannister', from: 62, through: 64 },
  { owner: 'varys', person: 'melisandre', from: 63, through: 73 },
  { owner: 'varys', person: 'ellaria-sand', from: 63, through: 73 },
  { owner: 'varys', person: 'illyrio-mopatis', from: 63, through: 73 },
  { owner: 'varys', person: 'daenerys-targaryen', from: 65, through: 73 },
  { owner: 'varys', person: 'tyrion-lannister', from: 65, through: 73 },
  {
    owner: 'jorah-mormont',
    person: 'daenerys-targaryen',
    from: 62,
    through: 64,
  },
  { owner: 'jorah-mormont', person: 'jeor-mormont', from: 62, through: 65 },
  { owner: 'jorah-mormont', person: 'samwell-tarly', from: 63, through: 73 },
  { owner: 'jorah-mormont', person: 'jon-snow', from: 66, through: 73 },
  { owner: 'jorah-mormont', person: 'thoros-of-myr', from: 66, through: 73 },
  { owner: 'jorah-mormont', person: 'jeor-mormont', from: 66, through: 73 },
  {
    owner: 'jorah-mormont',
    person: 'daenerys-targaryen',
    from: 67,
    through: 73,
  },
  { owner: 'theon-greyjoy', person: 'asha-greyjoy', from: 62, through: 66 },
  { owner: 'theon-greyjoy', person: 'euron-greyjoy', from: 62, through: 66 },
  {
    owner: 'theon-greyjoy',
    person: 'daenerys-targaryen',
    from: 62,
    through: 73,
  },
  { owner: 'theon-greyjoy', person: 'sansa-stark', from: 62, through: 73 },
  { owner: 'theon-greyjoy', person: 'jon-snow', from: 64, through: 66 },
  { owner: 'theon-greyjoy', person: 'jon-snow', from: 67, through: 73 },
  { owner: 'theon-greyjoy', person: 'asha-greyjoy', from: 67, through: 73 },
  { owner: 'theon-greyjoy', person: 'euron-greyjoy', from: 67, through: 73 },
  { owner: 'melisandre', person: 'daenerys-targaryen', from: 62, through: 73 },
  { owner: 'melisandre', person: 'jon-snow', from: 62, through: 73 },
  { owner: 'melisandre', person: 'davos-seaworth', from: 62, through: 73 },
  { owner: 'melisandre', person: 'stannis-baratheon', from: 62, through: 73 },
  { owner: 'melisandre', person: 'varys', from: 63, through: 73 },
  {
    owner: 'davos-seaworth',
    person: 'daenerys-targaryen',
    from: 63,
    through: 64,
  },
  { owner: 'davos-seaworth', person: 'melisandre', from: 63, through: 73 },
  {
    owner: 'davos-seaworth',
    person: 'shireen-baratheon',
    from: 63,
    through: 64,
  },
  { owner: 'davos-seaworth', person: 'missandei', from: 64, through: 73 },
  {
    owner: 'davos-seaworth',
    person: 'tyrion-lannister',
    from: 65,
    through: 73,
  },
  { owner: 'davos-seaworth', person: 'gendry', from: 66, through: 73 },
  { owner: 'davos-seaworth', person: 'jon-snow', from: 66, through: 73 },
  { owner: 'asha-greyjoy', person: 'theon-greyjoy', from: 62, through: 73 },
  {
    owner: 'asha-greyjoy',
    person: 'daenerys-targaryen',
    from: 62,
    through: 73,
  },
  { owner: 'asha-greyjoy', person: 'euron-greyjoy', from: 63, through: 73 },
  { owner: 'asha-greyjoy', person: 'cersei-lannister', from: 63, through: 73 },
  { owner: 'asha-greyjoy', person: 'ellaria-sand', from: 63, through: 73 },
  { owner: 'missandei', person: 'grey-worm', from: 62, through: 63 },
  { owner: 'missandei', person: 'daenerys-targaryen', from: 62, through: 73 },
  { owner: 'missandei', person: 'tyrion-lannister', from: 62, through: 73 },
  { owner: 'missandei', person: 'daario-naharis', from: 62, through: 63 },
  { owner: 'missandei', person: 'grey-worm', from: 64, through: 73 },
  { owner: 'missandei', person: 'jon-snow', from: 64, through: 73 },
  { owner: 'missandei', person: 'davos-seaworth', from: 64, through: 73 },
  { owner: 'grey-worm', person: 'missandei', from: 62, through: 73 },
  { owner: 'grey-worm', person: 'daenerys-targaryen', from: 62, through: 73 },
  { owner: 'grey-worm', person: 'daario-naharis', from: 62, through: 73 },
  { owner: 'grey-worm', person: 'tyrion-lannister', from: 63, through: 73 },
  { owner: 'grey-worm', person: 'euron-greyjoy', from: 63, through: 73 },
]

/** The show's last episode. */
const SHOW_END = 73

/** Ids in alphabetical order. */
function byId(a: string, b: string): number {
  return a.localeCompare(b)
}

const { archive } = loadedSeries('game-of-thrones')

/** An owner's show snapshots told in season 7, as episodes. */
function seasonSevenSteps(owner: string): number[] {
  const entity = archive.getCharacter(owner)
  if (entity === undefined) {
    throw new Error(`${owner} is not a character`)
  }

  return archive
    .datedOf(entity, 'relationships')
    .filter((entry) => toldIn(entry, 'episode'))
    .map(({ episode }) => episode)
    .filter((episode) => episode >= 61 && episode <= SHOW_END)
}

const OWNERS = Object.entries(STEPS).map(([owner, steps]) => ({ owner, steps }))

describe.each(LOCALES)(
  'Game of Thrones seventh-stage Dragonstone relationships in %s',
  (locale) => {
    checkPins(PINS, locale)

    it.each(PINS)(
      'types $owner’s card on $person at $unit $at',
      ({ owner, person, unit, at, type }) => {
        expect(typeOn([owner, person], [unit, at], locale)).toBe(type[locale])
      },
    )

    it.each(OWNERS)(
      'files $owner’s season-7 snapshots at the STEPS counts',
      ({ owner, steps }) => {
        expect(seasonSevenSteps(owner)).toStrictEqual(steps.map(({ at }) => at))
      },
    )

    it.each(CARRIED)(
      'carries $owner’s card on $person unchanged from episode $from to $through',
      ({ owner, person, from, through }) => {
        const opened = cardOn([owner, person], ['episode', from], locale)

        expect(opened).toBeDefined()
        for (let count = from + 1; count <= through; count += 1) {
          expect(
            cardOn([owner, person], ['episode', count], locale),
            `episode ${String(count)}`,
          ).toBe(opened)
        }
      },
    )

    it.each(OWNERS)(
      'shows $owner’s season-7 cards from each snapshot to the next',
      ({ owner, steps }) => {
        for (const [index, { at, shown }] of steps.entries()) {
          const next = steps[index + 1]?.at ?? SHOW_END + 1

          for (let count = at; count < next; count += 1) {
            expect(
              people(owner, ['episode', count], locale).toSorted(byId),
              `${owner} at episode ${String(count)}`,
            ).toStrictEqual(shown.toSorted(byId))
          }
        }
      },
    )
  },
)
