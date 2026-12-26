import { inAlliance } from '~/data/series/one-piece/steps'

import type { OnePieceSaga } from './saga'
import { skypieaChronicles } from './skypiea.chronicle'
import { skypieaRelationships } from './skypiea.relationships'

/**
 * The Sky Island saga, episodes 136 to 206: a fallen ship from the clouds,
 * a town that laughs at dreams, and an island above the sea.
 */

const SHANDIA = { it: 'Guerrieri shandia', en: 'Shandia warriors' }
const SHANDIA_WARRIOR = { it: 'Guerriero shandia', en: 'Shandia warrior' }
const SKY_ISLAND = { it: 'Skypiea', en: 'Skypiea' }
const ENEL_PRIESTS = { it: 'Sacerdoti di Ener', en: 'Enel’s priests' }
const ENEL_PRIEST = { it: 'Sacerdote di Ener', en: 'One of Enel’s priests' }
const GODS_ARMY_PRIEST = {
  it: 'Guerrieri di Ener, sacerdote',
  en: 'God’s Army, priest',
}
const FORMER_PRIEST = {
  it: 'Ex sacerdote di Ener',
  en: 'Former priest of Enel',
}
const FORMER_COMMANDER = {
  it: 'Ex comandante dei guerrieri sacri',
  en: 'Former commander of the Divine Soldiers',
}
const OHMS_DOG = { it: 'Cane di Ohm', en: 'Ohm’s dog' }
const FORMER_WARLORD_ROLE = {
  it: 'Ex membro della Flotta dei Sette',
  en: 'Former Warlord',
}

/** Kuma after his rescue, on three steps that differ by tag alone. */
/** From the flashback that tells his birth and his years in Sorbet. */
const KUMA_OF_SORBET = {
  it: 'Ex membro della Flotta dei Sette; schiavo dei Nobili Mondiali, liberato; nato nel Regno di Sorbet, poi suo re; un tempo ufficiale dell’Armata Rivoluzionaria',
  en: 'Former Warlord; slave of the World Nobles, freed; born in the Sorbet Kingdom, later its king; once a Revolutionary Army officer',
}

export const skypiea: OnePieceSaga = {
  name: { it: 'Saga di Skypiea', en: 'Skypiea Saga' },
  entries: [
    {
      id: 'jaya-arc',
      kind: 'arc',
      revealedAtEpisode: 144,
      revealedAtChapter: 218,
      name: { it: 'Jaya', en: 'Jaya' },
      summary: {
        it: 'Una nave cade dal cielo, il Log Pose punta dritto verso l’alto, e Robin dice che lassù deve esserci un’isola.',
        en: 'A ship falls out of the sky, the Log Pose points straight up, and Robin says there must be an island up there.',
      },
      visual: { art: 'jaya-arc', tint: 'orange' },
    },
    {
      id: 'jaya',
      kind: 'place',
      revealedAtEpisode: 146,
      revealedAtChapter: 222,
      name: { it: 'Jaya', en: 'Jaya' },
      summary: {
        it: 'Un’isola primaverile della Rotta Maggiore. Nel suo porto, Mock Town, i pirati bevono, ridono e si azzuffano per strada.',
        en: 'A spring island on the Grand Line. In its port, Mock Town, pirates drink, laugh and brawl in the streets.',
      },
      visual: { art: 'jaya', tint: 'ocher' },
    },
    {
      id: 'masira',
      kind: 'character',
      revealedAtEpisode: 144,
      revealedAtChapter: 222,
      name: { it: 'Masira', en: 'Masira' },
      summary: {
        it: 'Il Re dei Recuperi: un omone dall’aria da scimmia, con tuta arancione, occhialoni e cuffie, che reclama ogni nave affondata nel suo tratto di mare e la riporta a galla soffiandoci dentro aria.',
        en: 'The Salvage King, a huge ape-like man in an orange jumpsuit, goggles and headphones, who claims every ship that sinks in his stretch of sea and raises it by blowing air into it.',
      },
      visual: { art: 'masira', tint: 'orange' },
    },
    {
      id: 'shoujou',
      kind: 'character',
      revealedAtEpisode: 147,
      revealedAtChapter: 226,
      name: { it: 'Orangutan', en: 'Shoujou' },
      summary: {
        it: 'Il Re del Sonar: un colosso che pretende una tassa da chi passa nel suo tratto di mare e con la voce manda onde sonore che fanno a pezzi le navi.',
        en: 'The Sonar King, a giant who charges a toll to anyone crossing his stretch of sea, and sends out sound waves with his voice that shake ships to pieces.',
      },
      visual: { art: 'shoujou', tint: 'violet' },
    },
    {
      id: 'bellamy',
      kind: 'character',
      revealedAtEpisode: 146,
      revealedAtChapter: 224,
      name: { it: 'Bellamy', en: 'Bellamy' },
      summary: {
        it: 'Il pirata che tiene Mock Town in pugno: pesta un capitano che lo ha battuto a carte e ride di chiunque creda ancora in un’isola nel cielo.',
        en: 'The pirate who runs Mock Town: he beats up a captain who won a hand of cards against him, and laughs at anyone who still believes in an island in the sky.',
      },
      visual: { art: 'bellamy', tint: 'azure' },
    },
    {
      id: 'roshio',
      kind: 'character',
      revealedAtEpisode: 146,
      revealedAtChapter: 224,
      // Rounded up to 224, the chapter that files Bellamy, whom the text names.
      name: { it: 'Roshio', en: 'Roshio' },
      summary: {
        it: 'Un capitano pirata con lunghi dreadlock bianchi e il simbolo di un impiccato sulla fascia, che a Mock Town vince una mano a carte contro l’uomo sbagliato.',
        en: 'A pirate captain with long white dreadlocks and a hanged-man mark on his headband, who wins a hand of cards in Mock Town against the wrong man.',
      },
      visual: { art: 'roshio', tint: 'red' },
    },
    {
      id: 'sarquiss',
      kind: 'character',
      revealedAtEpisode: 146,
      revealedAtChapter: 224,
      // Rounded up to 224, the chapter that files Bellamy, whom the text names.
      name: { it: 'Cirkeys', en: 'Sarquiss' },
      summary: {
        it: 'Il braccio destro di Bellamy a Mock Town, un uomo alto con una pelliccia bianca e gli occhiali colorati, che getta soldi agli sconosciuti perché si comprino dei vestiti decenti.',
        en: 'Bellamy’s right hand in Mock Town, a tall man in a white fur coat and tinted glasses who throws money at strangers so they can buy themselves some decent clothes.',
      },
      visual: { art: 'sarquiss', tint: 'magenta' },
    },
    {
      id: 'montblanc-cricket',
      kind: 'character',
      revealedAtEpisode: 148,
      revealedAtChapter: 229,
      name: { it: 'Montblanc Cricket', en: 'Montblanc Cricket' },
      summary: {
        it: 'Un sub con i capelli a forma di castagna, che vive su Jaya in una casetta dietro la sagoma di un castello e si immerge ogni giorno per chiudere i conti con l’antenato che gli ha rovinato la vita.',
        en: 'A diver with hair shaped like a chestnut, who lives on Jaya in a small house behind a cut-out castle, and goes down every day to settle accounts with the ancestor who ruined his life.',
      },
      visual: { art: 'montblanc-cricket', tint: 'ocher' },
    },
    {
      id: 'marshall-d-teach',
      kind: 'character',
      revealedAtEpisode: 151,
      revealedAtChapter: 234,
      name: { it: 'Marshall D. Teach', en: 'Marshall D. Teach' },
      // The man Ace says he is hunting.
      shortNames: {
        add: [
          {
            episode: 95,
            chapter: 159,
            name: { it: 'Barbanera', en: 'Blackbeard' },
          },
        ],
      },
      summary: {
        it: 'L’uomo che a Mock Town rideva davanti a una torta di ciliegie dicendo che i sogni degli uomini non finiscono mai, e che un tempo navigava con Barbabianca.',
        en: 'The man who laughed in Mock Town over a cherry pie and said that the dreams of men never end, and who once sailed under Whitebeard.',
      },
      visual: { art: 'marshall-d-teach', tint: 'violet' },
    },
    {
      id: 'bartholomew-kuma',
      kind: 'character',
      revealedAtEpisode: 151,
      revealedAtChapter: 233,
      name: { it: 'Orso Bartholomew', en: 'Bartholomew Kuma' },
      summary: {
        it: 'Un uomo gigantesco della Flotta dei Sette, che risponde alla convocazione del Governo Mondiale a Marijoa prima di quasi tutti gli altri, con una bibbia in mano.',
        en: 'A towering man among the Seven Warlords, who answers the World Government’s summons to Mary Geoise ahead of almost all the others, a Bible in his hand.',
      },
      visual: { art: 'bartholomew-kuma', tint: 'sand' },
    },
    {
      id: 'sengoku',
      kind: 'character',
      revealedAtEpisode: 151,
      revealedAtChapter: 234,
      name: { it: 'Sengoku', en: 'Sengoku' },
      summary: {
        it: 'Il grand’ammiraglio della Marina, che presiede la riunione della Flotta dei Sette con una capra al fianco.',
        en: 'The fleet admiral of the Marines, who presides over the Warlords’ meeting with a goat at his side.',
      },
      visual: { art: 'sengoku', tint: 'yellow' },
    },
    {
      id: 'edward-newgate',
      kind: 'character',
      revealedAtEpisode: 151,
      revealedAtChapter: 234,
      name: { it: 'Edward Newgate', en: 'Edward Newgate' },
      // Smoker calls Ace one of the Whitebeard Pirates’ commanders.
      shortNames: {
        add: [
          {
            episode: 94,
            chapter: 157,
            name: { it: 'Barbabianca', en: 'Whitebeard' },
          },
        ],
      },
      summary: {
        it: 'Barbabianca, il capitano della ciurma che porta il suo nome: un gigante attaccato alle flebo che beve sakè dalla botte e non dà retta all’infermiera che gli dice di smettere.',
        en: 'Whitebeard, captain of the pirate crew that bears his name: a giant on a drip who drinks sake from the barrel and does not listen to the nurse who tells him to stop.',
      },
      visual: { art: 'edward-newgate', tint: 'ivory' },
    },
    {
      id: 'donquixote-doflamingo',
      kind: 'character',
      revealedAtEpisode: 151,
      revealedAtChapter: 233,
      name: { it: 'Donquijote Do Flamingo', en: 'Donquixote Doflamingo' },
      // The broker’s name, said to be his.
      shortNames: {
        add: [
          { episode: 599, chapter: 673, name: { it: 'Joker', en: 'Joker' } },
        ],
      },
      summary: {
        it: 'Un membro della Flotta dei Sette con un cappotto di piume rosa e occhiali da sole, uno dei primi due a rispondere alla convocazione del Governo Mondiale a Marijoa.',
        en: 'A member of the Seven Warlords in a pink feather coat and sunglasses, one of the first two to answer the World Government’s summons to Mary Geoise.',
      },
      visual: { art: 'donquixote-doflamingo', tint: 'flamingo' },
    },
    {
      id: 'rockstar',
      kind: 'character',
      revealedAtEpisode: 151,
      revealedAtChapter: 234,
      name: { it: 'Rockstar', en: 'Rockstar' },
      summary: {
        it: 'Un nuovo arrivato fra i Pirati del Rosso, con i capelli rossi a punte e una sciabola al fianco, mandato per mare a consegnare nelle mani di Barbabianca una lettera del suo capitano.',
        en: 'A new man in the Red Hair Pirates, red hair spiked up and a sabre at his hip, sent across the sea to put a letter from his captain into Whitebeard’s hands.',
      },
      visual: { art: 'rockstar', tint: 'vermilion' },
    },
    {
      id: 'marco',
      kind: 'character',
      // Seen on Whitebeard's deck at 151, named only when Shanks greets him at 316.
      revealedAtEpisode: 316,
      revealedAtChapter: 434,
      name: { it: 'Marco', en: 'Marco' },
      summary: {
        it: 'Il comandante della prima divisione dei Pirati di Barbabianca, che resta in piedi quando Shanks sale a bordo e risponde alla sua offerta di unirsi a lui con un “Sta’ zitto”.',
        en: 'The first division commander of the Whitebeard Pirates, who stays on his feet when Shanks comes aboard and answers his offer to join him with “Shut up”.',
      },
      visual: { art: 'marco', tint: 'cyan' },
    },
    {
      id: 'skypiea',
      kind: 'arc',
      revealedAtEpisode: 153,
      revealedAtChapter: 237,
      name: { it: 'Skypiea', en: 'Skypiea' },
      summary: {
        it: 'Un’isola sospesa sopra il mare, raggiunta da una corrente che spara le navi verso l’alto.',
        en: 'An island suspended above the sea, reached by a current that fires ships upward.',
      },
      visual: { art: 'skypiea', tint: 'azure' },
    },
    {
      id: 'gan-fall',
      kind: 'character',
      revealedAtEpisode: 153,
      revealedAtChapter: 241,
      name: { it: 'Gan Foll', en: 'Gan Fall' },
      summary: {
        it: 'Un vecchio cavaliere in armatura che gira le nuvole con una lancia, in sella a un cavallo alato, e soccorre chi trova nei guai.',
        en: 'An old knight in full armour who rides the clouds with a lance, on a winged horse, and helps whoever he finds in trouble.',
      },
      visual: { art: 'gan-fall', tint: 'ivory' },
    },
    {
      id: 'pierre',
      kind: 'character',
      revealedAtEpisode: 153,
      revealedAtChapter: 241,
      // Rounded up to 241, the chapter that files Gan Fall, whom the text names.
      name: { it: 'Pierre', en: 'Pierre' },
      summary: {
        it: 'La cavalcatura di Gan Foll, un grosso uccello rosa a pois rossi che sa trasformarsi in un cavallo alato, senza stupire granché nessuno.',
        en: 'Gan Fall’s mount, a big pink bird spotted with red that can turn itself into a winged horse, to nobody’s great amazement.',
      },
      visual: { art: 'pierre', tint: 'pink' },
    },
    {
      id: 'wyper',
      kind: 'character',
      // Chapter 249 takes off his mask and introduces the Shandia (#2329).
      revealedAtEpisode: 163,
      revealedAtChapter: 249,
      name: { it: 'Wiper', en: 'Wyper' },
      summary: {
        it: 'Un guerriero shandia che piomba sulle nuvole con i pattini ai piedi e un bazooka in spalla, e non tratta con nessuno.',
        en: 'A Shandia warrior who comes in over the clouds on skates with a bazooka on his shoulder and treats with nobody.',
      },
      visual: { art: 'wyper', tint: 'wine' },
    },
    {
      id: 'kamakiri',
      kind: 'character',
      revealedAtEpisode: 163,
      revealedAtChapter: 280,
      name: { it: 'Kamakiri', en: 'Kamakiri' },
      summary: {
        it: 'Un guerriero shandia con la cresta alta e occhiali tondi dalle lenti rosse, che avverte Aisa che, se continua ad andare a Upper Yard, ci lascerà la pelle.',
        en: 'A Shandia warrior with a high crest and round red glasses, who warns Aisa that she will be killed if she keeps going to Upper Yard.',
      },
      visual: { art: 'kamakiri', tint: 'green' },
    },
    {
      id: 'braham',
      kind: 'character',
      revealedAtEpisode: 164,
      revealedAtChapter: 280,
      name: { it: 'Braham', en: 'Braham' },
      summary: {
        it: 'Un guerriero shandia con il cappello calato sulla metà superiore del viso, che ferma Aisa all’ingresso della riunione dei guerrieri e poi parte con gli altri all’attacco di Upper Yard.',
        en: 'A Shandia warrior whose hat hides the top half of his face, who stops Aisa at the entrance to the warriors’ meeting and then joins the attack on Upper Yard.',
      },
      visual: { art: 'braham', tint: 'ocher' },
    },
    {
      id: 'genbo',
      kind: 'character',
      revealedAtEpisode: 164,
      revealedAtChapter: 280,
      name: { it: 'Genbo', en: 'Genbo' },
      summary: {
        it: 'Un guerriero shandia grosso il doppio dei suoi compagni, che si carica sulle spalle un bazooka e lo maneggia come un fucile.',
        en: 'A Shandia warrior twice the size of his companions, who shoulders a bazooka and handles it like a rifle.',
      },
      visual: { art: 'genbo', tint: 'sand' },
    },
    {
      id: 'laki',
      kind: 'character',
      // Named at 163, unarmed at the meeting; filed at 165 (chapter 252),
      // where she first fires her rifle, at Holy.
      revealedAtEpisode: 165,
      revealedAtChapter: 280,
      name: { it: 'Laki', en: 'Laki' },
      summary: {
        it: 'Una guerriera shandia con un lungo fucile, che promette ad Aisa di riempirle il sacchetto di terra di Upper Yard e combatte accanto a Wiper nell’attacco alla foresta.',
        en: 'A Shandia warrior with a long rifle, who promises to fill Aisa’s little bag with soil from Upper Yard and fights beside Wyper in the attack on the forest.',
      },
      visual: { art: 'laki', tint: 'lavender' },
    },
    {
      id: 'aisa',
      kind: 'character',
      revealedAtEpisode: 163,
      revealedAtChapter: 250,
      name: { it: 'Aisa', en: 'Aisa' },
      summary: {
        it: 'Una bambina shandia con una borsetta a tracolla, che va di nascosto a Upper Yard anche se tutti le dicono di non farlo.',
        en: 'A Shandia child with a little bag at her side, who slips off to Upper Yard however often she is told not to.',
      },
      visual: { art: 'aisa', tint: 'pink' },
    },
    {
      id: 'su',
      kind: 'character',
      revealedAtEpisode: 154,
      revealedAtChapter: 240,
      name: { it: 'Suu', en: 'Su' },
      summary: {
        it: 'Una piccola volpe delle nuvole chiara, con gli occhi socchiusi e una lunga coda, che viaggia in braccio a una ragazza con le ali e segue gli stranieri dalla spiaggia fino a cena.',
        en: 'A small pale cloud fox with squinting eyes and a long tail, who rides in a winged girl’s arms and follows the strangers from the beach home to dinner.',
      },
      visual: { art: 'su', tint: 'lavender' },
    },
    {
      id: 'upper-yard',
      kind: 'place',
      revealedAtEpisode: 154,
      revealedAtChapter: 240,
      name: { it: 'Upper Yard', en: 'Upper Yard' },
      summary: {
        it: 'Un’isola a pochi minuti di waver dalla spiaggia dove sbarca la ciurma, in cui nessuno deve mettere piede.',
        en: 'An island a short Waver ride from the beach where the crew lands, where no one may set foot.',
      },
      visual: { art: 'upper-yard', tint: 'green' },
    },
    {
      id: 'conis',
      kind: 'character',
      revealedAtEpisode: 155,
      revealedAtChapter: 242,
      name: { it: 'Konis', en: 'Conis' },
      summary: {
        it: 'Una ragazza con le ali di Angel Beach, che accoglie gli stranieri con la sua arpa e la sua volpe delle nuvole.',
        en: 'A winged girl from Angel Beach who greets strangers with her harp and her pet cloud fox.',
      },
      visual: { art: 'conis', tint: 'ice' },
    },
    {
      id: 'pagaya',
      kind: 'character',
      revealedAtEpisode: 155,
      revealedAtChapter: 242,
      name: { it: 'Pagaya', en: 'Pagaya' },
      summary: {
        it: 'Il padre di Konis, un uomo mite che costruisce e ripara barche a dial, e lascia provare agli stranieri il suo waver.',
        en: 'Conis’s father, a mild man who builds and repairs dial boats, and lets the strangers try out his Waver.',
      },
      visual: { art: 'pagaya', tint: 'teal' },
    },
    {
      id: 'mckinley',
      kind: 'character',
      revealedAtEpisode: 156,
      revealedAtChapter: 242,
      name: { it: 'McKinley', en: 'McKinley' },
      summary: {
        it: 'Il capitano dei Berretti Bianchi di Skypiea, un ufficiale alato con un cappotto a mantella che si avvicina agli stranieri strisciando sulla spiaggia e legge loro le multe.',
        en: 'The captain of Skypiea’s White Berets, a winged officer in a caped coat who crawls up to strangers on the beach and reads them their fines.',
      },
      visual: { art: 'mckinley', tint: 'blue' },
    },
    {
      id: 'enel',
      kind: 'character',
      revealedAtEpisode: 167,
      revealedAtChapter: 256,
      // Named as Skypiea’s god at 155, long before he shows himself to his priests at 167.
      nameSaidAt: 155,
      name: { it: 'Ener', en: 'Enel' },
      summary: {
        it: 'Il Dio di Skypiea, seduto sopra un tamburo d’oro con altri quattro alle spalle, che sa che cosa dicono i suoi sudditi senza doverli ascoltare.',
        en: 'The God of Skypiea, sitting above a golden drum with four more at his back, who knows what his subjects are saying without having to listen.',
      },
      visual: { art: 'enel', tint: 'yellow' },
    },
    {
      id: 'angel-island',
      kind: 'place',
      revealedAtEpisode: 158,
      revealedAtChapter: 244,
      name: { it: 'Angel Island', en: 'Angel Island' },
      summary: {
        it: 'L’isola dove vivono gli abitanti di Skypiea, fatta tutta di nuvola, con una spiaggia dove approdano gli stranieri, una via piena di negozi e un molo pieno di barche dalle forme strane.',
        en: 'The island where Skypiea’s people live, made entirely of cloud, with a beach where strangers come ashore, a street full of shops and a wharf full of oddly shaped boats.',
      },
      visual: { art: 'angel-island', tint: 'ice' },
    },
    {
      id: 'satori',
      kind: 'character',
      revealedAtEpisode: 160,
      revealedAtChapter: 256,
      // Rounded up to 256, the chapter that files Enel, whom the text names.
      name: { it: 'Satori', en: 'Satori' },
      summary: {
        it: 'Un sacerdote di Ener che aspetta gli intrusi in mezzo a sfere di nuvola identiche fra loro, ognuna con una sorpresa dentro.',
        en: 'One of Enel’s priests, waiting for intruders among identical cloud spheres, each with a surprise inside.',
      },
      visual: { art: 'satori', tint: 'flamingo' },
    },
    {
      id: 'shura',
      kind: 'character',
      revealedAtEpisode: 162,
      revealedAtChapter: 260,
      name: { it: 'Shura', en: 'Shura' },
      summary: {
        it: 'Un sacerdote di Ener che sorvola Upper Yard in sella a un enorme uccello e combatte con una lancia che dà fuoco a tutto ciò che colpisce.',
        en: 'One of Enel’s priests, who rides a huge bird over Upper Yard and fights with a lance that sets fire to whatever it strikes.',
      },
      visual: { art: 'shura', tint: 'red' },
    },
    {
      id: 'gedatsu',
      kind: 'character',
      revealedAtEpisode: 166,
      revealedAtChapter: 254,
      // The anime captions him at 164, but his texts are true at 166. The manga
      // names him in a caption at the shrine, once the priests have been
      // summoned (ch 254 p.9).
      name: { it: 'Gedatsu', en: 'Gedatsu' },
      summary: {
        it: 'Un sacerdote di Ener, un uomo alto con una fila di ciuffi dritti in testa, che combatte contro gli shandia quando attaccano Upper Yard.',
        en: 'One of Enel’s priests, a tall man with a row of tufts standing up on his head, who fights the Shandia when they raid Upper Yard.',
      },
      visual: { art: 'gedatsu', tint: 'acid' },
    },
    {
      id: 'ohm',
      kind: 'character',
      revealedAtEpisode: 166,
      revealedAtChapter: 253,
      // The anime captions him at 164, but his texts are true at 166. Both
      // name him on screen in the same scene: "Wait, Ohm" (ch 253 p.3).
      name: { it: 'Ohm', en: 'Ohm' },
      summary: {
        it: 'Un sacerdote di Ener, un uomo calvo con piccoli occhiali scuri, che combatte con una spada e va in battaglia in piedi sulla testa di un enorme cane bianco.',
        en: 'One of Enel’s priests, a bald man with small dark glasses who fights with a sword and rides into battle on the head of an enormous white dog.',
      },
      visual: { art: 'ohm', tint: 'ivory' },
    },
    {
      id: 'fuza',
      kind: 'character',
      revealedAtEpisode: 169,
      revealedAtChapter: 260,
      // Rounded up to 260, the chapter that files Shura, whom the text names.
      name: { it: 'Fuza', en: 'Fuza' },
      summary: {
        it: 'Un enorme uccello viola che porta in groppa un sacerdote di Ener sopra la foresta e sputa fuoco su chiunque lui stia combattendo.',
        en: 'An enormous purple bird that carries one of Enel’s priests over the forest on its back and breathes fire on whoever he is fighting.',
      },
      visual: { art: 'fuza', tint: 'violet' },
    },
    {
      id: 'yama',
      kind: 'character',
      revealedAtEpisode: 172,
      revealedAtChapter: 261,
      name: { it: 'Yama', en: 'Yama' },
      summary: {
        it: 'Il comandante dei guerrieri sacri di Ener, un uomo enorme e tondo dagli arti piccoli ma fortissimi, con una fascia piena di axe dial, che piomba sui nemici con tutto il suo peso.',
        en: 'The commander of Enel’s Divine Soldiers, a huge round man with small but powerful limbs and a sash full of axe dials, who comes down on his enemies with his whole weight.',
      },
      visual: { art: 'yama', tint: 'orange' },
    },
    {
      id: 'holy',
      kind: 'character',
      revealedAtEpisode: 164,
      revealedAtChapter: 251,
      // Named at ch 251 p.9 (VIZ); the line with the name is unconfirmed for
      // episode 164. Ohm opens later (166/253), so the texts do not name him.
      name: { it: 'Holy', en: 'Holy' },
      summary: {
        it: 'Un enorme cane dal pelo chiaro con la lingua di fuori, che corre con un sacerdote di Ener e gli sta sempre accanto.',
        en: 'An enormous pale dog with his tongue hanging out, who runs with one of Enel’s priests and stays at his side.',
      },
      visual: { art: 'holy', tint: 'sand' },
    },
    {
      id: 'shandia-chief',
      kind: 'character',
      revealedAtEpisode: 181,
      revealedAtChapter: 275,
      name: { it: 'Capo degli Shandia', en: 'Shandia Chief' },
      // The Shandia are his people; “capo” is the Italian word for chief.
      shortNames: { drop: ['Shandia', 'Capo'] },
      summary: {
        it: 'Il vecchio capo degli Shandia, con la testa di una bestia per elmo e un bastone in mano, che ai bambini del villaggio ha insegnato che cosa il suo popolo ha perso insieme alla sua terra.',
        en: 'The old chief of the Shandia, a beast’s head worn for a helmet and a staff in his hand, who taught the village children what their people lost along with their land.',
      },
      visual: { art: 'shandia-chief', tint: 'ocher' },
    },
    {
      id: 'montblanc-noland',
      kind: 'character',
      revealedAtEpisode: 187,
      revealedAtChapter: 292,
      // Named with his picture book, Noland the Liar, in chapter 227 and
      // episode 148, where Cricket says he descends from him.
      nameSaidAt: 148,
      name: { it: 'Montblanc Noland', en: 'Montblanc Noland' },
      summary: {
        it: 'L’esploratore che quattrocento anni fa torna dal mare parlando di una città d’oro e finisce giustiziato come bugiardo perché non sa mostrarla.',
        en: 'The explorer who comes back from the sea four hundred years ago with a tale of a city of gold, and is executed as a liar when he cannot show it.',
      },
      visual: { art: 'montblanc-noland', tint: 'green' },
    },
    {
      id: 'kalgara',
      kind: 'character',
      revealedAtEpisode: 187,
      revealedAtChapter: 292,
      name: { it: 'Calgara', en: 'Kalgara' },
      summary: {
        it: 'Il grande guerriero shandia di quattrocento anni fa, che caccia dalla sua isola ogni intruso.',
        en: 'The great warrior of the Shandia four hundred years ago, who drives every intruder off his island.',
      },
      visual: { art: 'kalgara', tint: 'vermilion' },
    },
    {
      id: 'seto',
      kind: 'character',
      revealedAtEpisode: 187,
      revealedAtChapter: 292,
      // Rounded up to 292, the chapter that files Kalgara, whom the text names.
      name: { it: 'Set', en: 'Seto' },
      summary: {
        it: 'Un giovane shandia di quattrocento anni fa che vuole diventare un guerriero come Calgara, ed è il primo del suo villaggio a incontrare gli stranieri venuti a curarlo.',
        en: 'A young Shandia of four hundred years ago who wants to become a warrior like Kalgara, and is the first of his village to meet the strangers who come to cure it.',
      },
      visual: { art: 'seto', tint: 'acid' },
    },
    {
      id: 'mousse',
      kind: 'character',
      revealedAtEpisode: 187,
      revealedAtChapter: 288,
      name: { it: 'Musse', en: 'Mousse' },
      summary: {
        it: 'Una giovane shandia di quattrocento anni fa, scelta come l’offerta che dovrebbe salvare il suo villaggio dalla febbre.',
        en: 'A young Shandia woman of four hundred years ago, chosen as the offering that is meant to save her village from the fever.',
      },
      visual: { art: 'mousse', tint: 'lavender' },
    },
    {
      id: 'nola',
      kind: 'character',
      revealedAtEpisode: 189,
      revealedAtChapter: 292,
      name: { it: 'Nola', en: 'Nola' },
      summary: {
        it: 'Un serpente gigantesco dell’Upper Yard che inghiotte le persone intere e che, quattrocento anni fa, era un giovane serpente tra le rovine dove gli Shandia venivano a suonare la campana d’oro.',
        en: 'A gigantic snake of Upper Yard that swallows people whole, and that four hundred years ago was a young snake in the ruins where the Shandia came to ring the golden bell.',
      },
      visual: { art: 'nola', tint: 'azure' },
    },
  ],

  dossiers: {
    'masira': {
      chronicle: skypieaChronicles.masira,
      relationships: skypieaRelationships.masira,
      role: {
        it: 'Capitano e recuperatore di relitti',
        en: 'Captain and salvager',
      },
      log: {
        it: 'Comanda una ciurma che canta mentre lavora. Quando una nave cade dal cielo e affonda accanto alla Going Merry, arriva, si presenta come il Re dei Recuperi e dice che tutto ciò che affonda nelle sue acque è suo. Riporta a galla il relitto soffiandoci dentro aria con un tubo, e si tuffa di persona quando qualcuno là sotto attacca i suoi uomini.',
        en: 'He commands a crew that sings while it works. When a ship falls out of the sky and sinks beside the Going Merry, he arrives, introduces himself as the Salvage King and says that anything that sinks in his waters is his. He raises the wreck by blowing air into it through a tube, and dives in himself when something down there attacks his men.',
      },
      status: [{ episode: 144, value: 'alive' }],
      affiliation: [
        {
          episode: 144,
          chapter: 222,
          factions: ['masira-pirates'],
          value: {
            it: 'Pirati di Masira, capitano; recuperatore di relitti',
            en: 'Masira Pirates, captain; salvager',
          },
        },
        // The Alliance is named in chapter 228, episode 148, in Cricket’s house:
        // held to the chapter that opens Cricket.
        {
          episode: 148,
          chapter: 229,
          factions: ['masira-pirates', 'saruyama-alliance'],
          value: {
            it: 'Pirati di Masira, capitano; Alleanza Saruyama; recuperatore di relitti',
            en: 'Masira Pirates, captain; Saruyama Alliance; salvager',
          },
        },
      ],
      epithet: [
        {
          episode: 144,
          value: { it: 'Il Re dei Recuperi', en: 'Salvage King' },
        },
      ],
    },
    'shoujou': {
      chronicle: skypieaChronicles.shoujou,
      relationships: skypieaRelationships.shoujou,
      role: { it: 'Capitano pirata', en: 'Pirate captain' },
      log: {
        it: 'Come Masira, dice che quel tratto di mare è suo, e chi vuole passare deve pagare. Spera di prendere il posto lasciato libero da Crocodile nella Flotta dei Sette. Quando sente che la ciurma ha battuto Masira attacca per vendicarlo, con onde sonore che sfasciano la loro nave e anche la sua.',
        en: 'Like Masira, he says that stretch of sea is his, and anyone who wants to pass has to pay. He hopes to take the seat Crocodile left empty among the Seven Warlords. When he hears the crew beat Masira he attacks to avenge him, with sound waves that wreck their ship and his own as well.',
      },
      status: [{ episode: 147, chapter: 226, value: 'alive' }],
      affiliation: [
        {
          episode: 147,
          chapter: 226,
          factions: ['shoujou-pirates'],
          value: {
            it: 'Pirati di Orangutan, capitano',
            en: 'Shoujou Pirates, captain',
          },
        },
        // As Masira’s: held to the chapter that opens Cricket.
        {
          episode: 148,
          chapter: 229,
          factions: ['shoujou-pirates', 'saruyama-alliance'],
          value: {
            it: 'Pirati di Orangutan, capitano; Alleanza Saruyama',
            en: 'Shoujou Pirates, captain; Saruyama Alliance',
          },
        },
      ],
      epithet: [
        { episode: 147, value: { it: 'Il Re del Sonar', en: 'Sonar King' } },
      ],
    },
    'bellamy': {
      chronicle: skypieaChronicles.bellamy,
      relationships: skypieaRelationships.bellamy,
      role: [
        {
          episode: 146,
          chapter: 224,
          value: {
            it: 'Capitano dei Pirati di Bellamy',
            en: 'Captain of the Bellamy Pirates',
          },
        },
        // Back at Dressrosa without his crew, chapter 706, episode 635.
        {
          episode: 635,
          chapter: 706,
          value: {
            it: 'Ex capitano dei Pirati di Bellamy',
            en: 'Former captain of the Bellamy Pirates',
          },
        },
        // The cover of chapter 915, as his affiliation says.
        {
          episode: 902,
          chapter: 915,
          source: 'chapter',
          value: { it: 'Tintore', en: 'Dyer' },
        },
      ],
      log: {
        it: 'Comanda una ciurma pirata e ha una taglia di cinquantacinque milioni di berry, e a Mock Town nessuno osa contraddire lui o i suoi uomini. La sua ciurma ha preso in affitto l’intero albergo della città. A una partita a carte ha accusato di barare l’uomo che lo aveva battuto, e lo ha steso in strada.',
        en: 'He captains a pirate crew with a bounty of fifty-five million berries on his head, and nobody in Mock Town dares contradict him or his men. His crew has rented the whole of the town’s hotel. Over a game of cards he accused the man who beat him of cheating, and beat him down in the street.',
      },
      status: [
        { episode: 146, chapter: 224, value: 'alive' },
        // Episode 207 adapts chapter 303: Doflamingo makes Sarquiss cut him
        // down in Mock Town, and the story leaves him there.
        { episode: 207, chapter: 303, value: 'unknown' },
        // Episode 633 adapts chapter 704: he is back, named among the
        // fighters in the Corrida Colosseum.
        { episode: 633, chapter: 704, value: 'alive' },
      ],
      affiliation: [
        {
          episode: 146,
          chapter: 224,
          factions: ['bellamy-pirates'],
          value: {
            it: 'Pirati di Bellamy, capitano',
            en: 'Bellamy Pirates, captain',
          },
        },
        // The matches start at episode 633, chapter 704, with him among the
        // fighters: 632 shows only his shadow.
        {
          episode: 633,
          chapter: 704,
          factions: ['bellamy-pirates'],
          value: {
            it: 'Pirati di Bellamy, capitano; gladiatore del Colosseo sotto la bandiera di Do Flamingo',
            en: 'Bellamy Pirates, captain; Colosseum gladiator under Doflamingo’s flag',
          },
        },
        // He tells Luffy that he lost men on a sky island and will board
        // Doflamingo’s ship: chapter 706 p.8, episode 635.
        {
          episode: 635,
          chapter: 706,
          factions: ['donquixote-pirates'],
          value: {
            it: 'Pirati di Donquijote; ex capitano dei Pirati di Bellamy',
            en: 'Donquixote Pirates; former captain of the Bellamy Pirates',
          },
        },
        // The crew ends: ch 793 / ep 736 (#2008).
        {
          episode: 736,
          chapter: 793,
          factions: ['independent'],
          value: {
            it: 'Ex membro dei Pirati di Donquijote ed ex capitano dei Pirati di Bellamy',
            en: 'Former member of the Donquixote Pirates and former captain of the Bellamy Pirates',
          },
        },
        // He takes a piece of Luffy’s Vivre Card and goes his own way.
        {
          episode: 746,
          chapter: 801,
          factions: ['independent'],
          value: {
            it: 'Per conto suo; ex membro dei Pirati di Donquijote',
            en: 'On his own; former member of the Donquixote Pirates',
          },
        },
        // The cover of chapter 915, which the anime does not adapt.
        {
          episode: 902,
          chapter: 915,
          source: 'chapter',
          factions: ['independent'],
          value: {
            it: 'Tintore; ha lasciato la pirateria',
            en: 'Dyer; retired pirate',
          },
        },
      ],
      // Said at 148 (chapter 227), when Bellamy's crew laugh about Noland.
      origin: [
        {
          episode: 148,
          chapter: 227,
          value: { it: 'North Blue', en: 'North Blue' },
        },
      ],
      epithet: [{ episode: 146, value: { it: 'La Iena', en: 'the Hyena' } }],
      devilFruit: [
        { episode: 151, chapter: 232, value: ['spring-spring-fruit'] },
      ],
      bounty: [
        { episode: 146, value: 55_000_000 },
        { episode: 635, chapter: 706, value: 195_000_000 },
      ],
    },
    'roshio': {
      relationships: skypieaRelationships.roshio,
      chronicle: skypieaChronicles.roshio,
      role: { it: 'Capitano pirata', en: 'Pirate captain' },
      log: {
        it: 'A Mock Town lo chiamano un pazzo, e raccontano che una volta ha ammazzato sul posto un uomo solo perché lo aveva battuto a carte. Stavolta è lui a vincere la mano, e l’uomo seduto di fronte lo accusa di aver barato. Quell’uomo è Bellamy, e in questa città è così che una partita a carte finisce con il vincitore fuori dalla finestra.',
        en: 'In Mock Town they call him a madman, and say he once killed a man on the spot for beating him at cards. This time he is the one who wins the hand, and the man across the table calls it cheating. The man across the table is Bellamy, and in this town that is how a card game ends with its winner going out through a window.',
      },
      status: [
        // Shot, thrown out of a window and finished off by Bellamy in the
        // same episode that introduces him, so his fate is open from the
        // start.
        { episode: 146, chapter: 224, value: 'unknown' },
        // Episode 1149 adapts chapter 1115, where he watches Vegapunk's
        // broadcast in Mock Town.
        { episode: 1149, chapter: 1115, value: 'alive' },
      ],
      affiliation: [
        {
          episode: 146,
          chapter: 224,
          value: {
            it: 'Pirati di Roshio, capitano',
            en: 'Roshio Pirates, captain',
          },
        },
      ],
      bounty: [{ episode: 146, value: 42_000_000 }],
    },
    'sarquiss': {
      relationships: skypieaRelationships.sarquiss,
      chronicle: skypieaChronicles.sarquiss,
      role: {
        it: 'Vicecapitano dei Pirati di Bellamy',
        en: 'First mate of the Bellamy Pirates',
      },
      log: {
        it: 'Dà ragione al suo capitano su tutto, compresa un’accusa di barare fatta per pura convenienza. Crede che una taglia dica quanto è forte un uomo, e secondo quel metro tre straccioni appena sbarcati non meritano uno sguardo. Ride di chiunque a Mock Town parli ancora di sogni.',
        en: 'He backs his captain in everything, a cheating charge made purely for convenience included. He believes a bounty tells you how strong a man is, and by that measure three shabby newcomers are beneath his notice. He laughs at anyone in Mock Town who still talks about dreams.',
      },
      status: [{ episode: 146, chapter: 224, value: 'alive' }],
      affiliation: [
        {
          episode: 146,
          chapter: 224,
          factions: ['bellamy-pirates'],
          value: {
            it: 'Pirati di Bellamy, vicecapitano',
            en: 'Bellamy Pirates, first mate',
          },
        },
      ],
    },
    'montblanc-cricket': {
      chronicle: skypieaChronicles['montblanc-cricket'],
      relationships: skypieaRelationships['montblanc-cricket'],
      role: { it: 'Sub di Jaya', en: 'Diver of Jaya' },
      log: {
        it: 'È un discendente di Noland, l’esploratore che quattrocento anni fa fu giustiziato per aver raccontato di una città d’oro che nessuno riuscì a trovare. Quando la sua ciurma non ha voluto cercarla con lui è rimasto, e si immerge ogni giorno sulle secche di Jaya: il male dei fondali gli ha rovinato il corpo. Dice che è un duello con l’uomo che gli ha rovinato la vita.',
        en: 'He is a descendant of Noland, the explorer executed four hundred years ago for telling of a city of gold that nobody could find. When his crew would not look for it with him he stayed, and he dives the shallows off Jaya day after day, though the diving sickness has wrecked his body. He calls it a duel with the man who ruined his life.',
      },
      status: [{ episode: 148, chapter: 229, value: 'alive' }],
      affiliation: [
        {
          episode: 148,
          chapter: 229,
          factions: ['saruyama-alliance'],
          value: {
            it: 'Alleanza Saruyama, capo; discendente di Noland',
            en: 'Saruyama Alliance, leader; descendant of Noland',
          },
        },
      ],
    },
    'marshall-d-teach': {
      relationships: skypieaRelationships['marshall-d-teach'],
      chronicle: skypieaChronicles['marshall-d-teach'],
      role: {
        it: 'Capitano dei Pirati di Barbanera',
        en: 'Captain of the Blackbeard Pirates',
      },
      log: {
        it: 'A Mock Town beve, mangia a quattro palmenti e ride di tutto, e quando qualcuno gli dice che i sogni sono morti è lui a rispondere che i sogni degli uomini non finiscono mai. Ha navigato sotto Barbabianca, poi ha ucciso un compagno di ciurma ed è scappato, e da allora un comandante di quella ciurma lo insegue per il mare.',
        en: 'In Mock Town he drinks, eats his fill and laughs at everything, and when somebody tells him dreams are dead he is the one who answers that the dreams of men never end. He sailed under Whitebeard, then killed a crewmate and ran, and a commander of that crew has been hunting him across the sea ever since.',
      },
      status: [{ episode: 151, value: 'alive' }],
      affiliation: [
        {
          episode: 151,
          factions: ['blackbeard-pirates'],
          formerFactions: ['whitebeard-pirates'],
          value: {
            it: 'Pirati di Barbanera, capitano; un tempo dei Pirati di Barbabianca',
            en: 'Blackbeard Pirates, captain; formerly of the Whitebeard Pirates',
          },
        },
        // Kuma tells Moria the government has made him a Warlord: 369
        // (chapter 474 p.10–15).
        {
          episode: 369,
          chapter: 474,
          factions: ['blackbeard-pirates', 'warlords'],
          value: {
            it: 'Pirati di Barbanera, capitano; Flotta dei Sette; un tempo dei Pirati di Barbabianca',
            en: 'Blackbeard Pirates, captain; Seven Warlords; formerly of the Whitebeard Pirates',
          },
        },
        // Gives up the title at Marineford at 485 (chapter 576), and is
        // counted among the Four Emperors at 570 (chapter 650).
        {
          episode: 485,
          chapter: 576,
          factions: ['blackbeard-pirates'],
          value: {
            it: 'Pirati di Barbanera, capitano; ex membro della Flotta dei Sette; un tempo dei Pirati di Barbabianca',
            en: 'Blackbeard Pirates, captain; former Warlord; formerly of the Whitebeard Pirates',
          },
        },
        {
          episode: 570,
          chapter: 650,
          factions: ['blackbeard-pirates', 'emperors'],
          value: {
            it: 'Pirati di Barbanera, capitano; Imperatore; un tempo dei Pirati di Barbabianca',
            en: 'Blackbeard Pirates, captain; Emperor; formerly of the Whitebeard Pirates',
          },
        },
        {
          episode: 1180,
          chapter: 1159,
          source: 'chapter',
          factions: ['blackbeard-pirates', 'emperors', 'davy-family'],
          value: {
            it: 'Pirati di Barbanera, capitano; Imperatore; Famiglia Davy; un tempo dei Pirati di Barbabianca',
            en: 'Blackbeard Pirates, captain; Emperor; Davy family; formerly of the Whitebeard Pirates',
          },
        },
      ],
      epithet: [{ episode: 151, value: { it: 'Barbanera', en: 'Blackbeard' } }],
      // He names the fruit and first turns to darkness at 325 (chapter 440),
      // but the fruit's summary also says it takes another eater's power
      // away, which only chapter 441 shows (in the same episode): pinned
      // there so the text holds in both media. He takes Whitebeard's quake
      // power at 486 (chapter 577 p.13-15), not at 485, where Whitebeard dies.
      devilFruit: [
        { episode: 325, chapter: 441, value: ['dark-dark-fruit'] },
        {
          episode: 486,
          chapter: 577,
          value: ['dark-dark-fruit', 'tremor-tremor-fruit'],
        },
      ],
      bounty: [
        { episode: 917, value: 2_247_600_000 },
        { episode: 1087, value: 3_996_000_000 },
      ],
    },
    'bartholomew-kuma': {
      relationships: skypieaRelationships['bartholomew-kuma'],
      chronicle: skypieaChronicles['bartholomew-kuma'],
      role: [
        {
          episode: 151,
          chapter: 233,
          value: {
            it: 'Membro della Flotta dei Sette',
            en: 'One of the Seven Warlords',
          },
        },
        { episode: 957, chapter: 956, value: FORMER_WARLORD_ROLE },
      ],
      log: {
        it: 'È uno della Flotta dei Sette, i pirati che il Governo Mondiale ha autorizzato e preso al proprio servizio. Al Governo serve un nuovo membro della Flotta al posto che Crocodile ha perso, per mantenere l’equilibrio delle forze, ora che Shanks ha mandato un messaggero a Barbabianca e il ragazzo che ha battuto Crocodile non può restare senza risposta. Quando convoca la Flotta dei Sette a Marijoa, lui è uno dei primi due ad arrivare, insieme a Donquijote Do Flamingo.',
        en: 'He is one of the Seven Warlords, the pirates the World Government has authorised and taken into its service. The Government needs a new Warlord in the seat Crocodile lost, to keep the balance of power, now that Shanks has sent a messenger to Whitebeard and the boy who beat Crocodile cannot go unchecked. When it summons the Warlords to Mary Geoise, he is one of the first two to arrive, together with Donquixote Doflamingo.',
      },
      status: [{ episode: 151, chapter: 233, value: 'alive' }],
      affiliation: [
        {
          episode: 151,
          chapter: 233,
          factions: ['warlords'],
          value: { it: 'Flotta dei Sette', en: 'Seven Warlords of the Sea' },
        },
        // At 507 (chapter 591) Rayleigh repeats what Kuma told him at
        // Sabaody: "I work for the Revolutionaries army." No rank yet.
        {
          episode: 507,
          chapter: 591,
          factions: ['warlords', 'revolutionary-army'],
          value: {
            it: 'Flotta dei Sette; Armata Rivoluzionaria',
            en: 'Seven Warlords; Revolutionary Army',
          },
        },
        // At the Reverie, 888 (chapter 908), Rosward rides him as a rented
        // slave; the caption still calls him a current Warlord, "a former top
        // officer of the Revolutionary Army" and "former king of the Sorbet
        // Kingdom".
        {
          episode: 888,
          chapter: 908,
          factions: ['warlords'],
          formerFactions: ['sorbet-kingdom'],
          value: {
            it: 'Flotta dei Sette; schiavo dei Nobili Mondiali; un tempo ufficiale dell’Armata Rivoluzionaria e re di Sorbet',
            en: 'Seven Warlords; slave of the World Nobles; once a Revolutionary Army officer and king of Sorbet',
          },
        },
        // The Warlord system is abolished at 957 (chapter 956).
        {
          episode: 957,
          chapter: 956,
          factions: ['independent'],
          value: {
            it: 'Ex membro della Flotta dei Sette; schiavo dei Nobili Mondiali; un tempo ufficiale dell’Armata Rivoluzionaria e re di Sorbet',
            en: 'Former Warlord; slave of the World Nobles; once a Revolutionary Army officer and king of Sorbet',
          },
        },
        // Kurouma reports his rescue to Sakazuki at 1081 (chapter 1054).
        {
          episode: 1081,
          chapter: 1054,
          factions: ['independent'],
          value: {
            it: 'Ex membro della Flotta dei Sette; schiavo dei Nobili Mondiali, liberato; un tempo ufficiale dell’Armata Rivoluzionaria e re di Sorbet',
            en: 'Former Warlord; slave of the World Nobles, freed; once a Revolutionary Army officer and king of Sorbet',
          },
        },
        // His years in Sorbet, told in a flashback: chapter 1096, episode 1130,
        // to chapter 1099, episode 1133, where he leaves the throne.
        {
          episode: 1130,
          chapter: 1096,
          factions: ['sorbet-kingdom'],
          value: KUMA_OF_SORBET,
        },
        {
          episode: 1133,
          chapter: 1099,
          factions: ['independent'],
          value: KUMA_OF_SORBET,
        },
      ],
      // Born under the 1129 caption "47 years ago, Sorbet Kingdom, South
      // Blue" (chapter 1095). The kingship at 888 does not say where he was
      // born.
      origin: [
        {
          episode: 1129,
          chapter: 1095,
          value: {
            it: 'Regno di Sorbet, South Blue',
            en: 'Sorbet Kingdom, South Blue',
          },
        },
      ],
      epithet: [
        {
          episode: 369,
          chapter: 474,
          value: { it: 'Il Tiranno', en: 'the Tyrant' },
        },
      ],
      devilFruit: [{ episode: 376, chapter: 484, value: ['paw-paw-fruit'] }],
      bounty: [{ episode: 151, chapter: 234, value: 296_000_000 }],
    },
    'sengoku': {
      relationships: skypieaRelationships.sengoku,
      chronicle: skypieaChronicles.sengoku,
      role: [
        {
          episode: 151,
          chapter: 234,
          value: {
            it: 'Grand’ammiraglio della Marina',
            en: 'Fleet admiral of the Marines',
          },
        },
        {
          episode: 511,
          chapter: 594,
          value: {
            it: 'Ex grand’ammiraglio della Marina',
            en: 'Former fleet admiral of the Marines',
          },
        },
        {
          episode: 740,
          chapter: 796,
          value: {
            it: 'Ispettore generale della Marina',
            en: 'Inspector general of the Marines',
          },
        },
      ],
      log: {
        it: 'Convoca i Sette a nome del Governo Mondiale e li tiene a bada anche quando la riunione degenera. C’è da scegliere chi prenderà il posto di Crocodile. Quando perde la calma con Do Flamingo, si sente dire che non è da “Buddha”. Si porta dietro una capra.',
        en: 'He calls the Warlords together for the World Government and keeps them in order even when the meeting turns ugly. They are there to choose who takes Crocodile’s seat. When he loses his temper with Doflamingo, he is told that it does not suit “the Buddha”. He brings a goat with him.',
      },
      status: [{ episode: 151, value: 'alive' }],
      affiliation: [
        {
          episode: 151,
          factions: ['marines'],
          value: {
            it: 'Marina, grand’ammiraglio',
            en: 'Marines, fleet admiral',
          },
        },
        // He accepts Kong's offer to step down at 511 (chapter 594).
        {
          episode: 511,
          chapter: 594,
          factions: ['marines'],
          value: {
            it: 'Marina, ex grand’ammiraglio',
            en: 'Marines, former fleet admiral',
          },
        },
        // Captioned at 740 (chapter 796); at 736 the title goes to an unseen voice.
        {
          episode: 740,
          chapter: 796,
          factions: ['marines'],
          value: {
            it: 'Marina, ispettore generale',
            en: 'Marines, inspector general',
          },
        },
      ],
      epithet: [{ episode: 151, value: { it: 'Il Buddha', en: 'the Buddha' } }],
      devilFruit: [
        {
          episode: 480,
          chapter: 571,
          value: ['human-human-fruit-model-daibutsu'],
        },
      ],
    },
    'edward-newgate': {
      relationships: skypieaRelationships['edward-newgate'],
      chronicle: skypieaChronicles['edward-newgate'],
      role: {
        it: 'Capitano dei Pirati di Barbabianca',
        en: 'Captain of the Whitebeard Pirates',
      },
      log: {
        it: 'È l’unico ad aver combattuto il Re dei Pirati alla pari. Riceve la notizia che Shanks vuole vederlo come si riceve la visita di un vecchio conoscente, cioè male. Un suo comandante è in mare da solo, sulle tracce di un traditore.',
        en: 'He is the only man to have fought the Pirate King as an equal. He takes the news that Shanks wants to see him the way one takes a call from an old acquaintance, which is badly. One of his commanders is out at sea alone, on the trail of a traitor.',
      },
      status: [
        { episode: 151, value: 'alive' },
        // Episode 485 adapts chapter 576, where he dies standing.
        { episode: 485, chapter: 576, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 151,
          factions: ['whitebeard-pirates'],
          value: {
            it: 'Pirati di Barbabianca, capitano',
            en: 'Whitebeard Pirates, captain',
          },
        },
        // Garp names him among the Four Emperors at 314 (chapter 432).
        {
          episode: 314,
          chapter: 432,
          factions: ['whitebeard-pirates', 'emperors'],
          value: {
            it: 'Pirati di Barbabianca, capitano; Imperatore',
            en: 'Whitebeard Pirates, captain; Emperor',
          },
        },
        // Sengoku tells the Marines of the crew he was in (#2017).
        {
          episode: 958,
          chapter: 957,
          factions: ['whitebeard-pirates', 'emperors', 'rocks-pirates'],
          value: {
            it: 'Pirati di Barbabianca, capitano; Imperatore; un tempo dei Pirati Rocks',
            en: 'Whitebeard Pirates, captain; Emperor; once of the Rocks Pirates',
          },
        },
      ],
      epithet: [
        { episode: 151, value: { it: 'Barbabianca', en: 'Whitebeard' } },
      ],
      devilFruit: [{ episode: 466, value: ['tremor-tremor-fruit'] }],
      bounty: [{ episode: 958, value: 5_046_000_000 }],
    },
    'donquixote-doflamingo': {
      relationships: skypieaRelationships['donquixote-doflamingo'],
      chronicle: skypieaChronicles['donquixote-doflamingo'],
      role: [
        {
          episode: 151,
          chapter: 233,
          value: {
            it: 'Membro della Flotta dei Sette',
            en: 'One of the Seven Warlords',
          },
        },
        // A prisoner on his way to Impel Down in chapter 801, episode 746, as
        // his affiliation says.
        { episode: 746, chapter: 801, value: FORMER_WARLORD_ROLE },
      ],
      log: {
        it: 'Il Governo Mondiale ha convocato la Flotta dei Sette a Marijoa perché gli serve qualcuno per il posto che Crocodile ha perso. Lui e Orso Bartholomew sono i primi due ad arrivare.',
        en: 'The World Government has called the Seven Warlords to Mary Geoise because it needs someone for the seat Crocodile lost. He and Bartholomew Kuma are the first two to arrive.',
      },
      status: [
        { episode: 151, chapter: 233, value: 'alive' },
        // Episode 735 adapts chapter 792: the Marines bind him in seastone
        // and take him away.
        { episode: 735, chapter: 792, value: 'imprisoned' },
      ],
      affiliation: [
        {
          episode: 151,
          chapter: 233,
          factions: ['warlords'],
          value: { it: 'Flotta dei Sette', en: 'Seven Warlords of the Sea' },
        },
        // The crew is first named on screen at 618 (chapter 692), in Baby 5's
        // and Buffalo's captions, as they call him.
        {
          episode: 618,
          chapter: 692,
          factions: ['donquixote-pirates', 'warlords'],
          value: {
            it: 'Pirati di Donquijote, capitano; Flotta dei Sette',
            en: 'Donquixote Pirates, captain; Seven Warlords',
          },
        },
        // He is called king at 629 (chapter 700), on the day of the false news
        // that he had resigned: held to the colosseum.
        {
          episode: 632,
          chapter: 702,
          factions: ['donquixote-pirates', 'warlords', 'dressrosa-kingdom'],
          value: {
            it: 'Pirati di Donquijote, capitano; Flotta dei Sette; re di Dressrosa',
            en: 'Donquixote Pirates, captain; Seven Warlords; king of Dressrosa',
          },
        },
        // He tells Law so at Green Bit, ch 723 / ep 654.
        {
          episode: 654,
          chapter: 723,
          factions: ['donquixote-pirates', 'warlords', 'dressrosa-kingdom'],
          formerFactions: ['world-nobles'],
          value: {
            it: 'Pirati di Donquijote, capitano; Flotta dei Sette; re di Dressrosa; un tempo Nobile Mondiale',
            en: 'Donquixote Pirates, captain; Seven Warlords; king of Dressrosa; once a World Noble',
          },
        },
        // The people take Riku for their king again as he falls, 735 (chapter
        // 792), so the kingdom goes. He is still a Warlord.
        {
          episode: 735,
          chapter: 792,
          factions: ['donquixote-pirates', 'warlords'],
          value: {
            it: 'Pirati di Donquijote, capitano; Flotta dei Sette; re di Dressrosa deposto, un tempo Nobile Mondiale',
            en: 'Donquixote Pirates, captain; Seven Warlords; deposed king of Dressrosa, once a World Noble',
          },
        },
        // The crew ends with his arrest and his officers’: ch 793 / ep 736.
        {
          episode: 736,
          chapter: 793,
          factions: ['warlords'],
          value: {
            it: 'Flotta dei Sette; un tempo capitano dei Pirati di Donquijote, re di Dressrosa e Nobile Mondiale, in arresto',
            en: 'Seven Warlords; once captain of the Donquixote Pirates, king of Dressrosa and World Noble, under arrest',
          },
        },
        // Stripped of the title and chained in a Marine cell: 746 (chapter
        // 801 p.6). The false news of his resignation (chapter 699, shown a lie
        // at 711) is on the power page only.
        {
          episode: 746,
          chapter: 801,
          factions: ['independent'],
          value: {
            it: 'Ex membro della Flotta dei Sette; un tempo capitano dei Pirati di Donquijote, re di Dressrosa e Nobile Mondiale, in arresto',
            en: 'Former Warlord; once captain of the Donquixote Pirates, king of Dressrosa and World Noble, under arrest',
          },
        },
      ],
      epithet: [
        // Joker is a name Caesar answers to from 587; that it is Doflamingo is
        // told at 599, chapter 673 (#384).
        { episode: 599, chapter: 673, value: { it: 'Joker', en: 'Joker' } },
        {
          episode: 632,
          value: { it: 'Il Demone Celeste', en: 'Heavenly Demon' },
        },
      ],
      devilFruit: [{ episode: 700, value: ['string-string-fruit'] }],
      bounty: [{ episode: 151, chapter: 234, value: 340_000_000 }],
    },
    'rockstar': {
      relationships: skypieaRelationships.rockstar,
      chronicle: skypieaChronicles.rockstar,
      role: {
        it: 'Membro dei Pirati del Rosso',
        en: 'Member of the Red Hair Pirates',
      },
      log: {
        it: 'È entrato da poco nella ciurma di Shanks ed è convinto che il suo nome il mondo lo conosca già da prima. Gli uomini di Barbabianca non l’hanno mai sentito nominare, e Barbabianca strappa la lettera che ha portato. Vorrebbe restare a rispondere all’offesa; il suo capitano ride e lo richiama indietro.',
        en: 'He joined Shanks’s crew only recently and is sure the world knows his name from before. Whitebeard’s men have never heard of him, and Whitebeard tears up the letter he brought. He wants to stay and answer the insult; his captain laughs and calls him back.',
      },
      status: [{ episode: 151, value: 'alive' }],
      affiliation: [
        {
          episode: 151,
          chapter: 234,
          factions: ['red-hair-pirates'],
          value: {
            it: 'Pirati del Rosso, nuova recluta',
            en: 'Red Hair Pirates, newcomer',
          },
        },
      ],
      bounty: [{ episode: 151, value: 94_000_000 }],
    },
    'marco': {
      chronicle: skypieaChronicles.marco,
      relationships: skypieaRelationships.marco,
      role: [
        {
          episode: 316,
          chapter: 434,
          value: {
            it: 'Comandante della prima divisione',
            en: 'First division commander',
          },
        },
        // Chapter 820 tells the remnants he led only as beaten and scattered.
        {
          episode: 773,
          chapter: 820,
          value: {
            it: 'Ex capo dei superstiti dei Pirati di Barbabianca',
            en: 'Former leader of the Whitebeard Pirates’ remnants',
          },
        },
        // A doctor on Whitebeard's home island in chapter 909 (p. 4), told in
        // episode 890. The island's name comes only from a Vivre Card.
        {
          episode: 890,
          chapter: 909,
          value: {
            it: 'Medico dell’isola natale di Barbabianca',
            en: 'Doctor on Whitebeard’s home island',
          },
        },
      ],
      log: {
        it: 'Quando Shanks sale sulla nave di Barbabianca, l’Haki che si porta dietro fa svenire metà dell’equipaggio. Lui resta in piedi e gli grida di smetterla. Shanks lo riconosce come Marco della prima divisione e gli chiede di passare con lui. Marco gli dice di stare zitto e chiede al vecchio che cosa devono fare; Barbabianca risponde che non ci sarà battaglia e che li lascino soli.',
        en: 'When Shanks boards Whitebeard’s ship, the Haki he brings with him knocks out half the crew. He stays on his feet and shouts at him to stop. Shanks recognises him as Marco of the first division and asks him to join his crew. Marco tells him to shut up and asks the old man what they should do; Whitebeard says there will be no battle and tells them to leave the two of them alone.',
      },
      status: [{ episode: 316, chapter: 434, value: 'alive' }],
      affiliation: [
        // Shanks calls him Marco of the first division in chapter 434,
        // episode 316.
        {
          episode: 316,
          chapter: 434,
          factions: ['whitebeard-pirates'],
          value: {
            it: 'Pirati di Barbabianca, comandante della prima divisione',
            en: 'Whitebeard Pirates, first division commander',
          },
        },
        // First said at 773 (chapter 820): the remnants "led by Marco".
        {
          episode: 773,
          chapter: 820,
          factions: ['whitebeard-pirates'],
          value: {
            it: 'Pirati di Barbabianca, capitano ad interim',
            en: 'Whitebeard Pirates, acting captain',
          },
        },
        // Ch 909 p. 4 / ep 890, as his role; the island is not named there.
        {
          episode: 890,
          chapter: 909,
          factions: ['independent'],
          value: {
            it: 'Medico dell’isola natale di Barbabianca',
            en: 'Doctor on Whitebeard’s home island',
          },
        },
        // He lands on Onigashima with Izo and Nekomamushi: ch 984 / ep 992.
        inAlliance({
          episode: 992,
          chapter: 984,
          value: {
            it: 'Medico dell’isola natale di Barbabianca',
            en: 'Doctor on Whitebeard’s home island',
          },
        }),
        {
          episode: 1083,
          chapter: 1056,
          factions: ['independent'],
          value: {
            it: 'Medico dell’isola natale di Barbabianca',
            en: 'Doctor on Whitebeard’s home island',
          },
        },
      ],
      epithet: [
        { episode: 463, value: { it: 'La Fenice', en: 'the Phoenix' } },
      ],
      devilFruit: [
        {
          episode: 463,
          chapter: 554,
          value: ['bird-bird-fruit-model-phoenix'],
        },
      ],
    },
    'gan-fall': {
      chronicle: skypieaChronicles['gan-fall'],
      relationships: skypieaRelationships['gan-fall'],
      role: [
        {
          episode: 153,
          chapter: 241,
          value: { it: 'Cavaliere del Cielo', en: 'Knight of the Sky' },
        },
        {
          episode: 195,
          chapter: 302,
          value: { it: 'Dio di Skypiea', en: 'God of Skypiea' },
        },
      ],
      log: {
        it: 'Si presenta come il Cavaliere del Cielo, un mercenario che combatte per chi non è abituato a battersi quassù: cinque milioni di extol a chiamata. Vola in sella a un grosso uccello che sa trasformarsi in un cavallo alato. Alla ciurma, salita con il Knock Up Stream senza perdere nessuno, lascia un fischietto e promette di venire una volta gratis.',
        en: 'He introduces himself as the Knight of the Sky, a mercenary who fights for people not used to fighting up here: five million extol a call. He flies a big bird that can turn into a winged horse. The crew came up by the Knock Up Stream without losing anyone, so he leaves them a whistle and the promise to come once for free.',
      },
      status: [{ episode: 153, value: 'alive' }],
      affiliation: [
        {
          episode: 153,
          value: { it: 'Cavaliere del Cielo', en: 'Knight of the Sky' },
        },
        {
          episode: 195,
          chapter: 302,
          value: {
            it: 'Dio di Skypiea, restituito al trono',
            en: 'God of Skypiea, restored',
          },
        },
      ],
      // 158 (chapter 244) first ties him to Skypiea, as its former God.
      origin: [{ episode: 158, chapter: 244, value: SKY_ISLAND }],
      epithet: [
        {
          episode: 153,
          value: { it: 'Il Cavaliere del Cielo', en: 'Knight of the Sky' },
        },
      ],
    },
    'pierre': {
      relationships: skypieaRelationships.pierre,
      chronicle: skypieaChronicles.pierre,
      role: { it: 'Destriero di Gan Foll', en: 'Gan Fall’s steed' },
      log: {
        it: 'Porta il Cavaliere del cielo sopra le nuvole e dentro ogni battaglia, con un uomo in armatura e una lancia sul dorso. Ha mangiato un frutto del diavolo che lo trasforma in cavallo, cosa che, visto che volava già, cambia soprattutto il suo aspetto. La ciurma di Cappello di paglia si aspettava un Pegaso più impressionante.',
        en: 'He carries the Knight of the Sky over the clouds and into every fight, a man in armour with a lance on his back. He ate a devil fruit that turns him into a horse, which, since he could already fly, mostly changes how he looks. The Straw Hats were hoping for a more impressive Pegasus.',
      },
      status: [{ episode: 153, value: 'alive' }],
      affiliation: [
        {
          episode: 153,
          factions: ['independent'],
          value: { it: 'Gan Foll, destriero', en: 'Gan Fall, steed' },
        },
      ],
      devilFruit: [{ episode: 153, value: ['horse-horse-fruit'] }],
    },
    'wyper': {
      chronicle: skypieaChronicles.wyper,
      relationships: skypieaRelationships.wyper,
      // Chapter 251 tells the attack on Upper Yard "led by Wyper". For episode
      // 165 his lead is inferred: its page only shows him speaking and firing
      // for the group in that attack (#2329).
      role: [
        { episode: 163, chapter: 249, value: SHANDIA_WARRIOR },
        {
          episode: 165,
          chapter: 251,
          value: {
            it: 'Capo dei guerrieri shandia',
            en: 'Leader of the Shandia warriors',
          },
        },
      ],
      log: {
        it: 'Finché lassù siederà un Dio, per lui la guerra continua, e respinge l’idea di allearsi con il vecchio cavaliere che combatte lo stesso nemico. Combatte con i pattini ai piedi e un bazooka, e non dà retta a nessuno, nemmeno ai suoi. Chi gli si mette davanti, straniero o no, viene trattato come parte della guerra.',
        en: 'As long as a God sits up there, his war goes on, and he rejects the idea of siding with the old knight who fights the same enemy. He fights on skates with a bazooka, and listens to nobody, his own people included. Whoever stands in front of him, stranger or not, is treated as part of the war.',
      },
      status: [{ episode: 163, chapter: 249, value: 'alive' }],
      affiliation: [
        { episode: 163, chapter: 249, factions: ['shandia'], value: SHANDIA },
        {
          episode: 165,
          chapter: 251,
          factions: ['shandia'],
          value: {
            it: 'Guerrieri shandia, capo',
            en: 'Shandia warriors, leader',
          },
        },
      ],
      origin: [
        { episode: 163, chapter: 249, value: SKY_ISLAND },
        // Episode 166 adapts chapter 253: Nami lays the map of Jaya beside
        // the old map of Skypiea, and Kamakiri says the Shandia will get back
        // the home they lost 400 years ago. Episode 164 (chapter 251) already
        // finds Upper Yard was part of Jaya; the entry waits for the pair
        // that tells both halves, which errs late, never early.
        {
          episode: 166,
          chapter: 253,
          value: { it: 'Skypiea, un tempo Jaya', en: 'Skypiea, once Jaya' },
        },
      ],
      // Chapter 256 is titled "Wyper the Berserker" and ends in episode 169,
      // whose title names him the same way. Episodes 163–168 never say it,
      // save for 168's preview reading out that title.
      epithet: [
        {
          episode: 169,
          chapter: 256,
          value: { it: 'Il Berserker', en: 'the Berserker' },
        },
      ],
    },
    'kamakiri': {
      relationships: skypieaRelationships.kamakiri,
      role: SHANDIA_WARRIOR,
      log: {
        it: 'È uno dei guerrieri shandia, come Wiper, e porta un lungo coltello con l’elsa a croce. Rimprovera Aisa perché scappa di nascosto a Upper Yard, e perde la calma quando lei gli risponde che lui non è ancora riuscito a battere Dio.',
        en: 'He is one of the Shandia warriors, like Wyper, and carries a long knife with a cross-guard. He scolds Aisa for slipping off to Upper Yard, and loses his temper when she answers that he still has not beaten God.',
      },
      status: [{ episode: 163, value: 'alive' }],
      affiliation: [
        { episode: 163, chapter: 280, factions: ['shandia'], value: SHANDIA },
      ],
      origin: [{ episode: 163, value: SKY_ISLAND }],
    },
    'braham': {
      relationships: skypieaRelationships.braham,
      role: SHANDIA_WARRIOR,
      log: {
        it: 'Alla riunione dei guerrieri ferma Aisa che sta per entrare nella tenda, perché Wiper è arrabbiato. Quando i guerrieri si mettono in marcia, parte con loro all’attacco di Upper Yard.',
        en: 'At the warriors’ meeting he stops Aisa as she is about to walk into the tent, because Wyper is angry. When the warriors set out, he goes with them to attack Upper Yard.',
      },
      status: [{ episode: 164, value: 'alive' }],
      affiliation: [
        { episode: 164, chapter: 280, factions: ['shandia'], value: SHANDIA },
      ],
      origin: [{ episode: 164, value: SKY_ISLAND }],
    },
    'genbo': {
      relationships: skypieaRelationships.genbo,
      role: SHANDIA_WARRIOR,
      log: {
        it: 'Porta da solo l’arma più pesante della banda. È alla riunione in cui i guerrieri decidono che è il momento di attaccare, e parte all’assalto della terra del cielo insieme agli altri.',
        en: 'He carries the heaviest weapon in the band on his own. He is at the meeting where the warriors decide the time has come to attack, and sets out with the others to raid the sky land.',
      },
      status: [{ episode: 164, value: 'alive' }],
      affiliation: [
        { episode: 164, chapter: 280, factions: ['shandia'], value: SHANDIA },
      ],
      origin: [{ episode: 164, value: SKY_ISLAND }],
    },
    'laki': {
      relationships: skypieaRelationships.laki,
      role: { it: 'Guerriera shandia', en: 'Shandia warrior' },
      log: {
        it: 'Alla riunione dei guerrieri sostiene che il nemico del loro nemico è un alleato, come Gan Foll, e Wiper le risponde che lei in battaglia non deve venire. Prende il sacchetto di Aisa per riempirlo di terra di Upper Yard. Nell’attacco alla foresta spara con il fucile su un enorme cane bianco che azzanna i suoi compagni.',
        en: 'At the warriors’ meeting she argues that the enemy of their enemy is a comrade, like Gan Fall, and Wyper answers that she must not join the battle. She takes Aisa’s little bag to fill it with soil from Upper Yard. In the attack on the forest she fires her rifle at a huge white dog that is biting her comrades.',
      },
      status: [{ episode: 165, value: 'alive' }],
      affiliation: [
        { episode: 165, chapter: 280, factions: ['shandia'], value: SHANDIA },
      ],
      origin: [{ episode: 165, value: SKY_ISLAND }],
    },
    'aisa': {
      chronicle: skypieaChronicles.aisa,
      relationships: skypieaRelationships.aisa,
      role: { it: 'Bambina shandia', en: 'Shandia child' },
      log: {
        it: 'Vive al villaggio degli shandia, ma continua ad andare da sola a Upper Yard a raccogliere terra. Al ritorno un guerriero la avverte che, se non smette, ci lascerà la pelle. Lei gli risponde che lui non è ancora riuscito a battere Dio, e scappa via.',
        en: 'She lives in the Shandia village, but keeps going off to Upper Yard on her own to gather soil. When she comes back a warrior warns her that it will get her killed if she does not stop. She answers that he still has not beaten God, and runs off.',
      },
      status: [{ episode: 163, chapter: 250, value: 'alive' }],
      affiliation: [
        {
          episode: 163,
          chapter: 250,
          factions: ['shandia'],
          value: {
            it: 'Shandia, una bambina del villaggio',
            en: 'Shandia, a child of the village',
          },
        },
      ],
      origin: [{ episode: 163, value: SKY_ISLAND }],
    },
    'su': {
      relationships: skypieaRelationships.su,
      chronicle: skypieaChronicles.su,
      role: { it: 'Volpe delle nuvole', en: 'Cloud fox' },
      log: {
        it: 'È la prima creatura dell’isola ad avvicinarsi agli stranieri e a squadrarli, prima che qualcuno rivolga loro la parola. Sta in braccio alla ragazza che suona sulla spiaggia, e va con loro quando tutta la compagnia torna a casa a mangiare. La bocca non la apre mai.',
        en: 'She is the first creature on the island to come and look the newcomers over, before anyone has said a word to them. She rides in the arms of the girl who plays music on the beach, and goes along when the whole party heads home to eat. She never once opens her mouth.',
      },
      status: [{ episode: 154, chapter: 240, value: 'alive' }],
      affiliation: [
        {
          episode: 154,
          chapter: 240,
          value: { it: 'Skypiea, animale domestico', en: 'Skypiea, pet' },
        },
      ],
    },
    'conis': {
      chronicle: skypieaChronicles.conis,
      relationships: skypieaRelationships.conis,
      role: { it: 'Abitante di Angel Beach', en: 'Resident of Angel Beach' },
      log: {
        it: 'Vive con il padre in una casetta sulla spiaggia degli angeli e porta a mangiare a casa gli stranieri saliti dal mare azzurro. Mostra loro come funzionano i dial, le conchiglie che conservano un suono o un soffio di vento. Quando Nami non si vede più si preoccupa: mettere piede su Upper Yard, spiega, va contro la volontà di Dio.',
        en: 'She lives with her father in a small house on Angel Beach and takes the strangers up from the blue sea home for a meal. She shows them how dials work, the shells that keep a sound or a breath of wind. When Nami goes missing she grows worried: setting foot on Upper Yard, she explains, goes against God’s will.',
      },
      status: [{ episode: 155, value: 'alive' }],
      affiliation: [
        {
          episode: 155,
          value: { it: 'Angel Beach, Skypiea', en: 'Angel Beach, Skypiea' },
        },
      ],
      origin: [
        { episode: 155, value: SKY_ISLAND },
        {
          episode: 158,
          chapter: 244,
          place: 'angel-island',
          value: { it: 'Angel Island, Skypiea', en: 'Angel Island, Skypiea' },
        },
      ],
    },
    'pagaya': {
      relationships: skypieaRelationships.pagaya,
      role: { it: 'Artigiano di dial', en: 'Dial craftsman' },
      log: {
        it: 'Costruisce e ripara barche a dial, e arriva sulla spiaggia in waver per conoscere gli stranieri trovati dalla figlia. Lascia che lo provino, e resta stupito di quanto in fretta Nami impari a guidarlo. Li porta a casa, cucina per loro insieme a Sanji e dopo pranzo chiede di vedere il vecchio waver che hanno con sé.',
        en: 'He builds and repairs dial boats, and rides a Waver up the beach to meet the strangers his daughter has found. He lets them try it, and is amazed at how fast Nami learns to ride it. He takes them home, cooks for them alongside Sanji, and after the meal asks to see the old Waver they brought with them.',
      },
      status: [
        { episode: 155, value: 'alive' },
        // Episode 178 adapts chapter 272: Enel's lightning lands on him
        // after he pushes Conis clear, and she screams for him.
        { episode: 178, chapter: 272, value: 'presumed-dead' },
        // Episode 193 adapts chapter 300, where he turns up alive, having
        // only fallen to the White Sea.
        { episode: 193, chapter: 300, value: 'alive' },
      ],
      affiliation: [
        {
          episode: 155,
          value: {
            it: 'Angel Beach, Skypiea; artigiano di dial',
            en: 'Angel Beach, Skypiea; dial craftsman',
          },
        },
      ],
      origin: [
        { episode: 155, value: SKY_ISLAND },
        {
          episode: 158,
          chapter: 244,
          place: 'angel-island',
          value: { it: 'Angel Island, Skypiea', en: 'Angel Island, Skypiea' },
        },
      ],
    },
    'mckinley': {
      relationships: skypieaRelationships.mckinley,
      chronicle: skypieaChronicles.mckinley,
      role: {
        it: 'Capitano dei Berretti Bianchi',
        en: 'Captain of the White Berets',
      },
      log: {
        it: 'Applica la legge di Skypiea alla lettera, e la ciurma di Cappello di paglia, entrata senza pagare, si ritrova con una multa. Quando Nami lo investe con un waver, diventa un reato di quinta classe. Battuti i suoi uomini, avverte la ciurma che adesso a giudicarla saranno i sacerdoti.',
        en: 'He enforces the law of Skypiea to the letter, and the Straw Hats, who came in without paying, are handed a fine. When Nami runs him over with a Waver, that is a crime of the fifth class. Once his men are beaten he warns the crew that the priests will be the ones to judge them now.',
      },
      status: [{ episode: 156, value: 'alive' }],
      affiliation: [
        {
          episode: 156,
          chapter: 242,
          factions: ['white-berets'],
          value: {
            it: 'Berretti Bianchi, capitano',
            en: 'White Berets, captain',
          },
        },
      ],
    },
    'enel': {
      relationships: skypieaRelationships.enel,
      chronicle: skypieaChronicles.enel,
      role: [
        {
          episode: 167,
          chapter: 256,
          value: { it: 'Dio di Skypiea', en: 'God of Skypiea' },
        },
        // Beaten and gone in chapter 300, episode 193, the pair of his priests’
        // status.
        {
          episode: 193,
          chapter: 300,
          value: { it: 'Ex dio di Skypiea', en: 'Former god of Skypiea' },
        },
      ],
      log: {
        it: 'Regna sulle nuvole come un dio e ne ha i modi: decide chi vive senza spiegare perché. Sente ogni voce dell’isola ovunque si trovi, e chi lo nomina male se ne accorge troppo tardi. I sacerdoti che lo servono tengono le prove che quasi nessuno riesce a superare.',
        en: 'He rules the clouds as a god and has the manner of one: he decides who lives without explaining himself. He hears every voice on the island wherever it is, and anyone who speaks his name badly finds out too late. The priests who serve him keep the ordeals that almost nobody gets past.',
      },
      status: [{ episode: 167, chapter: 256, value: 'alive' }],
      affiliation: [
        {
          episode: 167,
          chapter: 256,
          factions: ['independent'],
          value: { it: 'Dio di Skypiea', en: 'God of Skypiea' },
        },
        // He counts who is left standing, his own army among them.
        {
          episode: 173,
          chapter: 264,
          factions: ['gods-army'],
          value: {
            it: 'Dio di Skypiea, a capo dei Guerrieri di Ener',
            en: 'God of Skypiea, head of God’s Army',
          },
        },
        {
          episode: 193,
          chapter: 300,
          factions: ['independent'],
          value: { it: 'Fuggito sulla luna', en: 'Fled to the moon' },
        },
      ],
      origin: [
        {
          episode: 182,
          chapter: 285,
          value: { it: 'Birka, isole del cielo', en: 'Birka, sky islands' },
        },
      ],
      epithet: [{ episode: 167, value: { it: 'Dio', en: 'God' } }],
      devilFruit: [
        { episode: 175, chapter: 266, value: ['rumble-rumble-fruit'] },
      ],
    },
    'satori': {
      relationships: skypieaRelationships.satori,
      role: [
        { episode: 160, chapter: 256, value: ENEL_PRIEST },
        { episode: 193, chapter: 300, value: FORMER_PRIEST },
      ],
      log: {
        it: 'Tiene la prova delle sfere, dove ogni nuvola può contenere un premio o una bestia, e ride mentre chi è entrato deve scegliere. Prevede i colpi prima che partano, come se leggesse le intenzioni nell’aria. Dice che alla sua prova sopravvive uno su dieci.',
        en: 'He keeps the ordeal of balls, where every cloud may hold a prize or a beast, and laughs while whoever entered has to choose. He sees blows coming before they are thrown, as though he read intentions straight out of the air. He says that one in ten survives his ordeal.',
      },
      status: [
        { episode: 160, value: 'alive' },
        // Episode 193 adapts chapter 300, where the Shandia order the beaten
        // priests set adrift on a cloud, the sky's death penalty.
        { episode: 193, chapter: 300, value: 'unknown' },
      ],
      affiliation: [
        { episode: 160, chapter: 256, value: ENEL_PRIESTS },
        {
          episode: 173,
          chapter: 264,
          factions: ['gods-army'],
          value: GODS_ARMY_PRIEST,
        },
        // Beaten and set adrift on a cloud in chapter 300, episode 193, as his status.
        { episode: 193, chapter: 300, value: FORMER_PRIEST },
      ],
    },
    'shura': {
      relationships: skypieaRelationships.shura,
      role: [
        { episode: 162, chapter: 260, value: ENEL_PRIEST },
        { episode: 193, chapter: 300, value: FORMER_PRIEST },
      ],
      log: {
        it: 'Vola in groppa a un enorme uccello fino all’altare dove è stata portata la Going Merry, e si irrita di trovarci come offerta soltanto Chopper. Dà fuoco alla nave con la lancia e dice a Chopper che dovrà morire al posto di chi è scappato. Spiega che la foresta è divisa in quattro territori, uno per ogni sacerdote, e che l’altare non appartiene a nessuno di loro.',
        en: 'He flies a huge bird to the altar where the Going Merry has been brought, and is annoyed to find only Chopper there as an offering. He sets the ship on fire with his lance and tells Chopper he must die in place of the ones who escaped. The forest, he explains, is split into four territories, one for each priest, and the altar belongs to none of them.',
      },
      status: [
        { episode: 162, value: 'alive' },
        // Episode 193 adapts chapter 300, where the Shandia order the beaten
        // priests set adrift on a cloud, the sky's death penalty.
        { episode: 193, chapter: 300, value: 'unknown' },
      ],
      affiliation: [
        { episode: 162, chapter: 260, value: ENEL_PRIESTS },
        {
          episode: 173,
          chapter: 264,
          factions: ['gods-army'],
          value: GODS_ARMY_PRIEST,
        },
        // Beaten and set adrift on a cloud in chapter 300, episode 193, as his status.
        { episode: 193, chapter: 300, value: FORMER_PRIEST },
      ],
    },
    'gedatsu': {
      relationships: skypieaRelationships.gedatsu,
      role: [
        { episode: 166, chapter: 254, value: ENEL_PRIEST },
        { episode: 172, chapter: 263, value: FORMER_PRIEST },
      ],
      log: {
        it: 'Dopo che i sacerdoti hanno inseguito un intruso per Upper Yard, avverte gli altri che sette persone venute dal mare azzurro sono entrate senza permesso. Quando gli shandia attaccano la foresta, li combatte insieme agli altri sacerdoti. Quando i guerrieri ripiegano, porta l’ordine di Ener: i sacerdoti devono presentarsi da lui.',
        en: 'After the priests have chased an intruder across Upper Yard, he tells the others that seven people from the blue sea have come in without leave. When the Shandia raid the forest, he fights them alongside the other priests. Once the warriors fall back, he brings word that Enel has called the priests to him.',
      },
      status: [
        { episode: 166, chapter: 254, value: 'alive' },
        // Episode 172 adapts chapter 263: beaten by Chopper, he flies off
        // upside down and falls to the Blue Sea, and the story leaves him.
        { episode: 172, chapter: 263, value: 'unknown' },
        // On the cover of chapter 316 a man digs him out alive. The anime does
        // not adapt it.
        { episode: 210, chapter: 316, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        { episode: 166, chapter: 254, value: ENEL_PRIESTS },
        {
          episode: 172,
          chapter: 263,
          value: {
            it: 'Ex sacerdote di Ener, caduto nel Mare Blu',
            en: 'Former priest of Enel, fallen to the Blue Sea',
          },
        },
        // The army is named once he has fallen from it.
        {
          episode: 173,
          chapter: 264,
          formerFactions: ['gods-army'],
          value: {
            it: 'Ex sacerdote dei Guerrieri di Ener, caduto nel Mare Blu',
            en: 'Former priest of God’s Army, fallen to the Blue Sea',
          },
        },
        // The cover of chapter 319, which the anime does not adapt.
        {
          episode: 210,
          chapter: 319,
          source: 'chapter',
          value: {
            it: 'Ex sacerdote di Ener, si è stabilito nel Mare Blu',
            en: 'Former priest of Enel, settled on the Blue Sea',
          },
        },
      ],
    },
    'ohm': {
      relationships: skypieaRelationships.ohm,
      role: [
        { episode: 166, chapter: 253, value: ENEL_PRIEST },
        { episode: 193, chapter: 300, value: FORMER_PRIEST },
      ],
      log: {
        it: 'Insegue un intruso per Upper Yard insieme al suo cane, e gli altri sacerdoti si uniscono alla caccia finché un fulmine non abbatte l’uomo. Da lontano sente che Gan Foll è stato battuto da un sacerdote e che gli stranieri ne hanno battuto un altro, e dice che gli shandia che attaccano la foresta non vedranno l’alba. Nell’attacco il suo cane afferra i guerrieri fra le fauci mentre lui combatte con la spada. Quando gli shandia ripiegano fa per fermare Wiper, ma un altro sacerdote lo richiama: Ener li ha convocati.',
        en: 'He chases a trespasser across Upper Yard with his dog, and the other priests join in until a bolt of lightning strikes the man down. From far away he can tell that Gan Fall has lost to one priest and that the strangers have beaten another, and he says the Shandia raiding the forest will not see the dawn. In the raid his dog snatches warriors up in its jaws while he fights with a sword. When the Shandia fall back he moves to stop Wyper, but another priest calls him off: Enel has summoned them.',
      },
      status: [
        { episode: 166, chapter: 253, value: 'alive' },
        // Episode 193 adapts chapter 300, where the Shandia order the beaten
        // priests set adrift on a cloud, the sky's death penalty.
        { episode: 193, chapter: 300, value: 'unknown' },
      ],
      affiliation: [
        { episode: 166, chapter: 253, value: ENEL_PRIESTS },
        {
          episode: 173,
          chapter: 264,
          factions: ['gods-army'],
          value: GODS_ARMY_PRIEST,
        },
        // Beaten and set adrift on a cloud in chapter 300, episode 193, as his status.
        { episode: 193, chapter: 300, value: FORMER_PRIEST },
      ],
    },
    'fuza': {
      relationships: skypieaRelationships.fuza,
      role: { it: 'Cavalcatura di Shura', en: 'Shura’s mount' },
      log: {
        it: 'Porta Shura ovunque il sacerdote voglia andare, sopra la foresta e sopra i fili della sua prova, dove nessuno a piedi può seguirlo. C’era quando la Going Merry ha preso fuoco all’altare, e ha tenuto in aria il suo padrone per un intero duello con il Cavaliere del Cielo. Quando Shura è caduto davvero, l’uccello non è rimasto a vedere cosa sarebbe successo.',
        en: 'He carries Shura wherever the priest wants to go, over the forest and above the strings of his ordeal, where nobody on foot can follow. He was there when the Going Merry burned at the altar, and he kept his master in the air through a whole duel with the Knight of the Sky. When Shura fell for good, the bird did not stay to see what came next.',
      },
      status: [{ episode: 169, chapter: 260, value: 'alive' }],
      affiliation: [
        {
          episode: 169,
          chapter: 260,
          value: {
            it: 'Sacerdoti di Ener, cavalcatura di Shura',
            en: 'Enel’s priests, Shura’s mount',
          },
        },
        {
          episode: 173,
          chapter: 264,
          factions: ['gods-army'],
          value: {
            it: 'Guerrieri di Ener, cavalcatura di Shura',
            en: 'God’s Army, Shura’s mount',
          },
        },
        {
          episode: 193,
          chapter: 300,
          value: { it: 'Cavalcatura di Shura', en: 'Shura’s mount' },
        },
      ],
      chronicle: skypieaChronicles.fuza,
    },
    'yama': {
      relationships: skypieaRelationships.yama,
      chronicle: skypieaChronicles.yama,
      role: [
        {
          episode: 172,
          chapter: 261,
          value: {
            it: 'Comandante dei guerrieri sacri',
            en: 'Commander of the Divine Soldiers',
          },
        },
        { episode: 193, chapter: 300, value: FORMER_COMMANDER },
      ],
      log: {
        it: 'Rimprovera i sacerdoti che litigano nel santuario di Ener. Comanda i guerrieri sacri, e quando un guerriero shandia ne ha abbattuti parecchi esce lui ad affrontarlo. Per la sua mole salta e calcia come un acrobata: rispedisce indietro con un calcio la palla di cannone che gli hanno sparato.',
        en: 'He scolds the priests for squabbling in Enel’s shrine. He commands the Divine Soldiers, and once a Shandia warrior has brought down a good many of them he comes out to face him himself. For a man his size he jumps and kicks like an acrobat: he kicks the cannonball fired at him straight back.',
      },
      status: [
        { episode: 172, chapter: 261, value: 'alive' },
        // Ch 300 / ep 193: exiled to Cloud Drifting with the priests.
        { episode: 193, chapter: 300, value: 'unknown' },
      ],
      affiliation: [
        {
          episode: 172,
          chapter: 261,
          value: {
            it: 'Guerrieri sacri di Ener, comandante',
            en: 'Enel’s Divine Soldiers, commander',
          },
        },
        {
          episode: 173,
          chapter: 264,
          factions: ['gods-army'],
          value: {
            it: 'Guerrieri di Ener, comandante dei guerrieri sacri',
            en: 'God’s Army, commander of the Divine Soldiers',
          },
        },
        { episode: 193, chapter: 300, value: FORMER_COMMANDER },
      ],
    },
    'holy': {
      relationships: skypieaRelationships.holy,
      role: [
        {
          episode: 164,
          chapter: 251,
          value: {
            it: 'Cane di un sacerdote di Ener',
            en: 'Dog of one of Enel’s priests',
          },
        },
        { episode: 193, chapter: 300, value: OHMS_DOG },
      ],
      log: {
        it: 'Quando i sacerdoti inseguono un intruso per l’Upper Yard, il cane esce ululando dalla foresta e si lancia dietro di lui, e l’uomo per poco non finisce fra le sue fauci prima che un altro sacerdote allontani il cane con un calcio. Quando gli shandia attaccano la foresta, è al fianco del suo padrone, che lo chiama Holy e dice che gli assalitori non vedranno l’alba.',
        en: 'When the priests chase a trespasser across Upper Yard, the dog comes howling out of the forest after him, and the man very nearly ends up in his jaws before another priest kicks the dog aside. When the Shandia raid the forest, he is at his master’s side, and his master calls him Holy and says the raiders will not see the dawn.',
      },
      status: [
        { episode: 164, chapter: 251, value: 'alive' },
        // Ch 300 / ep 193: his fate is unknown after Ohm’s exile.
        { episode: 193, chapter: 300, value: 'unknown' },
      ],
      affiliation: [
        {
          episode: 164,
          chapter: 251,
          value: {
            it: 'Sacerdoti di Ener, cane di un sacerdote',
            en: 'Enel’s priests, a priest’s dog',
          },
        },
        {
          episode: 166,
          chapter: 253,
          value: {
            it: 'Sacerdoti di Ener, cane di Ohm',
            en: 'Enel’s priests, Ohm’s dog',
          },
        },
        {
          episode: 173,
          chapter: 264,
          factions: ['gods-army'],
          value: {
            it: 'Guerrieri di Ener, cane di Ohm',
            en: 'God’s Army, Ohm’s dog',
          },
        },
        { episode: 193, chapter: 300, value: OHMS_DOG },
      ],
      chronicle: skypieaChronicles.holy,
    },
    'shandia-chief': {
      relationships: skypieaRelationships['shandia-chief'],
      role: { it: 'Capo degli Shandia', en: 'Chief of the Shandia' },
      log: {
        it: 'Anni fa radunò i bambini del villaggio, Wiper fra loro, e raccontò di una pietra antica che i loro antenati avevano difeso a costo di moltissimi uomini. Raccontò anche di come quattrocento anni fa la loro terra fu scagliata nel cielo e tolta al suo popolo, e con lei il fuoco di Shandora. Qualunque cosa i giovani guerrieri abbiano fatto da allora di quella storia, l’hanno imparata da lui.',
        en: 'Years ago he sat the village children down, Wyper among them, and told them of an ancient stone their ancestors defended at the cost of a great many men. He told them too how their land was blasted into the sky four hundred years ago and taken from his people, and with it the fire of Shandora. Whatever the young warriors have made of that story since, they learned it from him.',
      },
      status: [{ episode: 181, chapter: 275, value: 'alive' }],
      affiliation: [
        {
          episode: 181,
          chapter: 275,
          factions: ['shandia'],
          value: { it: 'Shandia, capo', en: 'Shandia, chief' },
        },
      ],
      chronicle: skypieaChronicles['shandia-chief'],
    },
    'montblanc-noland': {
      chronicle: skypieaChronicles['montblanc-noland'],
      relationships: skypieaRelationships['montblanc-noland'],
      role: {
        it: 'Esploratore e capitano di nave',
        en: 'Explorer and ship’s captain',
      },
      log: {
        it: 'Sbarca su Jaya con il suo equipaggio e trova un popolo decimato da una malattia, che per guarire vuole offrire una ragazza al serpente che venera. Lui taglia la testa al serpente e promette di curarli tutti entro il tramonto del giorno dopo; intanto i suoi uomini restano in gabbia. Anni dopo, in patria, il re lo fa giustiziare come bugiardo.',
        en: 'He puts in at Jaya with his crew and finds a people dying of a disease, who mean to offer a girl to the snake they worship so that it will end. He cuts off the snake’s head and promises to cure them all by the next day’s sunset; until then his men stay in a cage. Years later, at home, his king has him executed as a liar.',
      },
      status: [{ episode: 187, value: 'deceased' }],
      affiliation: [
        {
          episode: 187,
          value: {
            it: 'Esploratore del Regno di Lvneel',
            en: 'Explorer of the Lvneel Kingdom',
          },
        },
      ],
      origin: [
        {
          episode: 187,
          value: {
            it: 'Regno di Lvneel, North Blue',
            en: 'Lvneel Kingdom, North Blue',
          },
        },
      ],
      epithet: [{ episode: 187, value: { it: 'Il Bugiardo', en: 'the Liar' } }],
    },
    'kalgara': {
      chronicle: skypieaChronicles.kalgara,
      relationships: skypieaRelationships.kalgara,
      role: {
        it: 'Grande guerriero shandia',
        en: 'Great warrior of the Shandia',
      },
      // Frozen at episode 187, which adapts chapters 286 (p. 9-17) to 288:
      // the friendship, the golden city and the bell come in 188 and 189.
      log: {
        it: 'Caccia dalla sua isola ogni intruso: ferma la nave di un equipaggio in fuga e ordina ai superstiti di lasciare tutto e andarsene. Quando un esploratore straniero uccide il serpente gigante che il suo popolo venera come un dio, per salvare una ragazza che stava per essergli sacrificata, Calgara lo affronta, lo trafigge alle spalle con la lancia e dice che per questo dovrà morire tutto l’equipaggio. Dopo un terremoto trova l’esploratore incastrato in una spaccatura del terreno, e resta a guardarlo mentre prova a liberarsi.',
        en: 'He drives every intruder off his island: he catches one crew’s ship as it flees and tells the survivors to leave everything behind and go. When a foreign explorer kills the giant snake his people worship as a god, to save a girl about to be sacrificed to it, Kalgara fights him, spears him from behind and says the whole crew must die for it. After an earthquake he finds the explorer trapped in a crack in the ground, and stays to watch him try to get out.',
      },
      status: [{ episode: 187, value: 'deceased' }],
      affiliation: [
        {
          episode: 187,
          chapter: 292,
          factions: ['shandia'],
          value: {
            it: 'Shandia, il grande guerriero, quattrocento anni fa',
            en: 'Shandia, the great warrior, four hundred years ago',
          },
        },
      ],
      origin: [
        {
          episode: 187,
          chapter: 292,
          place: 'jaya',
          value: { it: 'Jaya, Rotta Maggiore', en: 'Jaya, Grand Line' },
        },
      ],
    },
    'seto': {
      relationships: skypieaRelationships.seto,
      role: { it: 'Giovane shandia', en: 'Young Shandia' },
      log: {
        it: 'Quando le macchie verdi della febbre degli alberi gli comparvero sul braccio, corse sotto la pioggia e provò a raschiarle via con un sasso. Disse a Calgara che avrebbe voluto diventare come lui, un giorno, e che invece sarebbe morto così. Gli stranieri lo trovarono nella foresta e lo curarono, e una delle prime cose che fece da guarito fu chiedere a Calgara che cosa intendesse quell’uomo per progresso.',
        en: 'When the green blotches of the tree fever turned up on his arm, he ran out into the rain and tried to scrape them off with a rock. He told Kalgara he had wanted to be like him one day, and now he would die like this instead. The strangers found him in the forest and cured him, and one of the first things he did once he was well was ask Kalgara what their captain meant by progress.',
      },
      status: [{ episode: 187, value: 'deceased' }],
      affiliation: [
        {
          episode: 187,
          chapter: 292,
          factions: ['shandia'],
          value: {
            it: 'Shandia, un giovane del villaggio, quattrocento anni fa',
            en: 'Shandia, a youth of the village, four hundred years ago',
          },
        },
      ],
      origin: [
        {
          episode: 187,
          chapter: 292,
          place: 'jaya',
          value: { it: 'Jaya, Rotta Maggiore', en: 'Jaya, Grand Line' },
        },
      ],
      chronicle: skypieaChronicles.seto,
    },
    'mousse': {
      relationships: skypieaRelationships.mousse,
      role: { it: 'Fanciulla shandia', en: 'Shandia maiden' },
      log: {
        it: 'Quando il sacerdote morente disse che il villaggio si sarebbe salvato solo offrendo una ragazza agli dèi, lei accettò di andare, e alla madre in lacrime disse che non vedeva l’ora di incontrare il dio. Legata sull’altare, era a un passo dall’essere divorata quando uno straniero si arrampicò fin lassù e tagliò la testa al grande serpente. Chiusa in una gabbia accanto al suo equipaggio, è lei a chiedere che razza di uomo sia il loro capitano.',
        en: 'When the dying priest said the village could only be saved by offering a girl to the gods, she agreed to go, and told her weeping mother she was looking forward to meeting the god. Tied down on the altar, she was a moment from being eaten when a stranger climbed up and cut the great snake’s head off. Locked in a cage beside his crew, she is the one who asks them what kind of man their captain is.',
      },
      status: [{ episode: 187, chapter: 288, value: 'deceased' }],
      affiliation: [
        {
          episode: 187,
          chapter: 288,
          factions: ['shandia'],
          value: {
            it: 'Shandia, una giovane del villaggio, quattrocento anni fa',
            en: 'Shandia, a young woman of the village, four hundred years ago',
          },
        },
      ],
      origin: [
        {
          episode: 187,
          chapter: 288,
          place: 'jaya',
          value: { it: 'Jaya, Rotta Maggiore', en: 'Jaya, Grand Line' },
        },
      ],
      chronicle: skypieaChronicles.mousse,
    },
    'nola': {
      relationships: skypieaRelationships.nola,
      role: { it: 'Serpente dell’Upper Yard', en: 'Snake of Upper Yard' },
      log: {
        it: 'Ha dato la caccia agli intrusi per tutto l’Upper Yard e ne ha inghiottiti diversi interi, uno dei quali continuava a tempestargli lo stomaco di pugni, convinto di essersi perso in una caverna. Quando un fulmine l’ha fatto precipitare fra le rovine della città d’oro si è guardato attorno cercando qualcuno, non ha trovato nessuno e ha pianto finché Ener non l’ha abbattuto. Quattrocento anni fa era un giovane serpente che viveva fra quelle stesse rovine, e due Shandia gli passavano accanto andando a suonare la campana.',
        en: 'It hunted the intruders across Upper Yard and swallowed several of them whole, one of whom kept punching its stomach, convinced he was lost in a cave. When lightning dropped it into the ruins of the golden city it looked around for someone, found nobody, and cried until Enel struck it down. Four hundred years ago it was a young snake living in those same ruins, and two Shandia passed it on their way to ring the bell.',
      },
      status: [{ episode: 189, chapter: 292, value: 'alive' }],
      affiliation: [
        {
          episode: 189,
          chapter: 292,
          value: {
            it: 'Nessuna: il serpente delle rovine di Shandora',
            en: 'None: the snake of the Shandora ruins',
          },
        },
      ],
      origin: [
        {
          episode: 189,
          chapter: 292,
          place: 'jaya',
          value: { it: 'Jaya, Rotta Maggiore', en: 'Jaya, Grand Line' },
        },
      ],
      epithet: [
        {
          episode: 189,
          value: { it: 'Il signore del cielo', en: 'Master of the Sky' },
        },
      ],
      chronicle: skypieaChronicles.nola,
    },
  },
}
