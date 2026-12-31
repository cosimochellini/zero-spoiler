import type { PlaceDossier } from '~/data/types'

import { mutineer, type ThronesSaga, type ThronesVocabulary } from './saga'
import { season1Chronicles } from './season-1.chronicle'
import { season1Relationships } from './season-1.relationships'

/**
 * Season 1 of the show and *A Game of Thrones*: the main cast (#852), the
 * recurring characters of Winterfell, King’s Landing, the Vale and the
 * Riverlands (#1006), the Night’s Watch (#1007), Daenerys’s storyline in Essos (#1008) and the places its scenes are set in (#853), each filed where they appear and are named, in each medium. Chapters are the
 * site's absolute ones: the book's prologue is chapter 1, so its chapter N
 * is N + 1. Every dated step pins its chapter, because the two media gate
 * the same fact at unrelated numbers. Gates and steps are taken from the
 * Game of Thrones Wiki and A Wiki of Ice and Fire; the checks still open
 * are in `docs/content-provenance/game-of-thrones.json`.
 */
export const season1: ThronesSaga = {
  name: { it: 'Stagione 1', en: 'Season 1' },
  heading: {
    id: 'season-1',
    summary: {
      it: 'La prima stagione della serie e il primo libro, A Game of Thrones.',
      en: 'The show’s first season and the first book, A Game of Thrones.',
    },
    visual: { art: 'season-1', tint: 'ocher' },
  },
  entries: [
    // Show: "Winter Is Coming", he rides out to behead a deserter and is called
    // Lord Stark and Ned. Books: Bran I (site chapter 2), the same execution.
    {
      id: 'eddard-stark',
      kind: 'character',
      revealedAtEpisode: 1,
      revealedAtChapter: 2,
      name: { it: 'Eddard Stark', en: 'Eddard Stark' },
      // What his family and friends call him.
      shortNames: { add: ['Ned'] },
      summary: {
        it: 'Il lord di Grande Inverno, che governa il Nord e fa giustizia di persona.',
        en: 'The lord of Winterfell, who rules the North and carries out his own sentences.',
      },
      visual: { art: 'eddard-stark', tint: 'ice' },
    },
    // Show: "Winter Is Coming", she brings her husband the news of the Hand's
    // death. Books: Catelyn I (site chapter 3), the same scene in the godswood.
    {
      id: 'catelyn-stark',
      kind: 'character',
      revealedAtEpisode: 1,
      revealedAtChapter: 3,
      name: { it: 'Catelyn Stark', en: 'Catelyn Stark' },
      // What the book calls her once she is back; the show never does.
      shortNames: {
        add: [
          {
            episode: 74,
            chapter: 268,
            name: { it: 'Stoneheart', en: 'Stoneheart' },
          },
        ],
      },
      summary: {
        it: 'La moglie di Eddard Stark e la signora di Grande Inverno.',
        en: 'Eddard Stark’s wife and the lady of Winterfell.',
      },
      visual: { art: 'catelyn-stark', tint: 'blue' },
    },
    // Show: "Winter Is Coming", at the archery practice and the execution.
    // Books: Bran I (site chapter 2), he rides to the execution and finds the pups.
    {
      id: 'robb-stark',
      kind: 'character',
      revealedAtEpisode: 1,
      revealedAtChapter: 2,
      name: { it: 'Robb Stark', en: 'Robb Stark' },
      summary: {
        it: 'Il figlio maggiore di Eddard Stark ed erede di Grande Inverno.',
        en: 'Eddard Stark’s eldest son and the heir to Winterfell.',
      },
      visual: { art: 'robb-stark', tint: 'ocher' },
    },
    // Show: "Winter Is Coming", at her needlework and in the yard for the king.
    // Books: Eddard I (site chapter 5), in the yard when the king arrives, and
    // named in the betrothal talk.
    {
      id: 'sansa-stark',
      kind: 'character',
      revealedAtEpisode: 1,
      revealedAtChapter: 5,
      name: { it: 'Sansa Stark', en: 'Sansa Stark' },
      // The name she hides under in the Vale.
      shortNames: {
        add: [
          { episode: 35, chapter: 212, name: { it: 'Alayne', en: 'Alayne' } },
        ],
      },
      summary: {
        it: 'La figlia maggiore di Eddard e Catelyn Stark.',
        en: 'The elder daughter of Eddard and Catelyn Stark.',
      },
      visual: { art: 'sansa-stark', tint: 'lavender' },
    },
    // Show: "Winter Is Coming", she shoots the arrow past Bran and greets the
    // king in a helmet. Books: Eddard I (site chapter 5), in the yard when the
    // king arrives.
    {
      id: 'arya-stark',
      kind: 'character',
      revealedAtEpisode: 1,
      revealedAtChapter: 5,
      name: { it: 'Arya Stark', en: 'Arya Stark' },
      // The names she hides under. Only the show’s Arya is Lanna, only
      // the book’s is Cat, the name she takes at chapter 248; a girl Sam meets
      // uses it at 252, and 260 calls Arya Cat of the Canals.
      shortNames: {
        add: [
          { episode: 10, chapter: 75, name: { it: 'Arry', en: 'Arry' } },
          { episode: 48, chapter: 345, name: { it: 'Lanna', en: 'Lanna' } },
          {
            episode: 74,
            chapter: 260,
            name: { it: 'Cat dei Canali', en: 'Cat of the Canals' },
          },
        ],
      },
      summary: {
        it: 'La figlia minore di Eddard e Catelyn Stark.',
        en: 'The younger daughter of Eddard and Catelyn Stark.',
      },
      visual: { art: 'arya-stark', tint: 'sand' },
    },
    // Show: "Winter Is Coming", at the archery practice and the execution.
    // Books: Bran I (site chapter 2), his own chapter.
    {
      id: 'bran-stark',
      kind: 'character',
      revealedAtEpisode: 1,
      revealedAtChapter: 2,
      name: { it: 'Bran Stark', en: 'Bran Stark' },
      summary: {
        it: 'Uno dei figli più piccoli di Eddard Stark.',
        en: 'One of Eddard Stark’s younger sons.',
      },
      visual: { art: 'bran-stark', tint: 'green' },
    },
    // Show: "Winter Is Coming", in the yard when the king arrives. Books:
    // Eddard I (site chapter 5), in the same welcome.
    {
      id: 'rickon-stark',
      kind: 'character',
      revealedAtEpisode: 1,
      revealedAtChapter: 5,
      name: { it: 'Rickon Stark', en: 'Rickon Stark' },
      summary: {
        it: 'Il figlio più piccolo di Eddard e Catelyn Stark.',
        en: 'The youngest son of Eddard and Catelyn Stark.',
      },
      visual: { art: 'rickon-stark', tint: 'acid' },
    },
    // Show: "Winter Is Coming", at the archery practice and the execution.
    // Books: Bran I (site chapter 2), he tells Bran not to look away.
    {
      id: 'jon-snow',
      kind: 'character',
      revealedAtEpisode: 1,
      revealedAtChapter: 2,
      name: { it: 'Jon Snow', en: 'Jon Snow' },
      summary: {
        it: 'Il figlio bastardo di Eddard Stark, cresciuto a Grande Inverno con i fratellastri.',
        en: 'Eddard Stark’s bastard son, raised at Winterfell with his half-siblings.',
      },
      visual: { art: 'jon-snow', tint: 'blue' },
    },
    // Show: "Winter Is Coming", he arrives for the feast and talks with Jon.
    // Books: Jon I (site chapter 6), the same talk at the feast.
    {
      id: 'benjen-stark',
      kind: 'character',
      revealedAtEpisode: 1,
      revealedAtChapter: 6,
      name: { it: 'Benjen Stark', en: 'Benjen Stark' },
      summary: {
        it: 'Il fratello minore di Eddard Stark, ranger dei Guardiani della notte.',
        en: 'Eddard Stark’s younger brother, a ranger of the Night’s Watch.',
      },
      visual: { art: 'benjen-stark', tint: 'cyan' },
    },
    // Show: found as a pup in episode 1, first called by name in "The Pointy
    // End" (episode 8), the first synopsis that names him.
    // Books: Jon II (site chapter 11), in the yard at Robb's farewell to Jon.
    {
      id: 'grey-wind',
      kind: 'character',
      revealedAtEpisode: 8,
      revealedAtChapter: 11,
      name: { it: 'Vento Grigio', en: 'Grey Wind' },
      summary: {
        it: 'Il meta-lupo di Robb Stark.',
        en: 'Robb Stark’s direwolf.',
      },
      visual: { art: 'grey-wind', tint: 'azure' },
    },
    // Show: "Winter Is Coming", found as a pup; Sansa names her. Books: Sansa I
    // (site chapter 16), Sansa feeds her under the table at the inn.
    {
      id: 'lady-direwolf',
      kind: 'character',
      revealedAtEpisode: 1,
      revealedAtChapter: 16,
      commonWord: true,
      name: { it: 'Lady', en: 'Lady' },
      summary: {
        it: 'La meta-lupa di Sansa Stark.',
        en: 'Sansa Stark’s direwolf.',
      },
      visual: { art: 'lady-direwolf', tint: 'pink' },
    },
    // Show: found as a pup in episode 1, first called by name in "The
    // Kingsroad" (episode 2). Books: Arya I
    // (site chapter 8), she waits for Arya after the needlework lesson.
    {
      id: 'nymeria',
      kind: 'character',
      revealedAtEpisode: 2,
      revealedAtChapter: 8,
      name: { it: 'Nymeria', en: 'Nymeria' },
      summary: {
        it: 'La meta-lupa di Arya Stark.',
        en: 'Arya Stark’s direwolf.',
      },
      visual: { art: 'nymeria', tint: 'orange' },
    },
    // Show: found as a pup in episode 1, first called by name in "Cripples,
    // Bastards, and Broken Things" (episode 4). Books: Bran III
    // (site chapter 18), Bran wakes and gives his name.
    {
      id: 'summer-direwolf',
      kind: 'character',
      revealedAtEpisode: 4,
      revealedAtChapter: 18,
      name: { it: 'Estate', en: 'Summer' },
      summary: {
        it: 'Il meta-lupo di Bran Stark.',
        en: 'Bran Stark’s direwolf.',
      },
      visual: { art: 'summer-direwolf', tint: 'yellow' },
    },
    // Show: found as a pup in episode 1, first called by name in "Fire and
    // Blood" (episode 10). Books: Bran IV
    // (site chapter 25), playing with Rickon in the yard.
    {
      id: 'shaggydog',
      kind: 'character',
      revealedAtEpisode: 10,
      revealedAtChapter: 25,
      name: { it: 'Cagnaccio', en: 'Shaggydog' },
      summary: {
        it: 'Il meta-lupo di Rickon Stark.',
        en: 'Rickon Stark’s direwolf.',
      },
      visual: { art: 'shaggydog', tint: 'violet' },
    },
    // Show: the runt Jon claims in episode 1, first called by name in
    // "Cripples, Bastards, and Broken Things" (episode 4). Books: Jon I
    // (site chapter 6), Jon feeds him at the feast and explains the name.
    {
      id: 'ghost-direwolf',
      kind: 'character',
      revealedAtEpisode: 4,
      revealedAtChapter: 6,
      name: { it: 'Spettro', en: 'Ghost' },
      summary: {
        it: 'Il meta-lupo bianco di Jon Snow.',
        en: 'Jon Snow’s white direwolf.',
      },
      visual: { art: 'ghost-direwolf', tint: 'ivory' },
    },
    // Show: rides out to the deserter’s execution and finds the direwolf pups,
    // "Winter Is Coming" (episode 1; spoken name unverified). Books: Bran I,
    // named as Lord Eddard’s ward bringing Ice to the execution (chapter 2).
    {
      id: 'theon-greyjoy',
      kind: 'character',
      revealedAtEpisode: 1,
      revealedAtChapter: 2,
      name: { it: 'Theon Greyjoy', en: 'Theon Greyjoy' },
      // The name Ramsay gives him. The book says it from chapter 90 of Ramsay’s
      // servant, whose texts use it, and of Theon only at 284: the scan does not
      // guard the tie in chapters 90–283, only his epithet’s own pin does
      // (30/284, thronesSeason4Dreadfort.test.ts).
      shortNames: {
        add: [{ episode: 30, chapter: 90, name: { it: 'Reek', en: 'Reek' } }],
      },
      summary: {
        it: 'Il pupillo di Eddard Stark, cresciuto a Grande Inverno insieme ai suoi figli.',
        en: 'Eddard Stark’s ward, raised at Winterfell alongside his sons.',
      },
      visual: { art: 'theon-greyjoy', tint: 'ocher' },
    },
    // Show: brings the hidden letter to Lord and Lady Stark, "Winter Is Coming"
    // (episode 1; spoken name unverified). Books: Catelyn II, announced as
    // Maester Luwin with the letter hidden in a box (chapter 7).
    {
      id: 'luwin',
      kind: 'character',
      revealedAtEpisode: 1,
      revealedAtChapter: 7,
      name: { it: 'Luwin', en: 'Luwin' },
      summary: {
        it: 'Il maestro di Grande Inverno, che consiglia gli Stark e cura i malati del castello.',
        en: 'The maester of Winterfell, who advises the Starks and tends the castle’s sick.',
      },
      visual: { art: 'luwin', tint: 'sand' },
    },
    // Show: tells Lord Stark the deserter has been caught, "Winter Is Coming"
    // (episode 1; spoken name unverified). Books: Arya I, watching Bran and
    // Tommen spar in the yard as master-at-arms (chapter 8).
    {
      id: 'rodrik-cassel',
      kind: 'character',
      revealedAtEpisode: 1,
      revealedAtChapter: 8,
      name: { it: 'Rodrik Cassel', en: 'Rodrik Cassel' },
      summary: {
        it: 'Il maestro d’armi di Grande Inverno, un cavaliere anziano al servizio degli Stark.',
        en: 'The master-at-arms of Winterfell, an old knight in the Starks’ service.',
      },
      visual: { art: 'rodrik-cassel', tint: 'ivory' },
    },
    // Show: sits by Bran’s bed and tells him of the Long Night, "Lord Snow"
    // (episode 3; spoken name unverified). Books: Catelyn III, bathes Catelyn
    // after the attack on Bran (chapter 15).
    {
      id: 'old-nan',
      kind: 'character',
      revealedAtEpisode: 3,
      revealedAtChapter: 15,
      name: { it: 'Vecchia Nan', en: 'Old Nan' },
      // An ordinary word.
      shortNames: { drop: ['Old'] },
      summary: {
        it: 'Un’anziana della servitù di Grande Inverno che racconta storie ai figli degli Stark.',
        en: 'An old servant at Winterfell who tells stories to the Stark children.',
      },
      visual: { art: 'old-nan', tint: 'lavender' },
    },
    // Show: seen unnamed among the household in episode 1; Theon calls him by
    // name to carry Bran to the hall, "Cripples, Bastards, and Broken Things"
    // (episode 4). Books: Bran IV, carries Bran down to the hall (chapter 25);
    // his earlier chapters are mentions and Bran’s dream in Bran III.
    {
      id: 'hodor',
      kind: 'character',
      revealedAtEpisode: 4,
      revealedAtChapter: 25,
      name: { it: 'Hodor', en: 'Hodor' },
      summary: {
        it: 'Un servitore di Grande Inverno, enorme e semplice, che dice una sola parola: il suo nome.',
        en: 'A huge, simple servant at Winterfell who says only one word: his own name.',
      },
      visual: { art: 'hodor', tint: 'green' },
    },
    // Show: one of the outlaws who waylay Bran in the wolfswood, "A Golden
    // Crown" (episode 6; spoken name unverified). Books: Bran V, the tall woman
    // named in the same ambush (chapter 38).
    {
      id: 'osha',
      kind: 'character',
      revealedAtEpisode: 6,
      revealedAtChapter: 38,
      name: { it: 'Osha', en: 'Osha' },
      summary: {
        it: 'Una donna dei Bruti che tende un agguato a Bran nel bosco e si arrende a suo fratello.',
        en: 'A wildling woman who waylays Bran in the woods and surrenders to his brother.',
      },
      visual: { art: 'osha', tint: 'teal' },
    },
    // Show: teaches Sansa and Arya needlework, "Winter Is Coming" (episode 1;
    // spoken name unverified). Books: Arya I, Septa Mordane at the needlework
    // lesson (chapter 8).
    {
      id: 'mordane',
      kind: 'character',
      revealedAtEpisode: 1,
      revealedAtChapter: 8,
      name: { it: 'Mordane', en: 'Mordane' },
      summary: {
        it: 'La septa che educa le figlie di Eddard Stark.',
        en: 'The septa who teaches Eddard Stark’s daughters.',
      },
      visual: { art: 'mordane', tint: 'ice' },
    },
    // Show: rides with Lord Stark to the execution, "Winter Is Coming" (episode
    // 1; spoken name unverified). Books: Bran I, among the riders who find the
    // direwolf (chapter 2).
    {
      id: 'jory-cassel',
      kind: 'character',
      revealedAtEpisode: 1,
      revealedAtChapter: 2,
      name: { it: 'Jory Cassel', en: 'Jory Cassel' },
      summary: {
        it: 'Il capitano della guardia di Eddard Stark.',
        en: 'The captain of Eddard Stark’s guard.',
      },
      visual: { art: 'jory-cassel', tint: 'blue' },
    },
    // Show: Lord Commander Mormont with Tyrion at Castle Black, "Lord Snow"
    // (episode 3; spoken name unverified). Books: Jon III, gives Jon his
    // brother’s letter (chapter 20).
    {
      id: 'jeor-mormont',
      kind: 'character',
      revealedAtEpisode: 3,
      revealedAtChapter: 20,
      name: { it: 'Jeor Mormont', en: 'Jeor Mormont' },
      summary: {
        it: 'Il lord comandante dei Guardiani della notte, a Castello Nero.',
        en: 'The Lord Commander of the Night’s Watch, at Castle Black.',
      },
      visual: { art: 'jeor-mormont', tint: 'azure' },
    },
    // Show: Maester Aemon with the Lord Commander and Tyrion, "Lord Snow"
    // (episode 3; spoken name unverified). Books: Tyrion III, at the officers’
    // supper, calls Tyrion a giant (chapter 22).
    {
      id: 'aemon',
      kind: 'character',
      revealedAtEpisode: 3,
      revealedAtChapter: 22,
      name: { it: 'Aemon', en: 'Aemon' },
      summary: {
        it: 'Il maestro di Castello Nero, cieco e molto anziano.',
        en: 'The maester of Castle Black, blind and very old.',
      },
      visual: { art: 'aemon', tint: 'violet' },
    },
    // Show: arrives in the yard and gives his name, "Cripples, Bastards, and
    // Broken Things" (episode 4). Books: Jon IV, enters the yard and introduces
    // himself (chapter 27).
    {
      id: 'samwell-tarly',
      kind: 'character',
      revealedAtEpisode: 4,
      revealedAtChapter: 27,
      name: { it: 'Samwell Tarly', en: 'Samwell Tarly' },
      summary: {
        it: 'Un ragazzo di nobile famiglia mandato alla Barriera, che si dichiara un codardo.',
        en: 'A boy of a noble family sent to the Wall, who calls himself a coward.',
      },
      visual: { art: 'samwell-tarly', tint: 'yellow' },
    },
    // Show: trains Jon and the recruits, "Lord Snow" (episode 3; spoken name
    // unverified). Books: Jon III, Ser Alliser at sword training (chapter 20).
    {
      id: 'alliser-thorne',
      kind: 'character',
      revealedAtEpisode: 3,
      revealedAtChapter: 20,
      name: { it: 'Alliser Thorne', en: 'Alliser Thorne' },
      summary: {
        it: 'Il maestro d’armi di Castello Nero, che addestra le reclute e deride Jon chiamandolo “Lord Snow”.',
        en: 'The master-at-arms of Castle Black, who trains the recruits and mocks Jon as “Lord Snow”.',
      },
      visual: { art: 'alliser-thorne', tint: 'sand' },
    },
    // Show: joins the party bound for the Wall with two convicts, "Lord Snow"
    // (episode 3; spoken name unverified). Books: Tyrion II, met at the edge of
    // the wolfswood (chapter 14).
    {
      id: 'yoren',
      kind: 'character',
      revealedAtEpisode: 3,
      revealedAtChapter: 14,
      name: { it: 'Yoren', en: 'Yoren' },
      summary: {
        it: 'Un confratello dei Guardiani della notte che gira il regno in cerca di reclute.',
        en: 'A brother of the Night’s Watch who travels the realm looking for recruits.',
      },
      visual: { art: 'yoren', tint: 'cyan' },
    },
    // Show: arrives at Winterfell with the king and is named as the queen in
    // "Winter Is Coming". Books: Eddard I, Ned bows as Queen Cersei steps down
    // from the wheelhouse.
    {
      id: 'cersei-lannister',
      kind: 'character',
      revealedAtEpisode: 1,
      revealedAtChapter: 5,
      name: { it: 'Cersei Lannister', en: 'Cersei Lannister' },
      summary: {
        it: 'La regina dei Sette Regni, moglie di re Robert, che arriva a Grande Inverno con la corte.',
        en: 'The queen of the Seven Kingdoms, King Robert’s wife, who comes to Winterfell with the court.',
      },
      visual: { art: 'cersei-lannister', tint: 'ocher' },
    },
    // Show: rides into Winterfell in the white cloak of the king’s guard and is
    // named in "Winter Is Coming". Books: Eddard I, Ned picks out Ser Jaime
    // among the riders.
    {
      id: 'jaime-lannister',
      kind: 'character',
      revealedAtEpisode: 1,
      revealedAtChapter: 5,
      name: { it: 'Jaime Lannister', en: 'Jaime Lannister' },
      summary: {
        it: 'Un cavaliere della Guardia reale e fratello della regina, al seguito del re fino a Grande Inverno.',
        en: 'A knight of the Kingsguard and the queen’s brother, who rides north with the king.',
      },
      visual: { art: 'jaime-lannister', tint: 'yellow' },
    },
    // Show: named in "Winter Is Coming" ("You’re Tyrion Lannister? The Queen’s
    // brother?"). Books: Eddard I, Ned recognises him among the king’s party.
    {
      id: 'tyrion-lannister',
      kind: 'character',
      revealedAtEpisode: 1,
      revealedAtChapter: 5,
      name: { it: 'Tyrion Lannister', en: 'Tyrion Lannister' },
      summary: {
        it: 'Il fratello minore della regina, un nano che viaggia verso nord con la corte.',
        en: 'The queen’s younger brother, a dwarf who travels north with the court.',
      },
      visual: { art: 'tyrion-lannister', tint: 'wine' },
    },
    // Show: skins a stag in his camp and talks with Jaime in "You Win or You
    // Die". Books: Tyrion VII, Tyrion finds Lord Tywin at the inn at the
    // crossroads with his army.
    {
      id: 'tywin-lannister',
      kind: 'character',
      revealedAtEpisode: 7,
      revealedAtChapter: 57,
      name: { it: 'Tywin Lannister', en: 'Tywin Lannister' },
      summary: {
        it: 'Il signore di Castel Granito, padre della regina e dei suoi fratelli, alla testa dell’esercito dei Lannister.',
        en: 'The lord of Casterly Rock, father of the queen and her brothers, at the head of the Lannister army.',
      },
      visual: { art: 'tywin-lannister', tint: 'ocher' },
    },
    // Show: named as the prince at the arrival in "Winter Is Coming". Books:
    // Eddard I, Ned recognises Prince Joffrey among the riders.
    {
      id: 'joffrey-baratheon',
      kind: 'character',
      revealedAtEpisode: 1,
      revealedAtChapter: 5,
      name: { it: 'Joffrey Baratheon', en: 'Joffrey Baratheon' },
      summary: {
        it: 'Il figlio maggiore del re e suo erede, arrivato a nord con i genitori.',
        en: 'The king’s eldest son and heir, who comes north with his parents.',
      },
      visual: { art: 'joffrey-baratheon', tint: 'ocher' },
    },
    // Show: steps out of the wheelhouse at Winterfell in "Winter Is Coming".
    // Books: Jon I, Jon watches Princess Myrcella enter the feast on Robb’s arm.
    {
      id: 'myrcella-baratheon',
      kind: 'character',
      revealedAtEpisode: 1,
      revealedAtChapter: 6,
      name: { it: 'Myrcella Baratheon', en: 'Myrcella Baratheon' },
      summary: {
        it: 'La figlia del re e della regina, in viaggio con la famiglia reale.',
        en: 'The daughter of the king and queen, travelling with the royal family.',
      },
      visual: { art: 'myrcella-baratheon', tint: 'pink' },
    },
    // Show: steps out of the wheelhouse at Winterfell in "Winter Is Coming".
    // Books: Jon I, Prince Tommen escorts Arya into the feast.
    {
      id: 'tommen-baratheon',
      kind: 'character',
      revealedAtEpisode: 1,
      revealedAtChapter: 6,
      name: { it: 'Tommen Baratheon', en: 'Tommen Baratheon' },
      summary: {
        it: 'Il figlio minore del re e della regina, in viaggio con la famiglia reale.',
        en: 'The younger son of the king and queen, travelling with the royal family.',
      },
      visual: { art: 'tommen-baratheon', tint: 'flamingo' },
    },
    // Show: rides into Winterfell and greets Ned in "Winter Is Coming". Books:
    // Eddard I, King Robert calls out to Ned at the gate.
    {
      id: 'robert-baratheon',
      kind: 'character',
      revealedAtEpisode: 1,
      revealedAtChapter: 5,
      name: { it: 'Robert Baratheon', en: 'Robert Baratheon' },
      summary: {
        it: 'Il re dei Sette Regni, che viene a Grande Inverno a trovare il vecchio amico che ne è signore.',
        en: 'The king of the Seven Kingdoms, who comes to Winterfell to see his old friend, its lord.',
      },
      visual: { art: 'robert-baratheon', tint: 'orange' },
    },
    // Show: greets Ned at the small council in "Lord Snow". Books: Sansa I,
    // Sansa guesses the green knight is Renly, the king’s youngest brother.
    {
      id: 'renly-baratheon',
      kind: 'character',
      revealedAtEpisode: 3,
      revealedAtChapter: 16,
      name: { it: 'Renly Baratheon', en: 'Renly Baratheon' },
      summary: {
        it: 'Il fratello minore del re, un lord che segue la corte.',
        en: 'The king’s younger brother, a lord who keeps to the court.',
      },
      visual: { art: 'renly-baratheon', tint: 'green' },
    },
    // Show: receives Catelyn and Tyrion at the Eyrie in "The Wolf and the
    // Lion". Books: Catelyn VI, Catelyn reaches her sister at the Eyrie.
    {
      id: 'lysa-arryn',
      kind: 'character',
      revealedAtEpisode: 5,
      revealedAtChapter: 35,
      name: { it: 'Lysa Arryn', en: 'Lysa Arryn' },
      summary: {
        it: 'La sorella di Catelyn, vedova del Primo Cavaliere del Re, chiusa con il figlio nel Nido dell’Aquila.',
        en: 'Catelyn’s sister, widow of the Hand of the King, shut away with her son in the Eyrie.',
      },
      visual: { art: 'lysa-arryn', tint: 'azure' },
    },
    // The books call him Robert Arryn; the show renames him Robin, and the
    // record takes the show’s name. Show: on his mother’s lap at the Eyrie in
    // "The Wolf and the Lion". Books: Catelyn VI, at Lysa’s side in the Eyrie.
    // The nursing and the wish to see a prisoner fly are the show's at episode
    // 5 and the books' only at Tyrion V (site chapter 39), so his log leaves
    // them to the dated relationship cards (#1355).
    {
      id: 'robin-arryn',
      kind: 'character',
      revealedAtEpisode: 5,
      revealedAtChapter: 35,
      name: { it: 'Robin Arryn', en: 'Robin Arryn' },
      summary: {
        it: 'Il figlio piccolo e malaticcio di Lysa, lord del Nido dell’Aquila.',
        en: 'Lysa’s small and sickly son, lord of the Eyrie.',
      },
      visual: { art: 'robin-arryn', tint: 'ice' },
    },
    // Show: offers Tyrion his room at the inn at the crossroads in "Cripples,
    // Bastards, and Broken Things". Books: present unnamed at the inn in
    // Catelyn V; Tyrion IV names him on the high road.
    {
      id: 'bronn',
      kind: 'character',
      revealedAtEpisode: 4,
      revealedAtChapter: 32,
      name: { it: 'Bronn', en: 'Bronn' },
      summary: {
        it: 'Un mercenario che si trova alla locanda all’incrocio la notte in cui Tyrion viene fatto prigioniero.',
        en: 'A sellsword who is at the inn at the crossroads the night Tyrion is taken prisoner.',
      },
      visual: { art: 'bronn', tint: 'sand' },
    },
    // Show: Bronn brings her to Tyrion’s tent and she gives her name in
    // "Baelor". Books: Tyrion VIII, Bronn has found Tyrion a girl named Shae.
    {
      id: 'shae',
      kind: 'character',
      revealedAtEpisode: 9,
      revealedAtChapter: 63,
      name: { it: 'Shae', en: 'Shae' },
      summary: {
        it: 'Una giovane al seguito dell’esercito che Bronn porta a Tyrion la sera prima di una battaglia.',
        en: 'A young camp follower whom Bronn brings to Tyrion on the eve of a battle.',
      },
      visual: { art: 'shae', tint: 'magenta' },
    },
    // Show: bargains with Catelyn at the Twins in "Baelor". Books: Catelyn IX,
    // Catelyn meets him in his castle at the Twins.
    {
      id: 'walder-frey',
      kind: 'character',
      revealedAtEpisode: 9,
      revealedAtChapter: 60,
      name: { it: 'Walder Frey', en: 'Walder Frey' },
      summary: {
        it: 'Il vecchio signore delle Torri Gemelle, dove l’esercito di Robb deve attraversare il fiume.',
        en: 'The old lord of the Twins, where Robb’s army needs to cross the river.',
      },
      visual: { art: 'walder-frey', tint: 'teal' },
    },
    // Show only. Seen with Tyrion in "Winter Is Coming" but not named there; Theon
    // and Jon name her in "Cripples, Bastards, and Broken Things". The chapter
    // orders her at Bran IV, where Tyrion stops at Winterfell on his way back.
    {
      id: 'ros',
      kind: 'character',
      source: 'episode',
      revealedAtEpisode: 4,
      revealedAtChapter: 25,
      name: { it: 'Ros', en: 'Ros' },
      summary: {
        it: 'Una prostituta del borgo fuori Grande Inverno.',
        en: 'A prostitute in the town outside Winterfell.',
      },
      visual: { art: 'ros', tint: 'lavender' },
    },
    // Show: the Hound brings Sansa to him at the Inn at the Crossroads and says
    // who he is, "The Kingsroad" (episode 2; spoken name unverified). Books:
    // Sansa I, Joffrey names him to Sansa as the King's Justice (chapter 16).
    {
      id: 'ilyn-payne',
      kind: 'character',
      revealedAtEpisode: 2,
      revealedAtChapter: 16,
      name: { it: 'Ilyn Payne', en: 'Ilyn Payne' },
      summary: {
        it: 'Il boia del re, un cavaliere che non può parlare.',
        en: 'The king’s headsman, a knight who cannot speak.',
      },
      visual: { art: 'ilyn-payne', tint: 'sand' },
    },
    // Show: trades war stories with the king and Jaime Lannister in the Red
    // Keep, "Lord Snow" (episode 3; spoken name unverified). Books: Sansa I,
    // introduces himself to Sansa as Lord Commander of the Kingsguard (chapter 16).
    {
      id: 'barristan-selmy',
      kind: 'character',
      revealedAtEpisode: 3,
      revealedAtChapter: 16,
      name: { it: 'Barristan Selmy', en: 'Barristan Selmy' },
      summary: {
        it: 'Il lord comandante della Guardia Reale, un vecchio cavaliere al servizio del re.',
        en: 'The Lord Commander of the Kingsguard, an old knight in the king’s service.',
      },
      visual: { art: 'barristan-selmy', tint: 'ice' },
    },
    // Show: brought before Eddard to teach Arya, "Lord Snow" (episode 3).
    // Books: Arya II, meets Arya in the Small Hall as her new dancing master
    // (chapter 23).
    {
      id: 'syrio-forel',
      kind: 'character',
      revealedAtEpisode: 3,
      revealedAtChapter: 23,
      name: { it: 'Syrio Forel', en: 'Syrio Forel' },
      summary: {
        it: 'Uno spadaccino di Braavos, un tempo primo spadaccino della città, assunto per insegnare la spada ad Arya Stark.',
        en: 'A swordsman from Braavos, once the city’s First Sword, hired to teach Arya Stark the sword.',
      },
      visual: { art: 'syrio-forel', tint: 'azure' },
    },
    // Show: greets Eddard on his arrival and sits at the small council,
    // "Lord Snow" (episode 3). Books: Catelyn IV, receives Catelyn in secret
    // in King's Landing (chapter 19).
    {
      id: 'petyr-baelish',
      kind: 'character',
      revealedAtEpisode: 3,
      revealedAtChapter: 19,
      name: { it: 'Petyr Baelish', en: 'Petyr Baelish' },
      // His byname.
      shortNames: { add: ['Littlefinger', 'Ditocorto'] },
      summary: {
        it: 'Il maestro del conio del Concilio ristretto, che conosce Catelyn Stark fin da quando erano ragazzi.',
        en: 'The master of coin on the small council, who has known Catelyn Stark since they were young.',
      },
      visual: { art: 'petyr-baelish', tint: 'teal' },
    },
    // Show: greets Eddard at his first small council, "Lord Snow" (episode 3).
    // Books: Catelyn IV, joins Littlefinger and Catelyn to look at the dagger
    // (chapter 19).
    {
      id: 'varys',
      kind: 'character',
      revealedAtEpisode: 3,
      revealedAtChapter: 19,
      name: { it: 'Varys', en: 'Varys' },
      summary: {
        it: 'Un membro del Concilio ristretto, che raccoglie tutto ciò che si dice in città.',
        en: 'A member of the small council, who gathers what is said in the city.',
      },
      visual: { art: 'varys', tint: 'lavender' },
    },
    // Show: calls the small council to greet the new Hand, "Lord Snow"
    // (episode 3). Books: Eddard IV, waits for Eddard with the council and is
    // greeted as Grand Maester (chapter 21).
    {
      id: 'pycelle',
      kind: 'character',
      revealedAtEpisode: 3,
      revealedAtChapter: 21,
      name: { it: 'Pycelle', en: 'Pycelle' },
      summary: {
        it: 'Il gran maestro, un uomo molto anziano che siede nel Concilio ristretto del re.',
        en: 'The Grand Maester, a very old man who sits on the king’s small council.',
      },
      visual: { art: 'pycelle', tint: 'ivory' },
    },
    // Show: Littlefinger names the Hound, Sandor, while telling Sansa about his
    // scars at the tourney, "Cripples, Bastards, and Broken Things" (episode 4);
    // he is on screen from episode 1, his name aloud there unverified. Books:
    // Eddard I, Eddard recognizes him in the king's party at Winterfell (chapter 5).
    {
      id: 'sandor-clegane',
      kind: 'character',
      revealedAtEpisode: 4,
      revealedAtChapter: 5,
      name: { it: 'Sandor Clegane', en: 'Sandor Clegane' },
      shortNames: {
        add: [
          { episode: 4, chapter: 16, name: { it: 'Mastino', en: 'Hound' } },
        ],
      },
      summary: {
        it: 'Un uomo enorme che viaggia con il seguito del re e fa da guardia al principe Joffrey.',
        en: 'A huge man who travels with the king’s party and guards Prince Joffrey.',
      },
      visual: { art: 'sandor-clegane', tint: 'ocher' },
    },
    // Show: reports to the small council on the tourney crowds,
    // "Cripples, Bastards, and Broken Things" (episode 4). Books: Eddard VI,
    // the same report to the council (chapter 28).
    {
      id: 'janos-slynt',
      kind: 'character',
      revealedAtEpisode: 4,
      revealedAtChapter: 28,
      name: { it: 'Janos Slynt', en: 'Janos Slynt' },
      summary: {
        it: 'Il comandante della Guardia cittadina di Approdo del Re.',
        en: 'The commander of the City Watch of King’s Landing.',
      },
      visual: { art: 'janos-slynt', tint: 'yellow' },
    },
    // Show: the armorer introduces his apprentice to Eddard at the forge,
    // "Cripples, Bastards, and Broken Things" (episode 4). Books: Eddard VI,
    // the same visit to the forge (chapter 28).
    {
      id: 'gendry',
      kind: 'character',
      revealedAtEpisode: 4,
      revealedAtChapter: 28,
      name: { it: 'Gendry', en: 'Gendry' },
      summary: {
        it: 'Un apprendista armaiolo di Approdo del Re, che il precedente Primo Cavaliere era andato a trovare.',
        en: 'An armorer’s apprentice in King’s Landing whom the previous Hand went to see.',
      },
      visual: { art: 'gendry', tint: 'orange' },
    },
    // Show: kills Ser Hugh in a joust, and Littlefinger names him to Sansa as
    // the Mountain That Rides, "Cripples, Bastards, and Broken Things"
    // (episode 4). Books: Sansa II, thunders past Sansa at the Hand's tourney,
    // named in her account (chapter 30); the Hound himself tells her of the
    // burning that night.
    {
      id: 'gregor-clegane',
      kind: 'character',
      revealedAtEpisode: 4,
      revealedAtChapter: 30,
      name: { it: 'Gregor Clegane', en: 'Gregor Clegane' },
      summary: {
        it: 'Un cavaliere di statura enorme, detto la Montagna, fratello maggiore di Sandor Clegane.',
        en: 'A knight of enormous size, called the Mountain, Sandor Clegane’s elder brother.',
      },
      visual: { art: 'gregor-clegane', tint: 'sand' },
    },
    // Show: called to the lists and gives Sansa a rose, "The Wolf and the Lion"
    // (episode 5); named in episode 3 without appearing. Books: Sansa II, rides
    // in the Hand's tourney and gives Sansa a red rose (chapter 30).
    {
      id: 'loras-tyrell',
      kind: 'character',
      revealedAtEpisode: 5,
      revealedAtChapter: 30,
      name: { it: 'Loras Tyrell', en: 'Loras Tyrell' },
      summary: {
        it: 'Un giovane cavaliere di Casa Tyrell, detto il Cavaliere dei Fiori, che giostra al torneo in onore del nuovo Primo Cavaliere.',
        en: 'A young knight of House Tyrell, called the Knight of Flowers, who jousts in the tourney for the new Hand.',
      },
      visual: { art: 'loras-tyrell', tint: 'green' },
    },
    // Show: named in Pentos in "Winter Is Coming" (episode 1). Books: POV of
    // Daenerys I (AGOT chapter 3, site chapter 4), in Illyrio's manse.
    {
      id: 'daenerys-targaryen',
      kind: 'character',
      revealedAtEpisode: 1,
      revealedAtChapter: 4,
      name: { it: 'Daenerys Targaryen', en: 'Daenerys Targaryen' },
      summary: {
        it: 'Una principessa Targaryen in esilio, che il fratello vuole dare in sposa a un khal dothraki in cambio di un esercito.',
        en: 'An exiled Targaryen princess whose brother means to marry her to a Dothraki khal in exchange for an army.',
      },
      visual: { art: 'daenerys-targaryen', tint: 'ivory' },
    },
    // Show: named in Pentos in "Winter Is Coming" (episode 1). Books: opens
    // Daenerys I (AGOT chapter 3, site chapter 4), giving his sister a dress.
    {
      id: 'viserys-targaryen',
      kind: 'character',
      revealedAtEpisode: 1,
      revealedAtChapter: 4,
      name: { it: 'Viserys Targaryen', en: 'Viserys Targaryen' },
      summary: {
        it: 'Il figlio in esilio dell’ultimo re Targaryen, che rivendica il Trono di Spade e offre la sorella in sposa per avere un esercito dothraki.',
        en: 'The exiled son of the last Targaryen king, who claims the Iron Throne and offers his sister in marriage for a Dothraki army.',
      },
      visual: { art: 'viserys-targaryen', tint: 'lavender' },
    },
    // Show: comes to look at Daenerys outside Illyrio's manse, "Winter Is
    // Coming" (episode 1). Books: Illyrio points him out at the feast in his
    // manse, Daenerys I (AGOT chapter 3, site chapter 4).
    {
      id: 'drogo',
      kind: 'character',
      revealedAtEpisode: 1,
      revealedAtChapter: 4,
      name: { it: 'Drogo', en: 'Drogo' },
      summary: {
        it: 'Un khal dothraki a capo di un grande khalasar, al quale Daenerys viene promessa in sposa.',
        en: 'A Dothraki khal at the head of a great khalasar, to whom Daenerys is promised in marriage.',
      },
      visual: { art: 'drogo', tint: 'ocher' },
    },
    // Show: Illyrio introduces him at the wedding, "Winter Is Coming"
    // (episode 1). Books: Illyrio points him out at Drogo's feast, Daenerys I
    // (AGOT chapter 3, site chapter 4).
    {
      id: 'jorah-mormont',
      kind: 'character',
      revealedAtEpisode: 1,
      revealedAtChapter: 4,
      name: { it: 'Jorah Mormont', en: 'Jorah Mormont' },
      summary: {
        it: 'Un cavaliere in esilio dai Sette Regni che conosce bene i Dothraki.',
        en: 'A knight exiled from the Seven Kingdoms who knows the Dothraki well.',
      },
      visual: { art: 'jorah-mormont', tint: 'green' },
    },
    // Show: hosts the Targaryens in "Winter Is Coming" (episode 1). Books:
    // their host in Daenerys I (AGOT chapter 3, site chapter 4).
    {
      id: 'illyrio-mopatis',
      kind: 'character',
      revealedAtEpisode: 1,
      revealedAtChapter: 4,
      name: { it: 'Illyrio Mopatis', en: 'Illyrio Mopatis' },
      summary: {
        it: 'Un ricco magistro di Pentos che ospita i Targaryen in esilio e combina le nozze di Daenerys con Drogo.',
        en: 'A wealthy magister of Pentos who hosts the exiled Targaryens and arranges Daenerys’s marriage to Drogo.',
      },
      visual: { art: 'illyrio-mopatis', tint: 'yellow' },
    },
    // Show: one of Daenerys's handmaidens in the tent, "The Kingsroad"
    // (episode 2). Books: a wedding gift, named in Daenerys II (AGOT
    // chapter 11, site chapter 12).
    {
      id: 'irri',
      kind: 'character',
      revealedAtEpisode: 2,
      revealedAtChapter: 12,
      name: { it: 'Irri', en: 'Irri' },
      summary: {
        it: 'Un’ancella dothraki al servizio di Daenerys nel khalasar di Drogo.',
        en: 'A Dothraki handmaiden who serves Daenerys in Drogo’s khalasar.',
      },
      visual: { art: 'irri', tint: 'orange' },
    },
    // Show: tells the story of the second moon and teaches Daenerys, "The
    // Kingsroad" (episode 2). Books: a wedding gift, named in Daenerys II
    // (AGOT chapter 11, site chapter 12).
    {
      id: 'doreah',
      kind: 'character',
      revealedAtEpisode: 2,
      revealedAtChapter: 12,
      name: { it: 'Doreah', en: 'Doreah' },
      summary: {
        it: 'Un’ancella di Daenerys che le insegna come dare piacere al marito.',
        en: 'A handmaiden of Daenerys who teaches her how to please her husband.',
      },
      visual: { art: 'doreah', tint: 'pink' },
    },
    // Show: stops Viserys with his whip and talks with Jorah, "Lord Snow"
    // (episode 3). Books: listed among those appearing in Daenerys III (AGOT
    // chapter 23, site chapter 24), on the Dothraki sea.
    {
      id: 'rakharo',
      kind: 'character',
      revealedAtEpisode: 3,
      revealedAtChapter: 24,
      name: { it: 'Rakharo', en: 'Rakharo' },
      summary: {
        it: 'Un guerriero dothraki incaricato di proteggere Daenerys durante il viaggio del khalasar.',
        en: 'A Dothraki warrior charged with guarding Daenerys as the khalasar travels.',
      },
      visual: { art: 'rakharo', tint: 'teal' },
    },
    // Show: offers to treat Drogo's wound after the raid, "The Pointy End"
    // (episode 8). Books: rescued in the city of the Lamb Men, Daenerys VII
    // (AGOT chapter 61, site chapter 62).
    {
      id: 'mirri-maz-duur',
      kind: 'character',
      revealedAtEpisode: 8,
      revealedAtChapter: 62,
      name: { it: 'Mirri Maz Duur', en: 'Mirri Maz Duur' },
      summary: {
        it: 'Una sacerdotessa e guaritrice lhazareen, fatta prigioniera quando il khalasar di Drogo attacca il suo villaggio.',
        en: 'A Lhazareen godswife and healer, taken captive when Drogo’s khalasar attacks her town.',
      },
      visual: { art: 'mirri-maz-duur', tint: 'green' },
    },
    // Book only. Bran I (site chapter 2), he rides in Lord Eddard’s party that finds the direwolf pups. The show never casts him; episode 1, where the pups are found, orders him.
    {
      id: 'hullen',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 1,
      revealedAtChapter: 2,
      name: { it: 'Hullen', en: 'Hullen' },
      summary: {
        it: 'Il mastro dei cavalli di Grande Inverno, al servizio degli Stark.',
        en: 'The master of horse at Winterfell, in the Starks’ service.',
      },
      visual: { art: 'hullen', tint: 'sand' },
    },
    // Book only. Arya I (site chapter 8), at Septa Mordane’s needlework lesson with Sansa. In the show she is an extra no episode names on screen; episode 1 orders her.
    {
      id: 'jeyne-poole',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 1,
      revealedAtChapter: 8,
      name: { it: 'Jeyne Poole', en: 'Jeyne Poole' },
      summary: {
        it: 'La figlia dell’intendente di Grande Inverno e la migliore amica di Sansa Stark.',
        en: 'The daughter of Winterfell’s steward and Sansa Stark’s closest friend.',
      },
      visual: { art: 'jeyne-poole', tint: 'pink' },
    },
    // Show: “The Kingsroad” (episode 2), named as the smith who forged Arya’s sword for Jon; seen unnamed in episode 1. Books: Bran VI (site chapter 54), the first chapter he appears in, after mentions from Bran II on.
    {
      id: 'mikken',
      kind: 'character',
      revealedAtEpisode: 2,
      revealedAtChapter: 54,
      name: { it: 'Mikken', en: 'Mikken' },
      summary: {
        it: 'Il fabbro di Grande Inverno, che forgia le armi per la casa degli Stark.',
        en: 'The blacksmith of Winterfell, who forges arms for the Stark household.',
      },
      visual: { art: 'mikken', tint: 'ocher' },
    },
    // Book only. Catelyn III (site chapter 15), he reports to Catelyn as the new captain of the guard after the attack on Bran. The show has no such character; episode 2, which tells the same attack, orders him.
    {
      id: 'hallis-mollen',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 2,
      revealedAtChapter: 15,
      name: { it: 'Hallis Mollen', en: 'Hallis Mollen' },
      summary: {
        it: 'Il capitano della guardia di Grande Inverno dopo la partenza di lord Stark verso sud.',
        en: 'The captain of the guard at Winterfell after Lord Stark leaves for the south.',
      },
      visual: { art: 'hallis-mollen', tint: 'ice' },
    },
    // Show: “The Kingsroad” (episode 2), sparring with Arya by the river when Joffrey interferes. Books: Sansa I (site chapter 16), Arya rides off with him and the same quarrel follows.
    {
      id: 'mycah',
      kind: 'character',
      revealedAtEpisode: 2,
      revealedAtChapter: 16,
      name: { it: 'Mycah', en: 'Mycah' },
      summary: {
        it: 'Il figlio di un macellaio che viaggia verso sud al seguito del re e si allena con la spada insieme ad Arya Stark.',
        en: 'A butcher’s boy who travels south with the king’s party and practises swordplay with Arya Stark.',
      },
      visual: { art: 'mycah', tint: 'sand' },
    },
    // Show: “A Golden Crown” (episode 6), one of the deserters who waylay Bran in the wolfswood. Books: Bran V (site chapter 38), the same ambush. He dies in the scene that opens him, so the log tells it.
    {
      id: 'stiv',
      kind: 'character',
      revealedAtEpisode: 6,
      revealedAtChapter: 38,
      name: { it: 'Stiv', en: 'Stiv' },
      summary: {
        it: 'Un disertore dei Guardiani della notte che con Osha tende un agguato a Bran Stark nella Foresta del Lupo.',
        en: 'A deserter of the Night’s Watch who waylays Bran Stark in the wolfswood with Osha.',
      },
      visual: { art: 'stiv', tint: 'acid' },
    },
    // Show: “A Golden Crown” (episode 6), one of the deserters who waylay Bran in the wolfswood. Books: Bran V (site chapter 38), the gaunt man of the same ambush. He dies in the scene that opens him: Robb kills him in the show, Grey Wind in the book, so the log says neither.
    {
      id: 'wallen',
      kind: 'character',
      revealedAtEpisode: 6,
      revealedAtChapter: 38,
      name: { it: 'Wellen', en: 'Wallen' },
      summary: {
        it: 'Un disertore dei Guardiani della notte che con Stiv e Osha tende un agguato a Bran Stark nella Foresta del Lupo.',
        en: 'A deserter of the Night’s Watch who waylays Bran Stark in the wolfswood with Stiv and Osha.',
      },
      visual: { art: 'wallen', tint: 'teal' },
    },
    // Show: “The Pointy End” (episode 8), at Robb’s war council, demanding the vanguard. Books: Bran VI (site chapter 54), the same quarrel, where Grey Wind bites off two of his fingers.
    {
      id: 'greatjon-umber',
      kind: 'character',
      revealedAtEpisode: 8,
      revealedAtChapter: 54,
      name: { it: 'Greatjon Umber', en: 'Greatjon Umber' },
      summary: {
        it: 'Un enorme lord del Nord, a capo di Casa Umber, che risponde alla chiamata alle armi di Robb Stark.',
        en: 'A huge northern lord, the head of House Umber, who answers Robb Stark’s call to arms.',
      },
      visual: { art: 'greatjon-umber', tint: 'orange' },
    },
    // Show: “Oathbreaker” (episode 53), his first appearance, when he comes to Winterfell to treat with Ramsay. Books: Catelyn X (site chapter 64), in Robb’s guard at the Whispering Wood. The two media share little at either gate, so the text keeps to who he is.
    {
      id: 'smalljon-umber',
      kind: 'character',
      revealedAtEpisode: 53,
      revealedAtChapter: 64,
      name: { it: 'Smalljon Umber', en: 'Smalljon Umber' },
      summary: {
        it: 'Il figlio di Greatjon Umber, della casata che tiene l’Ultimo Focolare.',
        en: 'Greatjon Umber’s son, of the house that holds Last Hearth.',
      },
      visual: { art: 'smalljon-umber', tint: 'ice' },
    },
    // Show: “A Man Without Honor” (episode 17), the first episode that names him; an unnamed figure stands for him in episode 10. Books: Bran VI (site chapter 54), he arrives at Winterfell with his sons, the last of Robb’s bannermen.
    {
      id: 'rickard-karstark',
      kind: 'character',
      revealedAtEpisode: 17,
      revealedAtChapter: 54,
      name: { it: 'Rickard Karstark', en: 'Rickard Karstark' },
      summary: {
        it: 'Il capo di Casa Karstark, uno dei signori del Nord che combattono nell’esercito di Robb Stark.',
        en: 'The head of House Karstark, one of the northern lords who fight in Robb Stark’s host.',
      },
      visual: { art: 'rickard-karstark', tint: 'cyan' },
    },
    // Show: “Garden of Bones” (episode 14), his first appearance, reporting to Robb after the battle at Oxcross; Robb reminds him that the Boltons’ flaying is outlawed in the North, the naming signal (#1457). Books: Bran VI (site chapter 54), among Robb’s bannermen at Winterfell.
    {
      id: 'roose-bolton',
      kind: 'character',
      revealedAtEpisode: 14,
      revealedAtChapter: 54,
      name: { it: 'Roose Bolton', en: 'Roose Bolton' },
      summary: {
        it: 'Un signore del Nord silenzioso, a capo di Casa Bolton, che combatte nell’esercito di Robb Stark.',
        en: 'A quiet northern lord, head of House Bolton, who fights in Robb Stark’s host.',
      },
      visual: { art: 'roose-bolton', tint: 'lavender' },
    },
    // Show: “The Pointy End” (episode 8), among the lords at Robb’s war council. Books: Catelyn VIII (site chapter 56), at Robb’s war council at Moat Cailin, the first chapter he appears in.
    {
      id: 'galbart-glover',
      kind: 'character',
      revealedAtEpisode: 8,
      revealedAtChapter: 56,
      name: { it: 'Galbart Glover', en: 'Galbart Glover' },
      summary: {
        it: 'Un signore del Nord, a capo di Casa Glover, nell’esercito di Robb Stark.',
        en: 'A northern lord, head of House Glover, in Robb Stark’s host.',
      },
      visual: { art: 'galbart-glover', tint: 'green' },
    },
    // Show: “The Broken Man” (episode 57), his first appearance, when Jon, Sansa and Davos ask him for men. Books: Bran VI (site chapter 54), at Winterfell, asking Robb for a command. The two media share little at either gate, so the text keeps to who he is.
    {
      id: 'robett-glover',
      kind: 'character',
      revealedAtEpisode: 57,
      revealedAtChapter: 54,
      name: { it: 'Robett Glover', en: 'Robett Glover' },
      summary: {
        it: 'Un membro di Casa Glover, una casata del Nord.',
        en: 'A member of House Glover, a northern house.',
      },
      visual: { art: 'robett-glover', tint: 'blue' },
    },
    // Show: “The Pointy End” (episode 8), among the lords at Robb’s war council. Books: Bran VI (site chapter 54), she leads her people to Winterfell.
    {
      id: 'maege-mormont',
      kind: 'character',
      revealedAtEpisode: 8,
      revealedAtChapter: 54,
      name: { it: 'Maege Mormont', en: 'Maege Mormont' },
      summary: {
        it: 'La lady dell’Isola dell’Orso, a capo di Casa Mormont, che porta i suoi combattenti nell’esercito di Robb Stark.',
        en: 'The lady of Bear Island, the head of House Mormont, who brings her fighters to Robb Stark’s host.',
      },
      visual: { art: 'maege-mormont', tint: 'azure' },
    },
    // Book only. Catelyn X (site chapter 64), in Robb’s guard at the Whispering Wood. The show has no such character; episode 9, where Robb takes Jaime, orders her.
    {
      id: 'dacey-mormont',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 9,
      revealedAtChapter: 64,
      name: { it: 'Dacey Mormont', en: 'Dacey Mormont' },
      summary: {
        it: 'La figlia maggiore di lady Maege Mormont, che combatte nella guardia di Robb Stark.',
        en: 'Lady Maege Mormont’s eldest daughter, who fights in Robb Stark’s guard.',
      },
      visual: { art: 'dacey-mormont', tint: 'magenta' },
    },
    // Book only (#1628). Books: Catelyn VIII (site chapter 56), he rides with
    // Catelyn to Moat Cailin. The show has him only at the wedding feast in
    // "The Rains of Castamere" (episode 29), named in narration and the
    // credits alone; "The Winds of Winter" (episode 60) has Lyanna speak of
    // Wyman's son without his name. Episode 29 orders him.
    {
      id: 'wendel-manderly',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 29,
      revealedAtChapter: 56,
      name: { it: 'Wendel Manderly', en: 'Wendel Manderly' },
      summary: {
        it: 'Un cavaliere di Casa Manderly, figlio del lord di Porto Bianco.',
        en: 'A knight of House Manderly, a son of the lord of White Harbor.',
      },
      visual: { art: 'wendel-manderly', tint: 'teal' },
    },
    // Show: “Cripples, Bastards, and Broken Things” (episode 4), fawning on Catelyn at the inn at the crossroads. Books: Catelyn V (site chapter 29), the same scene at the inn.
    {
      id: 'marillion',
      kind: 'character',
      revealedAtEpisode: 4,
      revealedAtChapter: 29,
      name: { it: 'Marillion', en: 'Marillion' },
      summary: {
        it: 'Un giovane cantastorie che si trova alla Locanda all’Incrocio quando Catelyn Stark fa prigioniero Tyrion Lannister.',
        en: 'A young singer who is at the Inn at the Crossroads when Catelyn Stark takes Tyrion Lannister prisoner.',
      },
      visual: { art: 'marillion', tint: 'lavender' },
    },
    // Show: “Cripples, Bastards, and Broken Things” (episode 4), he draws his sword on Tyrion for Catelyn at the inn. Books: Catelyn V (site chapter 29), the first knight to stand with her.
    {
      id: 'willis-wode',
      kind: 'character',
      revealedAtEpisode: 4,
      revealedAtChapter: 29,
      name: { it: 'Willis Wode', en: 'Willis Wode' },
      summary: {
        it: 'Un cavaliere al servizio di Casa Whent di Harrenhal che si schiera con Catelyn Stark alla Locanda all’Incrocio.',
        en: 'A knight sworn to House Whent of Harrenhal who backs Catelyn Stark at the Inn at the Crossroads.',
      },
      visual: { art: 'willis-wode', tint: 'sand' },
    },
    // Book only (#1741). Books: Catelyn VI (site chapter 35), he leads the
    // sortie that saves Catelyn's party and tells her the clans have grown
    // bolder since Lord Jon died. The show has him at the Bloody Gate in
    // "First of His Name" (episode 35) and "The Mountain and the Viper"
    // (episode 38), named in the synopses and the credits alone: his one
    // quoted line, "Who would pass the Bloody Gate?", says no name (owner
    // check). Episode 35 orders him. Brynden is the Knight of the Gate in
    // Catelyn VI; the books first tell Donnel in that post in A Feast for
    // Crows (Alayne II, chapter 267), past the stage, so his texts say he
    // serves at the gate.
    {
      id: 'donnel-waynwood',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 35,
      revealedAtChapter: 35,
      name: { it: 'Donnel Waynwood', en: 'Donnel Waynwood' },
      summary: {
        it: 'Un cavaliere di Casa Waynwood che presta servizio alla Porta Insanguinata, l’accesso alla Valle.',
        en: 'A knight of House Waynwood who serves at the Bloody Gate, the way into the Vale.',
      },
      visual: { art: 'donnel-waynwood', tint: 'ocher' },
    },
    // Book only. Catelyn VI (site chapter 35), he receives Catelyn at the Gates of the Moon. The show has no such character; episode 5, where Catelyn reaches the Eyrie, orders him.
    {
      id: 'nestor-royce',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 5,
      revealedAtChapter: 35,
      name: { it: 'Nestor Royce', en: 'Nestor Royce' },
      summary: {
        it: 'L’alto attendente della Valle, che custodisce le Porte della Luna ai piedi del monte del Nido dell’Aquila.',
        en: 'The High Steward of the Vale, who keeps the Gates of the Moon at the foot of the Eyrie’s mountain.',
      },
      visual: { art: 'nestor-royce', tint: 'azure' },
    },
    // Book only. Catelyn VI (site chapter 35), she guides Catelyn up the mountain to the Eyrie by night. The show has no such character; episode 5, where Catelyn reaches the Eyrie, orders her.
    {
      id: 'mya-stone',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 5,
      revealedAtChapter: 35,
      name: { it: 'Mya Stone', en: 'Mya Stone' },
      // An ordinary word (the Stone Crows, stone men).
      shortNames: { drop: ['Stone'] },
      summary: {
        it: 'Una giovane che guida i viaggiatori lungo il sentiero di montagna fino al Nido dell’Aquila.',
        en: 'A young woman who guides travellers up the mountain path to the Eyrie.',
      },
      visual: { art: 'mya-stone', tint: 'cyan' },
    },
    // Show: “A Golden Crown” (episode 6), named as Lysa’s champion; seen unnamed in episode 5. Books: Catelyn VI (site chapter 35), leaving Lysa’s chamber with her maester.
    {
      id: 'vardis-egen',
      kind: 'character',
      revealedAtEpisode: 6,
      revealedAtChapter: 35,
      name: { it: 'Vardis Egen', en: 'Vardis Egen' },
      summary: {
        it: 'Il capitano della guardia di Casa Arryn al Nido dell’Aquila.',
        en: 'The captain of House Arryn’s guard at the Eyrie.',
      },
      visual: { art: 'vardis-egen', tint: 'blue' },
    },
    // Show: “A Golden Crown” (episode 6), named as the gaoler Tyrion bargains with; seen unnamed in episode 5. Books: Tyrion V (site chapter 39), the gaoler of the sky cells.
    {
      id: 'mord',
      kind: 'character',
      revealedAtEpisode: 6,
      revealedAtChapter: 39,
      name: { it: 'Mord', en: 'Mord' },
      summary: {
        it: 'Il rozzo carceriere delle celle del cielo del Nido dell’Aquila.',
        en: 'The brutish gaoler of the Eyrie’s sky cells.',
      },
      visual: { art: 'mord', tint: 'yellow' },
    },
    // Book only. Tyrion V (site chapter 39), at the hearing where Tyrion demands a trial by combat. The show has no such character; episode 6, which tells the same hearing, orders him.
    {
      id: 'lyn-corbray',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 6,
      revealedAtChapter: 39,
      name: { it: 'Lyn Corbray', en: 'Lyn Corbray' },
      summary: {
        it: 'Un cavaliere della Valle alla corte di lady Lysa, pronto a battersi per lei.',
        en: 'A knight of the Vale at Lady Lysa’s court, eager to fight for her.',
      },
      visual: { art: 'lyn-corbray', tint: 'violet' },
    },
    // Show: “The Mountain and the Viper” (episode 38), her only appearance, at the inquiry at the Eyrie. Books: Tyrion V (site chapter 39), in the hall with her sons when Tyrion demands a trial.
    // Naming (#1741): at 38 the synopsis has Sansa say she does not know what “Royce, Corbray, and Waynwood” would want of her; no quote read says “Anya” (owner check). Tyrion V names her in narration (a stage-1 gate; owner check).
    {
      id: 'anya-waynwood',
      kind: 'character',
      revealedAtEpisode: 38,
      revealedAtChapter: 39,
      name: { it: 'Anya Waynwood', en: 'Anya Waynwood' },
      summary: {
        it: 'La lady di Ironoaks e capo di Casa Waynwood, una delle grandi casate della Valle.',
        en: 'The lady of Ironoaks and the head of House Waynwood, one of the great houses of the Vale.',
      },
      visual: { art: 'anya-waynwood', tint: 'ice' },
    },
    // Show: “The Pointy End” (episode 8), leading the hill tribesmen who surround Tyrion and Bronn. Books: Tyrion VI (site chapter 43), Shagga son of Dolf, whose clansmen do the same.
    {
      id: 'shagga',
      kind: 'character',
      revealedAtEpisode: 8,
      revealedAtChapter: 43,
      name: { it: 'Shagga', en: 'Shagga' },
      summary: {
        it: 'Un enorme guerriero dei Corvi di Pietra, uno dei clan delle montagne della Valle.',
        en: 'A huge warrior of the Stone Crows, one of the clans of the mountains of the Vale.',
      },
      visual: { art: 'shagga', tint: 'pink' },
    },
    // Show: “The Pointy End” (episode 8), he agrees to Tyrion’s alliance and goes with him to Tywin’s camp. Books: Tyrion VII (site chapter 57), Timett son of Timett of the Burned Men, at Lord Tywin’s inn.
    {
      id: 'timett',
      kind: 'character',
      revealedAtEpisode: 8,
      revealedAtChapter: 57,
      name: { it: 'Timmet', en: 'Timett' },
      summary: {
        it: 'Il capo orbo degli Uomini Bruciati, uno dei clan delle montagne della Valle.',
        en: 'The one-eyed leader of the Burned Men, one of the clans of the mountains of the Vale.',
      },
      visual: { art: 'timett', tint: 'orange' },
    },
    // Show: “The Pointy End” (episode 8), she goes with Tyrion, Shagga and Timett to Tywin’s camp. Books: Tyrion VII (site chapter 57), Chella daughter of Cheyk of the Black Ears.
    {
      id: 'chella',
      kind: 'character',
      revealedAtEpisode: 8,
      revealedAtChapter: 57,
      name: { it: 'Chella', en: 'Chella' },
      summary: {
        it: 'La guerriera a capo delle Orecchie Nere, uno dei clan delle montagne della Valle.',
        en: 'The leader of the Black Ears, one of the clans of the mountains of the Vale.',
      },
      visual: { art: 'chella', tint: 'acid' },
    },
    // Show: "The Pointy End", he leads the Lannister guards who break up Arya's
    // lesson with Syrio. Books: Sansa II (site chapter 30), he rides in the
    // Hand's tourney.
    {
      id: 'meryn-trant',
      kind: 'character',
      revealedAtEpisode: 8,
      revealedAtChapter: 30,
      name: { it: 'Meryn Trant', en: 'Meryn Trant' },
      summary: {
        it: 'Un cavaliere della Guardia reale, al servizio del re ad Approdo del Re.',
        en: 'A knight of the Kingsguard, in the king’s service in King’s Landing.',
      },
      visual: { art: 'meryn-trant', tint: 'ice' },
    },
    // Show: "Blackwater" (episode 19), Joffrey leaves the wall and orders him
    // and Ser Mandon, by name, to fight beside Tyrion. Books: Eddard VIII
    // (site chapter 34), at the small council in his white cloak.
    {
      id: 'boros-blount',
      kind: 'character',
      revealedAtEpisode: 19,
      revealedAtChapter: 34,
      name: { it: 'Boros Blount', en: 'Boros Blount' },
      summary: {
        it: 'Un cavaliere della Guardia reale, uno dei sette giurati a difendere il re.',
        en: 'A knight of the Kingsguard, one of the seven sworn to guard the king.',
      },
      visual: { art: 'boros-blount', tint: 'sand' },
    },
    // Show: "Blackwater" (episode 19), he reports to Cersei, and Joffrey orders
    // him and Ser Boros, by name, to fight beside Tyrion. Books: Sansa IV
    // (site chapter 52), he guards the council chamber doors and walks Sansa
    // back.
    {
      id: 'mandon-moore',
      kind: 'character',
      revealedAtEpisode: 19,
      revealedAtChapter: 52,
      name: { it: 'Mandon Moore', en: 'Mandon Moore' },
      summary: {
        it: 'Un cavaliere della Guardia reale di guardia alla famiglia reale ad Approdo del Re.',
        en: 'A knight of the Kingsguard who guards the royal family in King’s Landing.',
      },
      visual: { art: 'mandon-moore', tint: 'lavender' },
    },
    // Book only. The show never names him; the episode orders him at "The Pointy
    // End", where Barristan is dismissed. Books: Sansa V (site chapter 58), in the
    // throne room when Barristan is dismissed.
    {
      id: 'arys-oakheart',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 8,
      revealedAtChapter: 58,
      name: { it: 'Arys Oakheart', en: 'Arys Oakheart' },
      summary: {
        it: 'Un cavaliere della Guardia reale alla corte di Approdo del Re.',
        en: 'A knight of the Kingsguard at the court in King’s Landing.',
      },
      visual: { art: 'arys-oakheart', tint: 'azure' },
    },
    // Show: "Lord Snow", he pours Robert's wine and the king mocks his name.
    // Books: Eddard VII (site chapter 31), one of the squires Robert rages at in
    // his pavilion.
    {
      id: 'lancel-lannister',
      kind: 'character',
      revealedAtEpisode: 3,
      revealedAtChapter: 31,
      name: { it: 'Lancel Lannister', en: 'Lancel Lannister' },
      summary: {
        it: 'Un giovane della casata Lannister, scudiero di re Robert.',
        en: 'A young Lannister who serves King Robert as a squire.',
      },
      visual: { art: 'lancel-lannister', tint: 'red' },
    },
    // Show: "The North Remembers" (episode 11), his bout is called at Joffrey's
    // nameday tourney, he turns up drunk and Sansa saves him. Books: Sansa V
    // of A Game of Thrones (site chapter 58), drunk at Joffrey's court, Balon
    // Swann warns him away from Sansa; she saves him only at the name-day
    // tourney, in Sansa I of A Clash of Kings (site chapter 76). The summary
    // and log hold at chapter 58, and the fool's role follows at 76 (#1424).
    {
      id: 'dontos-hollard',
      kind: 'character',
      revealedAtEpisode: 11,
      revealedAtChapter: 58,
      name: { it: 'Dontos Hollard', en: 'Dontos Hollard' },
      summary: {
        it: 'Un cavaliere ubriacone alla corte di re Joffrey.',
        en: 'A drunken knight at King Joffrey’s court.',
      },
      visual: { art: 'dontos-hollard', tint: 'green' },
    },
    // Show: "Cripples, Bastards, and Broken Things", he refuses to talk to Jory and
    // is killed by Gregor in the joust. Books: Sansa II (site chapter 30), killed
    // by Gregor Clegane in the Hand's tourney.
    {
      id: 'hugh-of-the-vale',
      kind: 'character',
      revealedAtEpisode: 4,
      revealedAtChapter: 30,
      name: { it: 'Hugh della Valle', en: 'Hugh of the Vale' },
      // The Vale is the region.
      shortNames: { drop: ['Vale', 'Valle'] },
      summary: {
        it: 'Un giovane cavaliere, un tempo scudiero di Jon Arryn, il defunto Primo Cavaliere del Re.',
        en: 'A young knight, once squire to Jon Arryn, the late Hand of the King.',
      },
      visual: { art: 'hugh-of-the-vale', tint: 'pink' },
    },
    // Show: "Cripples, Bastards, and Broken Things", Eddard visits his smithy and
    // meets Gendry. Books: Eddard VI (site chapter 28), Eddard visits his shop on
    // the Street of Steel.
    {
      id: 'tobho-mott',
      kind: 'character',
      revealedAtEpisode: 4,
      revealedAtChapter: 28,
      name: { it: 'Tobho Mott', en: 'Tobho Mott' },
      summary: {
        it: 'Un mastro armaiolo di Approdo del Re, che ha Gendry come apprendista.',
        en: 'A master armorer in King’s Landing, who has Gendry as his apprentice.',
      },
      visual: { art: 'tobho-mott', tint: 'orange' },
    },
    // Show only. Show: "The Wolf and the Lion", she shows Eddard her baby by Robert
    // in Littlefinger's brothel. The books never name the mother; the chapter
    // orders her at Eddard IX (site chapter 36), where Eddard meets her.
    {
      id: 'mhaegen',
      kind: 'character',
      source: 'episode',
      revealedAtEpisode: 5,
      revealedAtChapter: 36,
      name: { it: 'Mhaegen', en: 'Mhaegen' },
      summary: {
        it: 'Una donna di un bordello di Ditocorto, madre di una figlia di re Robert.',
        en: 'A woman in one of Littlefinger’s brothels, the mother of a daughter by King Robert.',
      },
      visual: { art: 'mhaegen', tint: 'magenta' },
    },
    // Show: "The Pointy End", killed while packing in the purge of Eddard's
    // household. Books: Eddard III (site chapter 17), he brings Eddard word that
    // Arya has been found.
    {
      id: 'vayon-poole',
      kind: 'character',
      revealedAtEpisode: 8,
      revealedAtChapter: 17,
      name: { it: 'Vayon Poole', en: 'Vayon Poole' },
      summary: {
        it: 'L’intendente di Grande Inverno, che segue Eddard Stark a sud.',
        en: 'The steward of Winterfell, who goes south with Eddard Stark.',
      },
      visual: { art: 'vayon-poole', tint: 'teal' },
    },
    // Show: "You Win or You Die", Eddard hands him the letter for Stannis.
    // Books: Arya II (site chapter 23), one of Eddard's guards, called Fat Tom.
    {
      id: 'tomard',
      kind: 'character',
      revealedAtEpisode: 7,
      revealedAtChapter: 23,
      name: { it: 'Tomard', en: 'Tomard' },
      summary: {
        it: 'Una delle guardie di Eddard Stark, che lo segue a sud.',
        en: 'One of Eddard Stark’s household guards, who goes south with him.',
      },
      visual: { art: 'tomard', tint: 'cyan' },
    },
    // Book only. Never in the show; the episode orders him at "Winter Is Coming".
    // Books: Bran I (site chapter 2), he rides with Eddard's party and says the
    // direwolf pups cannot be kept.
    {
      id: 'harwin',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 1,
      revealedAtChapter: 2,
      name: { it: 'Harwin', en: 'Harwin' },
      summary: {
        it: 'Una delle guardie di Eddard Stark, figlio di Hullen, il mastro dei cavalli.',
        en: 'One of Eddard Stark’s guards, the son of Hullen, the master of horse.',
      },
      visual: { art: 'harwin', tint: 'green' },
    },
    // Book only. Never in the show; the episode orders him at "Winter Is Coming".
    // Books: Eddard II (site chapter 13), he wakes Eddard for the king's ride on
    // the kingsroad.
    {
      id: 'alyn',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 1,
      revealedAtChapter: 13,
      name: { it: 'Alyn', en: 'Alyn' },
      summary: {
        it: 'Una delle guardie di Eddard Stark, che lo segue nel viaggio verso sud.',
        en: 'One of Eddard Stark’s guards, who rides south with him.',
      },
      visual: { art: 'alyn', tint: 'acid' },
    },
    // Show: "A Golden Crown", Eddard sends Lord Beric with a hundred men to bring
    // Gregor Clegane to justice. Books: Eddard VI (site chapter 28), in the city
    // for the Hand's tourney.
    {
      id: 'beric-dondarrion',
      kind: 'character',
      revealedAtEpisode: 6,
      revealedAtChapter: 28,
      name: { it: 'Beric Dondarrion', en: 'Beric Dondarrion' },
      summary: {
        it: 'Il giovane lord di Blackhaven, nelle Terre della Tempesta.',
        en: 'The young lord of Blackhaven, in the stormlands.',
      },
      visual: { art: 'beric-dondarrion', tint: 'orange' },
    },
    // Show: "Dark Wings, Dark Words" (episode 22), with the outlaws who meet Arya,
    // Gendry and Hot Pie; the captive Hound greets him: "Thoros. The fuck you
    // doing here?" Books: Sansa II (site chapter 30), the red priest with
    // the flaming sword at the Hand's tourney.
    {
      id: 'thoros-of-myr',
      kind: 'character',
      revealedAtEpisode: 22,
      revealedAtChapter: 30,
      name: { it: 'Thoros di Myr', en: 'Thoros of Myr' },
      summary: {
        it: 'Un prete rosso venuto dalla città libera di Myr.',
        en: 'A red priest from the free city of Myr.',
      },
      visual: { art: 'thoros-of-myr', tint: 'red' },
    },
    // Book only. The show never names him; the episode orders him at "Cripples,
    // Bastards, and Broken Things", the Hand's tourney. Books: Sansa II (site
    // chapter 30), he jousts in the tourney.
    {
      id: 'balon-swann',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 4,
      revealedAtChapter: 30,
      name: { it: 'Balon Swann', en: 'Balon Swann' },
      summary: {
        it: 'Un cavaliere delle Terre della Tempesta che giostra nel torneo del Primo Cavaliere.',
        en: 'A knight from the stormlands who rides in the Hand’s tourney.',
      },
      visual: { art: 'balon-swann', tint: 'blue' },
    },
    // Book only. Never in the show; the episode orders him at "Cripples, Bastards,
    // and Broken Things", the Hand's tourney. Books: Sansa II (site chapter 30),
    // he jousts in the tourney.
    {
      id: 'robar-royce',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 4,
      revealedAtChapter: 30,
      name: { it: 'Robar Royce', en: 'Robar Royce' },
      summary: {
        it: 'Un cavaliere della Valle, figlio del lord di Runestone.',
        en: 'A knight of the Vale, a son of the lord of Runestone.',
      },
      visual: { art: 'robar-royce', tint: 'ocher' },
    },
    // Show: "The Mountain and the Viper" (episode 38), on the Vale lords' tribunal
    // that questions Littlefinger. Books: Sansa II (site chapter 30), Bronze Yohn
    // at the Hand's tourney. Naming (#1741): at 38 the synopsis has Sansa
    // explain herself to "Lord Royce", who grew up with her father at the
    // Eyrie; no quote read says "Yohn" (owner check).
    {
      id: 'yohn-royce',
      kind: 'character',
      revealedAtEpisode: 38,
      revealedAtChapter: 30,
      name: { it: 'Yohn Royce', en: 'Yohn Royce' },
      summary: {
        it: 'Il lord di Runestone, uno dei lord più potenti della Valle.',
        en: 'The lord of Runestone, one of the most powerful lords of the Vale.',
      },
      visual: { art: 'yohn-royce', tint: 'sand' },
    },
    // Book only. Never on screen in the show; the episode orders him at "Cripples,
    // Bastards, and Broken Things", the crossroads inn. Books: Catelyn V (site
    // chapter 29), he rides past the inn with his men.
    {
      id: 'jason-mallister',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 4,
      revealedAtChapter: 29,
      name: { it: 'Jason Mallister', en: 'Jason Mallister' },
      summary: {
        it: 'Un lord delle Terre dei Fiumi, vassallo di Casa Tully.',
        en: 'A riverlands lord sworn to House Tully.',
      },
      visual: { art: 'jason-mallister', tint: 'lavender' },
    },
    // Show: "Cripples, Bastards, and Broken Things", she tells Tyrion the inn has no
    // rooms. Books: Catelyn V (site chapter 29), she gives Catelyn rooms at the
    // crossroads.
    {
      id: 'masha-heddle',
      kind: 'character',
      revealedAtEpisode: 4,
      revealedAtChapter: 29,
      name: { it: 'Masha Heddle', en: 'Masha Heddle' },
      summary: {
        it: 'La locandiera della locanda all’incrocio.',
        en: 'The innkeeper of the inn at the crossroads.',
      },
      visual: { art: 'masha-heddle', tint: 'pink' },
    },
    // Show: "The Pointy End", with Tywin when Tyrion and the clansmen arrive.
    // Books: Tyrion VII (site chapter 57), with Tywin at the inn at the crossroads.
    {
      id: 'kevan-lannister',
      kind: 'character',
      revealedAtEpisode: 8,
      revealedAtChapter: 57,
      name: { it: 'Kevan Lannister', en: 'Kevan Lannister' },
      summary: {
        it: 'Il fratello minore di lord Tywin Lannister, al suo fianco in guerra.',
        en: 'Lord Tywin Lannister’s younger brother, at his side in the war.',
      },
      visual: { art: 'kevan-lannister', tint: 'yellow' },
    },
    // Show: "Fire and Blood", at Tywin's council after the Whispering Wood, he
    // argues against a truce. Books: Tyrion VIII (site chapter 63), he commands
    // Tywin's outriders.
    {
      id: 'addam-marbrand',
      kind: 'character',
      revealedAtEpisode: 10,
      revealedAtChapter: 63,
      name: { it: 'Addam Marbrand', en: 'Addam Marbrand' },
      summary: {
        it: 'Un cavaliere delle Terre dell’Ovest nell’esercito di lord Tywin Lannister.',
        en: 'A westerlands knight in Lord Tywin Lannister’s army.',
      },
      visual: { art: 'addam-marbrand', tint: 'ocher' },
    },
    // Show: "Blackwater" (episode 19), Varys asks Tyrion whether he trusts
    // Podrick, the first time the Game of Thrones Wiki has his name said; he
    // is on screen unnamed from "The Night Lands" (episode 12), where he
    // spills wine on Janos Slynt (#1457). Books: Tyrion VIII (site chapter
    // 63), the squire Kevan gives Tyrion before the battle.
    {
      id: 'podrick-payne',
      kind: 'character',
      revealedAtEpisode: 19,
      revealedAtChapter: 63,
      name: { it: 'Podrick Payne', en: 'Podrick Payne' },
      summary: {
        it: 'Un giovane scudiero timido al servizio di Tyrion Lannister.',
        en: 'A shy young squire in Tyrion Lannister’s service.',
      },
      visual: { art: 'podrick-payne', tint: 'cyan' },
    },
    // Show: "Baelor", at the Twins he chides his father, who reminds him he is not
    // lord yet. Books: Catelyn IX (site chapter 60), Walder's heir at the Twins.
    {
      id: 'stevron-frey',
      kind: 'character',
      revealedAtEpisode: 9,
      revealedAtChapter: 60,
      name: { it: 'Stevron Frey', en: 'Stevron Frey' },
      summary: {
        it: 'Il figlio maggiore di lord Walder Frey ed erede delle Torri Gemelle.',
        en: 'Lord Walder Frey’s eldest son and the heir to the Twins.',
      },
      visual: { art: 'stevron-frey', tint: 'teal' },
    },
    // Show: "Walk of Punishment" (episode 23), he fails to light his father's
    // funeral boat at Riverrun and sits in Robb's council, named in the
    // synopsis; no quoted line there says his name (owner check, #1628).
    // Books: Catelyn XI (site chapter 72), at Riverrun in Robb's council.
    {
      id: 'edmure-tully',
      kind: 'character',
      revealedAtEpisode: 23,
      revealedAtChapter: 72,
      name: { it: 'Edmure Tully', en: 'Edmure Tully' },
      summary: {
        it: 'Il fratello minore di Catelyn Stark, figlio di lord Hoster Tully.',
        en: 'Catelyn Stark’s younger brother, the son of Lord Hoster Tully.',
      },
      visual: { art: 'edmure-tully', tint: 'azure' },
    },
    // Show: "Walk of Punishment" (episode 23), his body at his funeral; Walder
    // Frey has already called him "the fine Lord Tully" in "Baelor" (episode
    // 9), and the Blackfish tells Catelyn "Your father was a stubborn old ox"
    // (#1628). Books: Catelyn XI (site chapter 72), Catelyn visits him on his
    // sickbed at Riverrun.
    {
      id: 'hoster-tully',
      kind: 'character',
      revealedAtEpisode: 23,
      revealedAtChapter: 72,
      name: { it: 'Hoster Tully', en: 'Hoster Tully' },
      summary: {
        it: 'Il lord di Delta delle Acque e padre di Catelyn Stark.',
        en: 'The lord of Riverrun and Catelyn Stark’s father.',
      },
      visual: { art: 'hoster-tully', tint: 'blue' },
    },
    // Show: "Walk of Punishment" (episode 23), at Hoster's funeral he takes the
    // bow after Edmure misses, and tells Catelyn her father "asked me to stop
    // calling myself Blackfish". Books: Catelyn VI (site chapter 35), he meets
    // Catelyn at the Bloody Gate.
    // Tint: blue (#1981); ice sat too near the ink to show on his
    // drawing's clasp.
    {
      id: 'brynden-tully',
      kind: 'character',
      revealedAtEpisode: 23,
      revealedAtChapter: 35,
      name: { it: 'Brynden Tully', en: 'Brynden Tully' },
      // His byname.
      shortNames: { add: ['Blackfish', 'Pesce Nero'] },
      summary: {
        it: 'Lo zio di Catelyn Stark, chiamato il Pesce Nero.',
        en: 'Catelyn Stark’s uncle, known as the Blackfish.',
      },
      visual: { art: 'brynden-tully', tint: 'blue' },
    },
    // Show: "Fire and Blood" (episode 10), one of Yoren's recruits who bully
    // Arry; another recruit tells her, "You'd better give Hot Pie the sword".
    // Books: A Clash of Kings, Arya I (site chapter 75), he tries to take
    // Needle and Arya beats him.
    {
      id: 'hot-pie',
      kind: 'character',
      revealedAtEpisode: 10,
      revealedAtChapter: 75,
      name: { it: 'Frittella', en: 'Hot Pie' },
      summary: {
        it: 'Un garzone di fornaio di Approdo del Re, in viaggio verso nord con le reclute di Yoren.',
        en: 'A baker’s boy from King’s Landing, going north with Yoren’s recruits.',
      },
      visual: { art: 'hot-pie', tint: 'sand' },
    },
    // Show: "Two Swords" (episode 31), Arya tells the Hound that Polliver
    // killed Lommy, and he asks, "What the fuck's a Lommy?", the first line
    // the Game of Thrones Wiki quotes with his name. He is on screen unnamed
    // from "Fire and Blood" (episode 10), bullying Arry with Hot Pie, until
    // he dies in "What Is Dead May Never Die" (episode 13), where Arya passes
    // his body off as Gendry's (#1457). Books: A Clash of Kings, Arya I (site
    // chapter 75), he calls Arya Lumpyhead and eggs Hot Pie on.
    {
      id: 'lommy',
      kind: 'character',
      revealedAtEpisode: 31,
      revealedAtChapter: 75,
      name: { it: 'Lommy Maniverdi', en: 'Lommy Greenhands' },
      summary: {
        it: 'Un apprendista tintore dalle mani macchiate di verde, in viaggio verso nord con Yoren.',
        en: 'A dyer’s apprentice with green-stained hands, going north with Yoren.',
      },
      visual: { art: 'lommy', tint: 'green' },
    },
    // Show: "The Night Lands" (episode 12), he asks Arry for water and introduces
    // himself. Books: A Clash of Kings, Arya II (site chapter 79), he introduces
    // himself at the inn.
    {
      id: 'jaqen-hghar',
      kind: 'character',
      revealedAtEpisode: 12,
      revealedAtChapter: 79,
      name: { it: "Jaqen H'ghar", en: "Jaqen H'ghar" },
      summary: {
        it: 'Un prigioniero in catene nella gabbia sul carro di Yoren.',
        en: 'A prisoner chained in the cage on Yoren’s wagon.',
      },
      visual: { art: 'jaqen-hghar', tint: 'magenta' },
    },
    // Book only (#1457). Books: A Clash of Kings, Arya II (site chapter 79),
    // Jaqen introduces the noseless man; Arya I (chapter 75) shows him in the
    // cage unnamed. The show never names him: the Game of Thrones Wiki has
    // him only in narration and credits, in the cage in "The Night Lands"
    // (episode 12), which orders him, and at his death in "Mockingbird".
    {
      id: 'rorge',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 12,
      revealedAtChapter: 79,
      name: { it: 'Rorge', en: 'Rorge' },
      summary: {
        it: 'Un criminale senza naso, in catene nella gabbia sul carro di Yoren.',
        en: 'A noseless criminal chained in the cage on Yoren’s wagon.',
      },
      visual: { art: 'rorge', tint: 'acid' },
    },
    // Book only (#1457). Books: A Clash of Kings, Arya II (site chapter 79),
    // Jaqen explains the name by his filed teeth; Arya I (chapter 75) shows
    // him in the cage unnamed. The show never names him: the Game of Thrones
    // Wiki has him only in narration and credits, hissing behind Rorge in
    // "The Night Lands" (episode 12), which orders him, and at his death in
    // "Mockingbird".
    {
      id: 'biter',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 12,
      revealedAtChapter: 79,
      name: { it: 'Mordente', en: 'Biter' },
      summary: {
        it: 'Un criminale muto e massiccio dai denti limati, in catene nella gabbia di Yoren.',
        en: 'A mute, hulking criminal with filed teeth, chained in Yoren’s cage.',
      },
      visual: { art: 'biter', tint: 'orange' },
    },
    // Show: “Winter Is Coming” (episode 1), the cold open, he scouts for the patrol. Books: the Prologue (site chapter 1), his own point of view. He dies in the part that opens him in each medium, by different hands, so the texts say neither.
    {
      id: 'will',
      kind: 'character',
      revealedAtEpisode: 1,
      revealedAtChapter: 1,
      name: { it: 'Will', en: 'Will' },
      summary: {
        it: 'Un ranger dei Guardiani della notte, in ricognizione nella Foresta Stregata.',
        en: 'A ranger of the Night’s Watch, scouting in the Haunted Forest.',
      },
      visual: { art: 'will', tint: 'teal' },
    },
    // Show: “Winter Is Coming” (episode 1), the cold open, killed in the forest. Books: the Prologue (site chapter 1), he survives it, and he is the deserter beheaded in Bran I (site chapter 2). The show gives that death to Will, so the texts say neither.
    {
      id: 'gared',
      kind: 'character',
      revealedAtEpisode: 1,
      revealedAtChapter: 1,
      name: { it: 'Gared', en: 'Gared' },
      summary: {
        it: 'Il più anziano dei tre ranger dei Guardiani della notte di pattuglia nella Foresta Stregata.',
        en: 'The oldest of three rangers of the Night’s Watch on patrol in the Haunted Forest.',
      },
      visual: { art: 'gared', tint: 'sand' },
    },
    // Show: “Winter Is Coming” (episode 1), the cold open. Books: the Prologue (site chapter 1). He dies in the scene that opens him in both, so the log tells it.
    {
      id: 'waymar-royce',
      kind: 'character',
      revealedAtEpisode: 1,
      revealedAtChapter: 1,
      name: { it: 'Waymar Royce', en: 'Waymar Royce' },
      summary: {
        it: 'Un giovane cavaliere dei Guardiani della notte, al comando di una pattuglia nella Foresta Stregata.',
        en: 'A young knight of the Night’s Watch, in command of a patrol in the Haunted Forest.',
      },
      visual: { art: 'waymar-royce', tint: 'violet' },
    },
    // Show: “Lord Snow” (episode 3), the yard at Castle Black (spoken name unverified). Books: Jon III (site chapter 20), the same training.
    {
      id: 'grenn',
      kind: 'character',
      revealedAtEpisode: 3,
      revealedAtChapter: 20,
      name: { it: 'Grenn', en: 'Grenn' },
      summary: {
        it: 'Una recluta dei Guardiani della notte, forte ma lenta di comprendonio.',
        en: 'A recruit of the Night’s Watch, strong and slow-witted.',
      },
      visual: { art: 'grenn', tint: 'ocher' },
    },
    // Show: “Lord Snow” (episode 3), the yard at Castle Black (spoken name unverified). Books: Jon III (site chapter 20), on the Appearing list. He goes to the rangers in the book and the stewards in the show, so his sworn role says neither.
    {
      id: 'pypar',
      kind: 'character',
      revealedAtEpisode: 3,
      revealedAtChapter: 20,
      name: { it: 'Pyp', en: 'Pypar' },
      summary: {
        it: 'Una recluta dei Guardiani della notte che si addestra a Castello Nero.',
        en: 'A recruit of the Night’s Watch training at Castle Black.',
      },
      visual: { art: 'pypar', tint: 'acid' },
    },
    // Show: “Lord Snow” (episode 3), the yard at Castle Black (spoken name unverified; he rides north unnamed in episode 2, owner). Books: Jon IV (site chapter 27), sent against Jon in the yard. Only the show swears him in within the stage.
    {
      id: 'rast',
      kind: 'character',
      revealedAtEpisode: 3,
      revealedAtChapter: 27,
      name: { it: 'Rast', en: 'Rast' },
      summary: {
        it: 'Una recluta dei Guardiani della notte a Castello Nero.',
        en: 'A recruit of the Night’s Watch at Castle Black.',
      },
      visual: { art: 'rast', tint: 'wine' },
    },
    // Show: “You Win or You Die” (episode 7), present when the assignments are read (no credited actor). Books: Jon III (site chapter 20), on the Appearing list. He is sworn at his show gate, so the step goes to the next episode, as Eddard’s Hand does.
    {
      id: 'dareon',
      kind: 'character',
      revealedAtEpisode: 7,
      revealedAtChapter: 20,
      name: { it: 'Dareon', en: 'Dareon' },
      summary: {
        it: 'Uno del gruppo di reclute di Jon Snow a Castello Nero.',
        en: 'One of Jon Snow’s group of recruits at Castle Black.',
      },
      visual: { art: 'dareon', tint: 'lavender' },
    },
    // Show: “You Win or You Die” (episode 7), present when the assignments are read (no credited actor). Books: Jon III (site chapter 20), on the Appearing list. He is sworn at his show gate, so the step goes to the next episode, as Eddard’s Hand does.
    {
      id: 'halder',
      kind: 'character',
      revealedAtEpisode: 7,
      revealedAtChapter: 20,
      name: { it: 'Halder', en: 'Halder' },
      summary: {
        it: 'Uno del gruppo di reclute di Jon Snow a Castello Nero.',
        en: 'One of Jon Snow’s group of recruits at Castle Black.',
      },
      visual: { art: 'halder', tint: 'ice' },
    },
    // Show: “Mhysa” (episode 30), his first time on screen; episode 7 only names him (owner). Books: Jon III (site chapter 20), among the recruits who confront Jon. He goes to the rangers in the book and the builders in the show, so his sworn role says neither, and the show already has him sworn at his gate, so the step goes to the next episode.
    {
      id: 'todder',
      kind: 'character',
      revealedAtEpisode: 30,
      revealedAtChapter: 20,
      name: { it: 'Todder', en: 'Todder' },
      summary: {
        it: 'Un membro dei Guardiani della notte a Castello Nero.',
        en: 'A member of the Night’s Watch at Castle Black.',
      },
      visual: { art: 'todder', tint: 'green' },
    },
    // Show: “Mockingbird” (episode 37), where Alliser Thorne asks the First Builder's view by name (#2514). The show's officer at the swearing in “You Win or You Die” (episode 7) and on the panel in “Two Swords” (episode 31) is never named on screen. Books: Jon VI (site chapter 49), on the Appearing list at the swearing.
    {
      id: 'othell-yarwyck',
      kind: 'character',
      revealedAtEpisode: 37,
      revealedAtChapter: 49,
      name: { it: 'Othell Yarwyck', en: 'Othell Yarwyck' },
      summary: {
        it: 'Il Primo Costruttore dei Guardiani della notte.',
        en: 'The First Builder of the Night’s Watch.',
      },
      visual: { art: 'othell-yarwyck', tint: 'ivory' },
    },
    // Show: “The Wars To Come” (episode 41), his first time on screen; episode 7 only names him. Books: Tyrion III (site chapter 22), at the Lord Commander’s table. The book calls him Lord Steward and the show First Steward, so his texts say neither. At 41 he is a silent figure, so the summary and log keep to what both gates tell, and his office is a dated role step (#2514).
    {
      id: 'bowen-marsh',
      kind: 'character',
      revealedAtEpisode: 41,
      revealedAtChapter: 22,
      name: { it: 'Bowen Marsh', en: 'Bowen Marsh' },
      // An ordinary word (a marsh).
      shortNames: { drop: ['Marsh'] },
      summary: {
        it: 'Un confratello dei Guardiani della notte a Castello Nero.',
        en: 'A brother of the Night’s Watch at Castle Black.',
      },
      visual: { art: 'bowen-marsh', tint: 'blue' },
    },
    // Show: “You Win or You Die” (episode 7), at the assignments. Books: Tyrion III (site chapter 22), at the Lord Commander’s table. Only the book kills him in the stage, told in Jon VIII (site chapter 61).
    {
      id: 'jaremy-rykker',
      kind: 'character',
      revealedAtEpisode: 7,
      revealedAtChapter: 22,
      name: { it: 'Jaremy Rykker', en: 'Jaremy Rykker' },
      summary: {
        it: 'Un cavaliere e ufficiale dei ranger dei Guardiani della notte.',
        en: 'A knight and officer of the rangers of the Night’s Watch.',
      },
      visual: { art: 'jaremy-rykker', tint: 'cyan' },
    },
    // Show: “The Pointy End” (episode 8), his body is found and identified. Books: Jon VII (site chapter 53), the same, when Ser Jaremy Rykker names the two bodies. Jon III (site chapter 20) lists him among its characters, but no synopsis names him there (#1425). He is already dead when he opens, so the log tells it.
    {
      id: 'othor',
      kind: 'character',
      revealedAtEpisode: 8,
      revealedAtChapter: 53,
      name: { it: 'Othor', en: 'Othor' },
      summary: {
        it: 'Un ranger dei Guardiani della notte, del gruppo di Benjen Stark.',
        en: 'A ranger of the Night’s Watch, in Benjen Stark’s party.',
      },
      visual: { art: 'othor', tint: 'pink' },
    },
    // Show: “The Pointy End” (episode 8), his body is found and identified. Books: Jon VII (site chapter 53), the same. He is already dead when he opens, so the log tells it.
    {
      id: 'jafer-flowers',
      kind: 'character',
      revealedAtEpisode: 8,
      revealedAtChapter: 53,
      name: { it: 'Jafer Flowers', en: 'Jafer Flowers' },
      // Loras Tyrell is the Knight of Flowers.
      shortNames: { drop: ['Flowers'] },
      summary: {
        it: 'Un ranger dei Guardiani della notte, del gruppo di Benjen Stark.',
        en: 'A ranger of the Night’s Watch, in Benjen Stark’s party.',
      },
      visual: { art: 'jafer-flowers', tint: 'yellow' },
    },
    // Books only: Jon III (site chapter 20), he stops the fight in the armory. The show has no such character.
    {
      id: 'donal-noye',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 3,
      revealedAtChapter: 20,
      name: { it: 'Donal Noye', en: 'Donal Noye' },
      summary: {
        it: 'L’armaiolo di Castello Nero, un fabbro con un braccio solo.',
        en: 'The armorer of Castle Black, a one-armed smith.',
      },
      visual: { art: 'donal-noye', tint: 'ocher' },
    },
    // Books only: Jon V (site chapter 42), he answers Maester Aemon’s door. The show has no such character.
    {
      id: 'chett',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 5,
      revealedAtChapter: 42,
      name: { it: 'Chett', en: 'Chett' },
      summary: {
        it: 'Un attendente dei Guardiani della notte al servizio di maestro Aemon.',
        en: 'A steward of the Night’s Watch who serves Maester Aemon.',
      },
      visual: { art: 'chett', tint: 'sand' },
    },
    // Daenerys’s storyline in Essos (#1008).
    // Show: “A Golden Crown” (episode 6), the synopsis names him when he breaks Viserys’s arm; his earlier scenes are narration and credits. Books: Daenerys II (site chapter 12), the wedding, where the synopsis names Drogo’s bloodriders Cohollo, Haggo and Qotho (#1355); Daenerys I has him on the Appearing list only. The books’ breaker of that arm is not on the wikis read, so the shared texts leave it out.
    {
      id: 'qotho',
      kind: 'character',
      revealedAtEpisode: 6,
      revealedAtChapter: 12,
      name: { it: 'Qotho', en: 'Qotho' },
      summary: {
        it: 'Un cavaliere di sangue di khal Drogo.',
        en: 'One of Khal Drogo’s bloodriders.',
      },
      visual: { art: 'qotho', tint: 'azure' },
    },
    // Books only: Daenerys IV (site chapter 37), he meets Daenerys. The show’s rider has the name only by wiki conjecture; episode 4 orders him.
    {
      id: 'cohollo',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 4,
      revealedAtChapter: 37,
      name: { it: 'Cohollo', en: 'Cohollo' },
      summary: {
        it: 'Un cavaliere di sangue di khal Drogo.',
        en: 'One of Khal Drogo’s bloodriders.',
      },
      visual: { art: 'cohollo', tint: 'ocher' },
    },
    // Books only: Daenerys VII (site chapter 62), Mago complains to him. The show’s rider has the name only by wiki conjecture; episode 8 orders him.
    {
      id: 'haggo',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 8,
      revealedAtChapter: 62,
      name: { it: 'Haggo', en: 'Haggo' },
      summary: {
        it: 'Un cavaliere di sangue di khal Drogo, enorme e silenzioso.',
        en: 'One of Khal Drogo’s bloodriders, huge and silent.',
      },
      visual: { art: 'haggo', tint: 'sand' },
    },
    // Show: dismisses Daenerys’s story with Irri, “The Kingsroad” (episode 2). Books: a wedding gift, named in Daenerys II (site chapter 12).
    {
      id: 'jhiqui',
      kind: 'character',
      revealedAtEpisode: 2,
      revealedAtChapter: 12,
      name: { it: 'Jhiqui', en: 'Jhiqui' },
      summary: {
        it: 'Un’ancella dothraki al servizio di Daenerys nel khalasar di Drogo.',
        en: 'A Dothraki handmaiden who serves Daenerys in Drogo’s khalasar.',
      },
      visual: { art: 'jhiqui', tint: 'pink' },
    },
    // Show: Daenerys sends him out by name, “The North Remembers” (episode 11). Books: Daenerys VII (site chapter 62), the first synopsis to name him.
    {
      id: 'aggo',
      kind: 'character',
      revealedAtEpisode: 11,
      revealedAtChapter: 62,
      name: { it: 'Aggo', en: 'Aggo' },
      summary: {
        it: 'Un guerriero dothraki incaricato di proteggere Daenerys.',
        en: 'A Dothraki warrior charged with guarding Daenerys.',
      },
      visual: { art: 'aggo', tint: 'acid' },
    },
    // Books only: Daenerys III (site chapter 24), his whip brings Viserys down. The show gives that scene to Rakharo and has no Jhogo; its Kovarro opens at episode 11 in `season-2.ts` (#1468). Episode 3 orders him.
    {
      id: 'jhogo',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 3,
      revealedAtChapter: 24,
      name: { it: 'Jhogo', en: 'Jhogo' },
      summary: {
        it: 'Un guerriero dothraki incaricato di proteggere Daenerys durante il viaggio del khalasar.',
        en: 'A Dothraki warrior charged with guarding Daenerys as the khalasar travels.',
      },
      visual: { art: 'jhogo', tint: 'teal' },
    },
    // Books only: Daenerys VII (site chapter 62), he rides as her bodyguard. The show has no such character; episode 8 orders him.
    {
      id: 'quaro',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 8,
      revealedAtChapter: 62,
      name: { it: 'Quaro', en: 'Quaro' },
      summary: {
        it: 'Un guerriero dothraki incaricato di proteggere Daenerys.',
        en: 'A Dothraki warrior charged with guarding Daenerys.',
      },
      visual: { art: 'quaro', tint: 'orange' },
    },
    // Show: “The Pointy End” (episode 8), Drogo kills him; his earlier scene is narration. Books: Daenerys VII (site chapter 62), he complains and lives. The two media part over who wounds Drogo, so the texts leave the wound out.
    {
      id: 'mago',
      kind: 'character',
      revealedAtEpisode: 8,
      revealedAtChapter: 62,
      name: { it: 'Mago', en: 'Mago' },
      summary: {
        it: 'Un guerriero del khalasar di Drogo che protesta quando Daenerys reclama i prigionieri.',
        en: 'A rider of Drogo’s khalasar who objects when Daenerys claims the captives.',
      },
      visual: { art: 'mago', tint: 'ice' },
    },
    // Books only: Daenerys IX (site chapter 69), first named when her death is told, so she opens `deceased`. The show has no such character; episode 10 orders her.
    {
      id: 'eroeh',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 10,
      revealedAtChapter: 69,
      name: { it: 'Eroeh', en: 'Eroeh' },
      summary: {
        it: 'Una ragazza lhazareen presa sotto la protezione di Daenerys.',
        en: 'A Lhazareen girl taken under Daenerys’s protection.',
      },
      visual: { art: 'eroeh', tint: 'violet' },
    },
    // The season’s places (#853): every place a scene is set in, in either
    // medium, gated at its first scene there. Drawn in `art/places.ts` (#1053).
    // Show: "Winter Is Coming", the cold open, the rangers find the dead
    // wildlings. Books: Prologue (Will), site chapter 1.
    {
      id: 'haunted-forest',
      kind: 'place',
      revealedAtEpisode: 1,
      revealedAtChapter: 1,
      name: { it: 'Foresta Stregata', en: 'the Haunted Forest' },
      summary: {
        it: 'Una foresta sterminata oltre il confine settentrionale del regno, dove i Guardiani della Notte mandano i loro ranger.',
        en: 'A vast forest beyond the northern border of the realm, where the Night’s Watch sends its rangers.',
      },
      visual: { art: 'haunted-forest', tint: 'teal' },
    },
    // Show: "Winter Is Coming", Bran's archery practice in the yard. Books:
    // Bran I (site chapter 2), the ride out from the castle to the execution,
    // where the Starks are first named as of Winterfell; Catelyn I (site 3),
    // in the godswood, is the first scene inside its walls.
    {
      id: 'winterfell',
      kind: 'place',
      revealedAtEpisode: 1,
      revealedAtChapter: 2,
      name: { it: 'Grande Inverno', en: 'Winterfell' },
      summary: {
        it: 'La sede di Casa Stark, un castello grigio del Nord.',
        en: 'The seat of House Stark, a grey castle in the North.',
      },
      visual: { art: 'winterfell', tint: 'ice' },
    },
    // Show: "Winter Is Coming", Viserys presents Daenerys at Illyrio's manse.
    // Books: Daenerys I (site chapter 4), the same, in Illyrio's manse.
    {
      id: 'pentos',
      kind: 'place',
      revealedAtEpisode: 1,
      revealedAtChapter: 4,
      name: { it: 'Pentos', en: 'Pentos' },
      summary: {
        it: 'Una Città Libera al di là del Mare Stretto, dove un ricco magistro ospita due esuli.',
        en: 'A Free City across the Narrow Sea, where a rich magister keeps two exiles under his roof.',
      },
      visual: { art: 'pentos', tint: 'sand' },
    },
    // Show: "Winter Is Coming", the bells ring for Jon Arryn and Cersei and
    // Jaime talk over his body. Books: Catelyn IV (site chapter 19), Catelyn
    // lands from the Storm Dancer.
    {
      id: 'kings-landing',
      kind: 'place',
      revealedAtEpisode: 1,
      revealedAtChapter: 19,
      name: { it: 'Approdo del Re', en: 'King’s Landing' },
      summary: {
        it: 'La capitale dei Sette Regni, una città affollata sulla costa dove il re tiene corte.',
        en: 'The capital of the Seven Kingdoms, a crowded city on the coast where the king holds court.',
      },
      visual: { art: 'kings-landing', tint: 'ocher' },
    },
    // Show: "Winter Is Coming", the cold open, the rangers ride out through the
    // gate tunnel. Books: Tyrion III (site chapter 22), the first scene on top
    // of the Wall.
    {
      id: 'the-wall',
      kind: 'place',
      revealedAtEpisode: 1,
      revealedAtChapter: 22,
      commonWord: true,
      name: { it: 'la Barriera', en: 'the Wall' },
      summary: {
        it: 'Un muro di ghiaccio alto più di duecento metri lungo il confine settentrionale del regno, presidiato dai Guardiani della Notte.',
        en: 'A wall of ice seven hundred feet high along the northern border of the realm, held by the Night’s Watch.',
      },
      visual: { art: 'the-wall', tint: 'ice' },
    },
    // Show: "Winter Is Coming", Tyrion at the brothel in the town outside
    // Winterfell (Fandom, Winter town). Books: Bran V (site chapter 38), Bran
    // rides through the winter town.
    {
      id: 'winter-town',
      kind: 'place',
      revealedAtEpisode: 1,
      revealedAtChapter: 38,
      name: { it: 'Città dell’Inverno', en: 'Winter town' },
      summary: {
        it: 'Il borgo sotto le mura di Grande Inverno, mezzo vuoto finché non arriva il freddo.',
        en: 'The town below the walls of Winterfell, half empty until the cold comes.',
      },
      visual: { art: 'winter-town', tint: 'ice' },
    },
    // Show: "The Kingsroad", the royal party stops at the inn and the quarrel
    // on the riverbank. Books: Sansa I (site chapter 16), breakfast at the inn
    // and the quarrel on the banks of the Trident.
    {
      id: 'inn-at-the-crossroads',
      kind: 'place',
      revealedAtEpisode: 2,
      revealedAtChapter: 16,
      name: { it: 'Locanda all’Incrocio', en: 'the Inn at the Crossroads' },
      summary: {
        it: 'Una locanda dove si incontrano le grandi strade del regno, vicino alle rive di un grande fiume.',
        en: 'An inn where the great roads of the realm meet, near the banks of a great river.',
      },
      visual: { art: 'inn-at-the-crossroads', tint: 'azure' },
    },
    // Show: never visited (the show moves these events to the Inn at the
    // Crossroads, ep 2, which is the ordering estimate). Books: Eddard III
    // (site chapter 17), the judgment in Castle Darry's audience chamber.
    {
      id: 'darry',
      kind: 'place',
      source: 'chapter',
      revealedAtEpisode: 2,
      revealedAtChapter: 17,
      name: { it: 'Darry', en: 'Darry' },
      summary: {
        it: 'Un piccolo castello vicino al Tridente, il cui signore è rimasto fedele ai Targaryen.',
        en: 'A small castle near the Trident whose lord stayed loyal to the Targaryens.',
      },
      visual: { art: 'darry', tint: 'azure' },
    },
    // Show: "The Kingsroad", the party reaches the Wall and Benjen welcomes
    // them. Books: Jon III (site chapter 20), Jon trains in the yard.
    {
      id: 'castle-black',
      kind: 'place',
      revealedAtEpisode: 2,
      revealedAtChapter: 20,
      name: { it: 'Castello Nero', en: 'Castle Black' },
      summary: {
        it: 'Il castello principale dei Guardiani della Notte, ai piedi della Barriera.',
        en: 'The chief castle of the Night’s Watch, at the foot of the Wall.',
      },
      visual: { art: 'castle-black', tint: 'ice' },
    },
    // Show: "The Kingsroad", the khalasar rides into the Dothraki Sea. Books:
    // Daenerys III (site chapter 24), on the Dothraki sea.
    {
      id: 'dothraki-sea',
      kind: 'place',
      revealedAtEpisode: 2,
      revealedAtChapter: 24,
      name: { it: 'Mare Dothraki', en: 'the Dothraki Sea' },
      summary: {
        it: 'Le sterminate pianure d’erba a est delle Città Libere, dove cavalcano i Dothraki.',
        en: 'The endless grass plains east of the Free Cities, where the Dothraki ride.',
      },
      visual: { art: 'dothraki-sea', tint: 'sand' },
    },
    // Show: "Lord Snow", Ned meets Jaime in the throne room and sits his first
    // small council. Books: Eddard IV (site chapter 21), the same council.
    {
      id: 'red-keep',
      kind: 'place',
      revealedAtEpisode: 3,
      revealedAtChapter: 21,
      name: { it: 'Fortezza Rossa', en: 'the Red Keep' },
      summary: {
        it: 'Il castello del re ad Approdo del Re, dove si trova il Trono di Spade.',
        en: 'The king’s castle in King’s Landing, where the Iron Throne stands.',
      },
      visual: { art: 'red-keep', tint: 'red' },
    },
    // Show: "Cripples, Bastards, and Broken Things", the khalasar arrives under
    // the horse gate. Books: Daenerys IV (site chapter 37), the khalasar
    // reaches the city.
    {
      id: 'vaes-dothrak',
      kind: 'place',
      revealedAtEpisode: 4,
      revealedAtChapter: 37,
      nameSaidAt: 3,
      name: { it: 'Vaes Dothrak', en: 'Vaes Dothrak' },
      summary: {
        it: 'La città sacra dei Dothraki, in mezzo alle pianure d’erba.',
        en: 'The sacred city of the Dothraki, far out on the grass plains.',
      },
      visual: { art: 'vaes-dothrak', tint: 'sand' },
    },
    // Show: "The Wolf and the Lion", Lysa holds court in the High Hall. Books:
    // Catelyn VI (site chapter 35), Catelyn climbs from the Bloody Gate to the
    // Eyrie.
    {
      id: 'the-eyrie',
      kind: 'place',
      revealedAtEpisode: 5,
      revealedAtChapter: 35,
      name: { it: 'Nido dell’Aquila', en: 'the Eyrie' },
      summary: {
        it: 'Il castello della Casa Arryn, costruito in cima a una montagna e ritenuto inespugnabile.',
        en: 'The castle of House Arryn, built high on a mountain peak and held to be impregnable.',
      },
      visual: { art: 'the-eyrie', tint: 'blue' },
    },
    // Show: "A Golden Crown", wildlings waylay Bran (Fandom, Wolfswood). Books:
    // Bran V (site chapter 38), the same ambush.
    {
      id: 'wolfswood',
      kind: 'place',
      revealedAtEpisode: 6,
      revealedAtChapter: 38,
      name: { it: 'Foresta del Lupo', en: 'the wolfswood' },
      summary: {
        it: 'La grande foresta a ovest di Grande Inverno.',
        en: 'The great forest west of Winterfell.',
      },
      visual: { art: 'wolfswood', tint: 'ice' },
    },
    // Show: "A Golden Crown", Robert hunts with Renly, Barristan and Lancel.
    // Books: no chapter is set there (the hunt is off the page in AGOT); 44 is
    // an ordering estimate, between Robert leaving to hunt and his return
    // (sites 40-48).
    {
      id: 'kingswood',
      kind: 'place',
      source: 'episode',
      revealedAtEpisode: 6,
      revealedAtChapter: 44,
      name: { it: 'Bosco del Re', en: 'the Kingswood' },
      summary: {
        it: 'Una grande foresta reale a sud di Approdo del Re, dove il re va a caccia.',
        en: 'A wide royal forest south of King’s Landing, where the king goes to hunt.',
      },
      visual: { art: 'kingswood', tint: 'green' },
    },
    // Show: "You Win or You Die", Tywin skins a stag in his tent and talks with
    // Jaime. Books: Tyrion VIII (site chapter 63), the camp on the eve of the
    // battle, where Bronn brings Shae.
    {
      id: 'lannister-camp',
      kind: 'place',
      revealedAtEpisode: 7,
      revealedAtChapter: 63,
      name: { it: 'Accampamento Lannister', en: 'Lannister camp' },
      summary: {
        it: 'L’accampamento dell’esercito di lord Tywin Lannister in campagna.',
        en: 'The camp of Lord Tywin Lannister’s army in the field.',
      },
      visual: { art: 'lannister-camp', tint: 'azure' },
    },
    // Show: "The Pointy End", the raid on a Lhazareen village. Books: Daenerys
    // VII (site chapter 62), the sack of the town of the Lamb Men.
    {
      id: 'lhazar',
      kind: 'place',
      revealedAtEpisode: 8,
      revealedAtChapter: 62,
      name: { it: 'Lhazar', en: 'Lhazar' },
      summary: {
        it: 'Una terra di villaggi di pastori a sud-est di Vaes Dothrak.',
        en: 'A land of shepherd villages south-east of Vaes Dothrak.',
      },
      visual: { art: 'lhazar', tint: 'sand' },
    },
    // Show: "Baelor", Catelyn goes in to bargain with Walder Frey. Books:
    // Catelyn IX (site chapter 60), the same.
    {
      id: 'the-twins',
      kind: 'place',
      revealedAtEpisode: 9,
      revealedAtChapter: 60,
      name: { it: 'Torri Gemelle', en: 'the Twins' },
      summary: {
        it: 'Due castelli uno di fronte all’altro sulle rive di un fiume, uniti da un ponte: la sede della Casa Frey.',
        en: 'Two castles facing each other across a river, joined by a bridge: the seat of House Frey.',
      },
      visual: { art: 'the-twins', tint: 'azure' },
    },
    // Show: "Baelor", Ned's confession on the steps. Books: Arya V (site
    // chapter 66), the same.
    {
      id: 'great-sept-of-baelor',
      kind: 'place',
      revealedAtEpisode: 9,
      revealedAtChapter: 66,
      name: { it: 'Grande Tempio di Baelor', en: 'the Great Sept of Baelor' },
      summary: {
        it: 'Il tempio più grande di Approdo del Re, dove officia l’Alto Septon.',
        en: 'The largest sept in King’s Landing, where the High Septon presides.',
      },
      visual: { art: 'great-sept-of-baelor', tint: 'ivory' },
    },
    // Show: "Walk of Punishment" (season 3 episode 3, absolute 23), Hoster
    // Tully's funeral. Books: Catelyn XI (site chapter 72), Catelyn returns by
    // boat.
    {
      id: 'riverrun',
      kind: 'place',
      revealedAtEpisode: 23,
      revealedAtChapter: 72,
      name: { it: 'Delta delle Acque', en: 'Riverrun' },
      summary: {
        it: 'La sede della Casa Tully, un castello alla confluenza di due fiumi.',
        en: 'The seat of House Tully, a castle where two rivers meet.',
      },
      visual: { art: 'riverrun', tint: 'azure' },
    },
    // Show: "Breaker of Chains" (season 4 episode 3, absolute 33), Sam brings
    // Gilly to the village. Books: Jon IX (site chapter 71), Jon rides south
    // through it. Naming (#1741): the show says the name in episode 4 (Sam on
    // its brothel), so it opens at its first visit; "Two Swords" (episode
    // 31) lists it as mentioned, with no quote found (unverified), and the
    // episode 33 synopsis calls it "a vassal town" (owner check).
    {
      id: 'moles-town',
      kind: 'place',
      revealedAtEpisode: 33,
      revealedAtChapter: 71,
      name: { it: 'Città della Talpa', en: 'Mole’s Town' },
      summary: {
        it: 'Il villaggio più vicino al Castello Nero, poco più a sud lungo la strada.',
        en: 'The nearest village to Castle Black, a short ride south along the road.',
      },
      visual: { art: 'moles-town', tint: 'ice' },
    },
    // Show: "First of His Name" (season 4 episode 5, absolute 35), Littlefinger
    // and Sansa arrive at the gate, and its knight asks, "Who would pass the
    // Bloody Gate?" (Game of Thrones Wiki, Donnel Waynwood; #1741). Books:
    // Catelyn VI (site chapter 35), Catelyn's party reaches the gate.
    {
      id: 'bloody-gate',
      kind: 'place',
      revealedAtEpisode: 35,
      revealedAtChapter: 35,
      name: { it: 'Porta Insanguinata', en: 'the Bloody Gate' },
      summary: {
        it: 'La porta fortificata che sbarra l’accesso alla Valle.',
        en: 'The fortified gate that bars the way into the Vale.',
      },
      visual: { art: 'bloody-gate', tint: 'blue' },
    },
    // Show: "The Mountain and the Viper" (season 4 episode 8, absolute 38),
    // Ramsay sends Reek to the ironborn garrison. Books: Catelyn VIII (site
    // chapter 56), Catelyn joins Robb's host at Moat Cailin. Naming (#1741):
    // the show says the name in "The Ghost of Harrenhal" (episode 15) and in
    // "The Lion and the Rose" (episode 32, Roose: "ride for Moat Cailin"), so
    // it opens at its first visit.
    {
      id: 'moat-cailin',
      kind: 'place',
      revealedAtEpisode: 38,
      revealedAtChapter: 56,
      name: { it: 'Moat Cailin', en: 'Moat Cailin' },
      summary: {
        it: 'Un’antica roccaforte in rovina tra le paludi, a guardia della strada tra il Nord e il sud.',
        en: 'An ancient ruined stronghold in the marshes, guarding the road between the North and the south.',
      },
      visual: { art: 'moat-cailin', tint: 'ice' },
    },
    // Named only, never visited in season 1 or the first book (#1035): each
    // opens where each medium first names it, and has no one filed there.
    // Show: "Winter Is Coming", Jorah introduces himself as of Bear Island.
    // Books: Eddard II (site chapter 13), Ned recalls riding to Bear Island.
    {
      id: 'bear-island',
      kind: 'place',
      revealedAtEpisode: 1,
      revealedAtChapter: 13,
      name: { it: 'Isola dell’Orso', en: 'Bear Island' },
      summary: {
        it: 'Un’isola al largo del Nord, la sede della Casa Mormont.',
        en: 'An island off the North, the seat of House Mormont.',
      },
      visual: { art: 'bear-island', tint: 'green' },
    },
    // Show: "Cripples, Bastards, and Broken Things" (episode 4), Thorne speaks
    // of a rumoured attack on Eastwatch. Books: Jon III (site chapter 20),
    // Benjen's friend now commands Eastwatch by the Sea.
    {
      id: 'eastwatch',
      kind: 'place',
      revealedAtEpisode: 4,
      revealedAtChapter: 20,
      name: { it: 'Forte Orientale', en: 'Eastwatch' },
      summary: {
        it: 'Il castello più a est dei Guardiani della notte, sulla costa.',
        en: 'The easternmost castle of the Night’s Watch, on the coast.',
      },
      visual: { art: 'eastwatch', tint: 'ice' },
    },
    // Show: "Cripples, Bastards, and Broken Things" (episode 4), Jory recalls
    // the siege of Pyke to Jaime. Books: Bran IV (site chapter 25), a
    // grandson killed on the walls of Pyke.
    {
      id: 'pyke',
      kind: 'place',
      revealedAtEpisode: 4,
      revealedAtChapter: 25,
      name: { it: 'Pyke', en: 'Pyke' },
      summary: {
        it: 'Il castello della Casa Greyjoy, assediato durante una ribellione contro il re.',
        en: 'The castle of House Greyjoy, besieged during a rebellion against the king.',
      },
      visual: { art: 'pyke', tint: 'sand' },
    },
    // Show: "A Golden Crown" (episode 6), Ros means to find a ship heading
    // south in White Harbor. Books: Catelyn III (site chapter 15), Catelyn
    // plans to hire a ship at White Harbor.
    {
      id: 'white-harbor',
      kind: 'place',
      revealedAtEpisode: 6,
      revealedAtChapter: 15,
      name: { it: 'Porto Bianco', en: 'White Harbor' },
      summary: {
        it: 'Una città portuale del Nord, da cui le navi partono verso sud.',
        en: 'A port city in the North, where ships leave for the south.',
      },
      visual: { art: 'white-harbor', tint: 'azure' },
    },
    // Show: "The Pointy End" (episode 8), a rider reports that the Northmen
    // have crossed the Neck. Books: Eddard I (site chapter 5), Robert finds
    // scarcely a decent inn north of the Neck.
    {
      id: 'the-neck',
      kind: 'place',
      revealedAtEpisode: 8,
      revealedAtChapter: 5,
      name: { it: 'Incollatura', en: 'The Neck' },
      summary: {
        it: 'La striscia di terra paludosa che separa il Nord dal sud.',
        en: 'The strip of marshland that divides the North from the south.',
      },
      visual: { art: 'the-neck', tint: 'teal' },
    },
    // The Riverlands', the Westerlands' and the Vale's named-only places (#1249).
    // Show: "Winter Is Coming", Cersei recalls Jaime jumping off the cliffs at
    // Casterly Rock. Books: Catelyn I (site chapter 3), the Lannisters of
    // Casterly Rock came late to Robert's cause.
    {
      id: 'casterly-rock',
      kind: 'place',
      revealedAtEpisode: 1,
      revealedAtChapter: 3,
      name: { it: 'Castel Granito', en: 'Casterly Rock' },
      summary: {
        it: 'Il castello di Casa Lannister, scavato in una grande rupe sul mare.',
        en: 'The castle of House Lannister, built into a great rock above the sea.',
      },
      visual: { art: 'casterly-rock', tint: 'ocher' },
    },
    // Show: "Lord Snow", Tyrion: the fishermen of Lannisport see mermaids. Books:
    // Jon III (site chapter 21), the alleys of Oldtown and Lannisport.
    {
      id: 'lannisport',
      kind: 'place',
      revealedAtEpisode: 3,
      revealedAtChapter: 21,
      name: { it: 'Lannisport', en: 'Lannisport' },
      summary: {
        it: 'Una città portuale delle Terre dell’Ovest, ai piedi di Castel Granito.',
        en: 'A port city of the Westerlands, at the foot of Casterly Rock.',
      },
      visual: { art: 'lannisport', tint: 'yellow' },
    },
    // Show: "Cripples, Bastards, and Broken Things", Catelyn sees the black bat of
    // Harrenhal on a knight's coat. Books: Catelyn V (site chapter 29), Lady
    // Whent in the vaults of Harrenhal.
    {
      id: 'harrenhal',
      kind: 'place',
      revealedAtEpisode: 4,
      revealedAtChapter: 29,
      name: { it: 'Harrenhal', en: 'Harrenhal' },
      summary: {
        it: 'Un enorme castello nelle Terre dei Fiumi, la sede di Casa Whent.',
        en: 'A vast castle in the Riverlands, the seat of House Whent.',
      },
      visual: { art: 'harrenhal', tint: 'lavender' },
    },
    // Show: "Cripples, Bastards, and Broken Things", Littlefinger comes from a spit
    // of land called the Fingers. Books: Tyrion II (site chapter 14), two
    // peasant boys from the Fingers.
    {
      id: 'the-fingers',
      kind: 'place',
      revealedAtEpisode: 4,
      revealedAtChapter: 14,
      name: { it: 'Dita', en: 'The Fingers' },
      summary: {
        it: 'Una terra spoglia e ventosa sulla costa della Valle.',
        en: 'A bare, windswept stretch of land on the coast of the Vale.',
      },
      visual: { art: 'the-fingers', tint: 'green' },
    },
    // Show: "The Wolf and the Lion", Barristan fought Ned as an enemy at the
    // Trident. Books: Catelyn I (site chapter 3), the Red Fork of the Trident.
    {
      id: 'the-trident',
      kind: 'place',
      revealedAtEpisode: 5,
      revealedAtChapter: 3,
      name: { it: 'Tridente', en: 'The Trident' },
      summary: {
        it: 'Il grande fiume delle Terre dei Fiumi, formato da tre rami.',
        en: 'The great river of the Riverlands, fed by three forks.',
      },
      visual: { art: 'the-trident', tint: 'azure' },
    },
    // Show: "The Wolf and the Lion", "Ser Marlon of Tumblestone" (owner: the
    // epithet names it). Books: Catelyn X (site chapter 64), the waters of the
    // Red Fork and the Tumblestone.
    {
      id: 'tumblestone',
      kind: 'place',
      revealedAtEpisode: 5,
      revealedAtChapter: 64,
      name: { it: 'Tumblestone', en: 'Tumblestone' },
      summary: {
        it: 'Un fiume delle Terre dei Fiumi.',
        en: 'A river of the Riverlands.',
      },
      visual: { art: 'tumblestone', tint: 'ice' },
    },
    // Show: "The Pointy End", Kevan: Jaime smashed the river lords at the Golden
    // Tooth. Books: Catelyn VII (site chapter 41), the pass below the Golden
    // Tooth.
    {
      id: 'golden-tooth',
      kind: 'place',
      revealedAtEpisode: 8,
      revealedAtChapter: 41,
      name: { it: 'Dente d’Oro', en: 'The Golden Tooth' },
      summary: {
        it: 'Un castello che sorveglia il passo verso le Terre dell’Ovest.',
        en: 'A castle that guards the pass into the Westerlands.',
      },
      visual: { art: 'golden-tooth', tint: 'sand' },
    },
    // Show: "Fire and Blood", Tywin: from God's Eye to the Red Fork. Books:
    // Catelyn I (site chapter 3), Riverrun on the Red Fork of the Trident.
    {
      id: 'red-fork',
      kind: 'place',
      revealedAtEpisode: 10,
      revealedAtChapter: 3,
      name: { it: 'Forca Rossa', en: 'The Red Fork' },
      summary: {
        it: 'Uno dei tre rami che formano il Tridente.',
        en: 'One of the three rivers that form the Trident.',
      },
      visual: { art: 'red-fork', tint: 'teal' },
    },
    // Show: "Fire and Blood", Tywin: from God's Eye to the Red Fork. Books: Bran
    // VII (site chapter 67), the great lake called Gods Eye.
    {
      id: 'gods-eye',
      kind: 'place',
      revealedAtEpisode: 10,
      revealedAtChapter: 67,
      name: { it: 'Occhio degli Dei', en: 'Gods Eye' },
      summary: {
        it: 'Un grande lago nelle Terre dei Fiumi.',
        en: 'A great lake in the Riverlands.',
      },
      visual: { art: 'gods-eye', tint: 'blue' },
    },
    // Essos's named-only places (#1251).
    // Show: "Winter Is Coming", Illyrio: dragon eggs from the Shadow Lands beyond
    // Asshai. Books: Daenerys II (site chapter 12), the same words.
    {
      id: 'asshai',
      kind: 'place',
      revealedAtEpisode: 1,
      revealedAtChapter: 12,
      name: { it: 'Asshai', en: 'Asshai' },
      summary: {
        it: 'Una città lontana, all’estremo oriente di Essos.',
        en: 'A far city at the eastern edge of Essos.',
      },
      visual: { art: 'asshai', tint: 'magenta' },
    },
    // Show: "Cripples, Bastards, and Broken Things", Viserys: the Targaryens rode
    // dragons from Valyria. Books: Catelyn I (site chapter 3), Ice was forged in
    // Valyria before the Doom.
    {
      id: 'valyria',
      kind: 'place',
      revealedAtEpisode: 4,
      revealedAtChapter: 3,
      name: { it: 'Valyria', en: 'Valyria' },
      summary: {
        it: 'Una terra antica di Essos.',
        en: 'An old land of Essos.',
      },
      visual: { art: 'valyria', tint: 'orange' },
    },
    // Show: "Lord Snow", Syrio was first sword to the Sealord of Braavos. Books:
    // Daenerys I (site chapter 4), the exiles wandered from Braavos to Myr.
    {
      id: 'braavos',
      kind: 'place',
      revealedAtEpisode: 3,
      revealedAtChapter: 4,
      name: { it: 'Braavos', en: 'Braavos' },
      summary: {
        it: 'Una delle Città Libere, al di là del Mare Stretto.',
        en: 'One of the Free Cities, across the Narrow Sea.',
      },
      visual: { art: 'braavos', tint: 'azure' },
    },
    // Show: "Cripples, Bastards, and Broken Things", Jaime recalls Thoros of Myr.
    // Books: Daenerys I (site chapter 4), from Braavos to Myr.
    {
      id: 'myr',
      kind: 'place',
      revealedAtEpisode: 4,
      revealedAtChapter: 4,
      name: { it: 'Myr', en: 'Myr' },
      summary: {
        it: 'Una delle Città Libere, al di là del Mare Stretto.',
        en: 'One of the Free Cities, across the Narrow Sea.',
      },
      visual: { art: 'myr', tint: 'teal' },
    },
    // Show: "You Win or You Die", a trader cries Tyrosh pear brandy. Books:
    // Daenerys I (site chapter 4), from Myr to Tyrosh.
    {
      id: 'tyrosh',
      kind: 'place',
      revealedAtEpisode: 7,
      revealedAtChapter: 4,
      name: { it: 'Tyrosh', en: 'Tyrosh' },
      summary: {
        it: 'Una delle Città Libere, al di là del Mare Stretto.',
        en: 'One of the Free Cities, across the Narrow Sea.',
      },
      visual: { art: 'tyrosh', tint: 'cyan' },
    },
    // Show: "Lord Snow", Jorah must ride to Qohor. Books: Daenerys I (site
    // chapter 4), on to Qohor and Volantis and Lys.
    {
      id: 'qohor',
      kind: 'place',
      revealedAtEpisode: 3,
      revealedAtChapter: 4,
      name: { it: 'Qohor', en: 'Qohor' },
      summary: {
        it: 'Una delle Città Libere, verso l’interno di Essos.',
        en: 'One of the Free Cities, inland in Essos.',
      },
      visual: { art: 'qohor', tint: 'green' },
    },
    // Show: "You Win or You Die", the wine seller's reds from Lys, Volantis and
    // the Arbor. Books: Daenerys I (site chapter 4), Qohor and Volantis and Lys.
    {
      id: 'volantis',
      kind: 'place',
      revealedAtEpisode: 7,
      revealedAtChapter: 4,
      name: { it: 'Volantis', en: 'Volantis' },
      summary: {
        it: 'Una delle Città Libere, al di là del Mare Stretto.',
        en: 'One of the Free Cities, across the Narrow Sea.',
      },
      visual: { art: 'volantis', tint: 'ocher' },
    },
    // Show: "The Kingsroad", Doreah speaks of Irogenia of Lys. Books: Daenerys I
    // (site chapter 4), Volantis and Lys.
    {
      id: 'lys',
      kind: 'place',
      revealedAtEpisode: 2,
      revealedAtChapter: 4,
      name: { it: 'Lys', en: 'Lys' },
      summary: {
        it: 'Una delle Città Libere, al di là del Mare Stretto.',
        en: 'One of the Free Cities, across the Narrow Sea.',
      },
      visual: { art: 'lys', tint: 'pink' },
    },
    // Show: "The Kingsroad", Doreah: a trader from Qarth told her dragons came
    // from the moon. Books: Daenerys III (site chapter 24), the same story.
    {
      id: 'qarth',
      kind: 'place',
      revealedAtEpisode: 2,
      revealedAtChapter: 24,
      name: { it: 'Qarth', en: 'Qarth' },
      summary: {
        it: 'Una città lontana a oriente, da cui vengono mercanti.',
        en: 'A far city to the east, from which traders come.',
      },
      visual: { art: 'qarth', tint: 'yellow' },
    },
    // Show: "You Win or You Die", Drogo swears before the Mother of Mountains
    // (the English subtitle names it; owner: it counts). Books: Daenerys IV
    // (site chapter 37), the Mother of Mountains looms over the city.
    {
      id: 'mother-of-mountains',
      kind: 'place',
      revealedAtEpisode: 7,
      revealedAtChapter: 37,
      name: { it: 'Madre di tutte le Montagne', en: 'The Mother of Mountains' },
      summary: {
        it: 'La montagna sacra dei Dothraki, sopra Vaes Dothrak.',
        en: 'The sacred mountain of the Dothraki, above Vaes Dothrak.',
      },
      visual: { art: 'mother-of-mountains', tint: 'sand' },
    },
    // The south's and the seas' named-only places (#1250).
    // Show: "Winter Is Coming", the caption "Pentos: Across the Narrow Sea" and
    // Illyrio's promise. Books: Catelyn I (site chapter 3), the First Men came
    // across the narrow sea.
    {
      id: 'narrow-sea',
      kind: 'place',
      revealedAtEpisode: 1,
      revealedAtChapter: 3,
      name: { it: 'Mare Stretto', en: 'The Narrow Sea' },
      summary: {
        it: 'Il mare che separa il continente occidentale da Essos.',
        en: 'The sea between the western continent and Essos.',
      },
      visual: { art: 'narrow-sea', tint: 'cyan' },
    },
    // Show: "Lord Snow", Aemon: reports from the Citadel say the days grow
    // shorter. Books: Tyrion III (site chapter 22), Aemon has had letters from the
    // Citadel.
    {
      id: 'the-citadel',
      kind: 'place',
      revealedAtEpisode: 3,
      revealedAtChapter: 22,
      name: { it: 'Cittadella', en: 'The Citadel' },
      summary: {
        it: 'La sede dell’ordine dei maestri, da cui arrivano lettere e studi.',
        en: 'The seat of the order of maesters, from which letters and findings come.',
      },
      visual: { art: 'the-citadel', tint: 'ivory' },
    },
    // Show: "Cripples, Bastards, and Broken Things", Samwell Tarly of Horn Hill.
    // Books: Jon IV (site chapter 27), the same words.
    {
      id: 'horn-hill',
      kind: 'place',
      revealedAtEpisode: 4,
      revealedAtChapter: 27,
      name: { it: 'Collina del Corno', en: 'Horn Hill' },
      summary: {
        it: 'Il castello di Casa Tarly, nel sud.',
        en: 'The castle of House Tarly, in the south.',
      },
      visual: { art: 'horn-hill', tint: 'yellow' },
    },
    // Show: "You Win or You Die", Ned sends Tomard to sail to Dragonstone. Books:
    // Daenerys I (site chapter 4), the midnight flight to Dragonstone.
    {
      id: 'dragonstone',
      kind: 'place',
      revealedAtEpisode: 7,
      revealedAtChapter: 4,
      name: { it: 'Roccia del Drago', en: 'Dragonstone' },
      summary: {
        it: 'Un castello su un’isola, che si raggiunge per mare.',
        en: 'A castle on an island, reached by sea.',
      },
      visual: { art: 'dragonstone', tint: 'lavender' },
    },
    // Show: "You Win or You Die", the wine seller's dry red from the Arbor. Books:
    // Eddard X (site chapter 40), wine from the Arbor.
    {
      id: 'the-arbor',
      kind: 'place',
      revealedAtEpisode: 7,
      revealedAtChapter: 40,
      name: { it: 'Arbor', en: 'The Arbor' },
      summary: {
        it: 'Un’isola del sud famosa per il suo vino.',
        en: 'An island in the south known for its wine.',
      },
      visual: { art: 'the-arbor', tint: 'violet' },
    },
    // The first season's visited places #853 left out (#1252).
    // Show: "Cripples, Bastards, and Broken Things", Janos Slynt reports a horse
    // race down the Street of the Sisters. Books: Catelyn IV (site chapter 19),
    // the street runs straight between two hills; Arya V (66) is set there.
    {
      id: 'street-of-the-sisters',
      kind: 'place',
      revealedAtEpisode: 4,
      revealedAtChapter: 19,
      name: { it: 'Strada delle Sorelle', en: 'the Street of the Sisters' },
      summary: {
        it: 'Una delle strade principali di Approdo del Re.',
        en: 'One of the main streets of King’s Landing.',
      },
      visual: { art: 'street-of-the-sisters', tint: 'sand' },
    },
    // Show: "Cripples, Bastards, and Broken Things", Littlefinger sends Ned to
    // the top of the Street of Steel, to Tobho Mott's shop. Books: Eddard VI
    // (site chapter 28), the same visit.
    {
      id: 'street-of-steel',
      kind: 'place',
      revealedAtEpisode: 4,
      revealedAtChapter: 28,
      name: { it: 'Strada dell’Acciaio', en: 'the Street of Steel' },
      summary: {
        it: 'Una strada di fabbri e armaioli ad Approdo del Re.',
        en: 'A street of smiths and armourers in King’s Landing.',
      },
      visual: { art: 'street-of-steel', tint: 'orange' },
    },
    // Book only. Catelyn V (site chapter 29), the eastern road climbs into the
    // Mountains of the Moon; Tyrion IV and VI cross them. The show crosses them
    // from episode 5 and names them only later; episode 4, the arrest at the
    // inn, orders it.
    {
      id: 'mountains-of-the-moon',
      kind: 'place',
      source: 'chapter',
      revealedAtEpisode: 4,
      revealedAtChapter: 29,
      name: { it: 'Montagne della Luna', en: 'the Mountains of the Moon' },
      summary: {
        it: 'Una catena di monti alti e selvaggi, sulla strada per la Valle.',
        en: 'A range of high, wild mountains on the road to the Vale.',
      },
      visual: { art: 'mountains-of-the-moon', tint: 'ice' },
    },
    // Book only. Catelyn V (site chapter 29), the kingsroad runs along the Green
    // Fork; Tyrion VIII (63) is set there. The show never names it in season
    // 1; episode 4, where Catelyn V's events fall, orders it.
    {
      id: 'green-fork',
      kind: 'place',
      source: 'chapter',
      revealedAtEpisode: 4,
      revealedAtChapter: 29,
      name: { it: 'Forca Verde', en: 'the Green Fork' },
      summary: {
        it: 'Un fiume delle Terre dei Fiumi, lungo cui corre la Strada del Re.',
        en: 'A river of the Riverlands, along which the kingsroad runs.',
      },
      visual: { art: 'green-fork', tint: 'green' },
    },
    // Book only. Catelyn VI (site chapter 35), the party reaches the Gates of
    // the Moon on the climb to the Eyrie. The show names it only later;
    // episode 5, the arrival at the Eyrie, orders it.
    {
      id: 'gates-of-the-moon',
      kind: 'place',
      source: 'chapter',
      revealedAtEpisode: 5,
      revealedAtChapter: 35,
      name: { it: 'Porte della Luna', en: 'the Gates of the Moon' },
      summary: {
        it: 'Un castello ai piedi della montagna del Nido dell’Aquila.',
        en: 'A castle at the foot of the Eyrie’s mountain.',
      },
      visual: { art: 'gates-of-the-moon', tint: 'lavender' },
    },
    // Book only. Daenerys IV (site chapter 37), Drogo leads the party through
    // the bazaar of the Western Market. The show's market in episode 7 goes
    // unnamed; episode 4, the arrival in Vaes Dothrak, orders it.
    {
      id: 'western-market',
      kind: 'place',
      source: 'chapter',
      revealedAtEpisode: 4,
      revealedAtChapter: 37,
      name: { it: 'Mercato Occidentale', en: 'the Western Market' },
      summary: {
        it: 'Un grande mercato di Vaes Dothrak.',
        en: 'A great market of Vaes Dothrak.',
      },
      visual: { art: 'western-market', tint: 'ocher' },
    },
    // Book only. Daenerys V (site chapter 47), the party rides to the lake the
    // Dothraki call the Womb of the World. The show names it only later;
    // episode 6, the heart ceremony, orders it.
    {
      id: 'womb-of-the-world',
      kind: 'place',
      source: 'chapter',
      revealedAtEpisode: 6,
      revealedAtChapter: 47,
      name: { it: 'Grembo del Mondo', en: 'the Womb of the World' },
      summary: {
        it: 'Un lago vicino a Vaes Dothrak.',
        en: 'A lake near Vaes Dothrak.',
      },
      visual: { art: 'womb-of-the-world', tint: 'azure' },
    },
    // Book only. Catelyn X (site chapter 64), the battle in the whispering
    // wood. The show fights it in episode 9 and names it only in season 2;
    // episode 9 orders it.
    {
      id: 'whispering-wood',
      kind: 'place',
      source: 'chapter',
      revealedAtEpisode: 9,
      revealedAtChapter: 64,
      name: { it: 'Bosco dei Sussurri', en: 'the Whispering Wood' },
      summary: {
        it: 'Un bosco in una valle stretta delle Terre dei Fiumi.',
        en: 'A wood in a narrow valley of the Riverlands.',
      },
      visual: { art: 'whispering-wood', tint: 'teal' },
    },
  ],
  dossiers: {
    'eddard-stark': {
      relationships: season1Relationships['eddard-stark'],
      chronicle: season1Chronicles['eddard-stark'],
      role: [
        {
          episode: 1,
          chapter: 2,
          value: { it: 'Lord di Grande Inverno', en: 'Lord of Winterfell' },
        },
        {
          episode: 2,
          chapter: 7,
          value: { it: 'Primo Cavaliere del Re', en: 'Hand of the King' },
        },
      ],
      // Log lengthened for #1831 with what both media hold by episode 1 and site
      // chapter 2. Show: season 1 episode 1 (GOT101): the deserter brought to
      // Eddard, his sons and ward with him, Bran’s first execution, the
      // beheading, “the man who passes the sentence should swing the sword”, the
      // direwolf with the stag antler in her throat, the pups he would kill out
      // of mercy, Jon’s five pups and the sigil, and “You will train them
      // yourselves”. Books: A Wiki of Ice and Fire, Chapter 1 (Bran I, site 2):
      // the deserter, Robb, Bran, Jon and Theon in the party, Bran’s first time,
      // the single stroke, the First Men’s custom, the shattered antler, killing
      // them first said to be best, and the pups to be raised by the children
      // themselves.
      log: {
        it: 'Eddard Stark è il signore di Grande Inverno. È stato catturato un disertore dei Guardiani della notte, ed Eddard parte per eseguire la sentenza di persona. Porta con sé i figli Robb e Bran, il figlio bastardo Jon Snow e il pupillo Theon Greyjoy. È la prima volta che Bran può assistere. Eddard decapita l’uomo con la sua spada. Poi spiega a Bran che chi pronuncia la sentenza deve anche brandire la spada. Sulla via del ritorno il gruppo trova una meta-lupa morta, con un pezzo di corno di cervo nella gola, e i suoi cuccioli. Sulle prime Eddard pensa che sia meglio ucciderli. Jon fa notare che sono cinque, uno per ciascuno dei figli legittimi di Eddard, e che il meta-lupo è il simbolo della loro casa. Eddard permette loro di tenerli, a condizione che siano i ragazzi ad allevarli.',
        en: 'Eddard Stark is the lord of Winterfell. A deserter from the Night’s Watch has been caught, and Eddard rides out to carry out the sentence himself. He takes his sons Robb and Bran, his bastard son Jon Snow and his ward Theon Greyjoy. It is the first time Bran is allowed to watch. Eddard beheads the man with his sword. Then he explains to Bran that the man who passes the sentence should swing the sword. On the way back the party finds a dead direwolf with a piece of antler in her throat, and her pups. At first Eddard thinks it better to kill them. Jon points out that there are five pups, one for each of Eddard’s trueborn children, and that the direwolf is the sigil of their house. Eddard lets them keep the pups, on condition that the children raise them themselves.',
      },
      status: [
        { episode: 1, chapter: 2, value: 'alive' },
        { episode: 7, chapter: 50, value: 'captured' },
        { episode: 9, chapter: 66, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 1,
          chapter: 2,
          factions: ['house-stark'],
          value: { it: 'Casa Stark', en: 'House Stark' },
        },
        {
          episode: 3,
          chapter: 21,
          factions: ['house-stark'],
          value: {
            it: 'Casa Stark, Concilio ristretto',
            en: 'House Stark, small council',
          },
        },
      ],
    },
    'catelyn-stark': {
      relationships: season1Relationships['catelyn-stark'],
      chronicle: season1Chronicles['catelyn-stark'],
      role: [
        {
          episode: 1,
          chapter: 3,
          value: { it: 'Signora di Grande Inverno', en: 'Lady of Winterfell' },
        },
        // Stage 5 (#1849), the books' alone. A Storm of Swords' epilogue
        // (chapter 225), where her status turns back to alive: the outlaws
        // of the Brotherhood hang Merrett Frey before her, and she nods to
        // condemn him (A Wiki of Ice and Fire, Epilogue). Episode 30, which
        // orders her return, only orders it.
        {
          episode: 30,
          chapter: 225,
          source: 'chapter',
          value: {
            it: 'Con i fuorilegge della Fratellanza senza vessilli',
            en: 'With the outlaws of the Brotherhood Without Banners',
          },
        },
        // Brienne VIII of A Feast for Crows (chapter 268): the outlaws bring
        // Brienne before Lady Stoneheart, who unhoods, speaks with a hand to
        // her throat and sentences her; Thoros tells Brienne that Lord Beric
        // gave his life for her and the Brotherhood is hers now (A Wiki of
        // Ice and Fire, Chapter 42). "No One" (58), which lists the
        // chapter, only orders it.
        {
          episode: 58,
          chapter: 268,
          source: 'chapter',
          value: {
            it: 'Chiamata Lady Stoneheart, a capo della Fratellanza senza vessilli',
            en: 'Called Lady Stoneheart, leader of the Brotherhood Without Banners',
          },
        },
      ],
      // Log lengthened for #1831 with what both media hold by episode 1 and site
      // chapter 3. Show: season 1 episode 1 (GOT101): the execution and the
      // pups, the godswood scene (Catelyn Stark page: “All these years and I
      // still feel like an outsider when I come here”), Jon Arryn’s death, his
      // place as a father to Eddard, Lysa his widow and Catelyn’s sister, and
      // the king riding north with the court. Books: A Wiki of Ice and Fire,
      // Chapter 2 (Catelyn I, site 3): Ned polishing Ice under the heart tree
      // after the execution, the godswood dark and unsettling to her, the
      // wolves’ names, Jon Arryn his foster father and her sister’s husband, and
      // the king coming with the queen and her Lannister brothers. Lysa and the
      // king are left unnamed: their gates are 5/35 and 1/5.
      log: {
        it: 'Catelyn è la moglie di lord Eddard Stark, la signora di Grande Inverno e la madre dei suoi cinque figli legittimi. Un giorno Eddard va a decapitare un disertore dei Guardiani della notte, e porta con sé il loro figlio Bran perché assista per la prima volta a un’esecuzione. I ragazzi tornano a casa con i cuccioli di una meta-lupa morta. Catelyn trova il marito nel parco degli dèi, mentre pulisce la spada sotto l’albero del cuore. Il parco degli dèi le sembra ancora un luogo estraneo. Gli porta una notizia: Jon Arryn, il Primo Cavaliere del Re, è morto. Per Eddard Jon Arryn era come un padre, e la sua vedova è la sorella di Catelyn. Il re sta venendo a nord, a Grande Inverno, e con lui vengono anche la regina e i suoi fratelli.',
        en: 'Catelyn is the wife of Lord Eddard Stark, the lady of Winterfell and the mother of his five trueborn children. One day Eddard rides out to behead a deserter from the Night’s Watch, and takes their son Bran to see a man executed for the first time. The children come home with the pups of a dead direwolf. Catelyn finds her husband in the godswood, where he is cleaning his sword beneath the heart tree. The godswood still feels foreign to her. She brings him news: Jon Arryn, the Hand of the King, has died. Jon Arryn was like a father to Eddard, and his widow is Catelyn’s sister. The king is riding north to Winterfell, and the queen and her brothers are coming with him.',
      },
      status: [
        { episode: 1, chapter: 3, value: 'alive' },
        // Held for freeing Jaime (#1725), split by medium. Robb orders her
        // kept under guard in "The Prince of Winterfell" (episode 18), the
        // episode that adapts Catelyn I (chapter 146), which only orders it.
        // The books first tell her confined to her father's rooms in Catelyn
        // I (chapter 146); episode 21, where she is still Robb's prisoner,
        // only orders it.
        { episode: 18, chapter: 146, source: 'episode', value: 'captured' },
        { episode: 21, chapter: 146, source: 'chapter', value: 'captured' },
        // Free again: in Catelyn II (chapter 158) she is brought to the hall
        // and Robb forgives her; the show has her among the mourners at her
        // father's funeral in "Walk of Punishment" (episode 23), the first
        // episode to show her free, which adapts the funeral of Catelyn IV
        // (chapter 179). Each other number only orders its step.
        { episode: 23, chapter: 158, source: 'chapter', value: 'alive' },
        { episode: 23, chapter: 179, source: 'episode', value: 'alive' },
        { episode: 29, chapter: 195, value: 'deceased' },
        { episode: 30, chapter: 225, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 1,
          chapter: 3,
          factions: ['house-stark'],
          value: { it: 'Casa Stark', en: 'House Stark' },
        },
        // Her birth house (owner, 2026-12-28, #2495), from House Tully's own
        // gate: "A Golden Crown" (episode 6) and Arya I (chapter 8), where the
        // faction opens as her family before her marriage.
        {
          episode: 6,
          chapter: 8,
          factions: ['house-stark', 'house-tully'],
          value: {
            it: 'Casa Stark, nata in Casa Tully',
            en: 'House Stark, born into House Tully',
          },
        },
        // Stage 5 (#1849), the books' alone: with the Brotherhood from the
        // epilogue (chapter 225), as her role. Her birth house stays (owner,
        // 2026-12-28, #2495): she is back among the living there, so she
        // rejoins House Tully, which her death at the Twins had ended.
        {
          episode: 30,
          chapter: 225,
          source: 'chapter',
          factions: ['house-tully'],
          value: {
            it: 'Fratellanza senza vessilli, nata in Casa Tully',
            en: 'Brotherhood Without Banners, born into House Tully',
          },
        },
      ],
    },
    'robb-stark': {
      relationships: season1Relationships['robb-stark'],
      chronicle: season1Chronicles['robb-stark'],
      role: [
        {
          episode: 1,
          chapter: 2,
          value: { it: 'Erede di Grande Inverno', en: 'Heir to Winterfell' },
        },
        {
          episode: 10,
          chapter: 72,
          value: { it: 'Re del Nord', en: 'King in the North' },
        },
      ],
      log: {
        it: 'Accompagna il padre all’esecuzione di un disertore. Al ritorno lui e Jon trovano una meta-lupa morta con i suoi cuccioli, e lui ne prende uno.',
        en: 'He rides with his father to the execution of a deserter. On the way back he and Jon find a dead direwolf with her pups, and he takes one.',
      },
      status: [
        { episode: 1, chapter: 2, value: 'alive' },
        { episode: 29, chapter: 195, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 1,
          chapter: 2,
          factions: ['house-stark'],
          value: { it: 'Casa Stark', en: 'House Stark' },
        },
      ],
    },
    'sansa-stark': {
      relationships: season1Relationships['sansa-stark'],
      chronicle: season1Chronicles['sansa-stark'],
      role: [
        {
          episode: 1,
          chapter: 5,
          value: {
            it: 'Figlia di lord Eddard Stark',
            en: 'Daughter of Lord Eddard Stark',
          },
        },
        // Stage 3 (#1634): wed to Tyrion at his father's command, in
        // "Second Sons" (episode 28) and Sansa III (chapter 172).
        {
          episode: 28,
          chapter: 172,
          value: {
            it: 'Moglie di Tyrion Lannister',
            en: 'Tyrion Lannister’s wife',
          },
        },
        // Stage 4 (#1749): Dontos gets her out of the city as the king dies,
        // and Petyr Baelish waits for her on his ship: "Breaker of Chains"
        // (episode 33) and Sansa V (chapter 205).
        {
          episode: 33,
          chapter: 205,
          value: {
            it: 'Fuggiasca sotto la protezione di Petyr Baelish',
            en: 'Fugitive under Petyr Baelish’s protection',
          },
        },
        // Petyr hides her under another name, split by medium. "First of
        // His Name" (episode 35): at the Bloody Gate he passes her off as his
        // niece, Alayne. Sansa VI (chapter 212): landed in the Fingers, he
        // names her Alayne Stone, his bastard daughter.
        {
          episode: 35,
          chapter: 212,
          source: 'episode',
          value: {
            it: 'Nascosta nella Valle come Alayne, nipote di Petyr Baelish',
            en: 'Hidden in the Vale as Alayne, Petyr Baelish’s niece',
          },
        },
        {
          episode: 35,
          chapter: 212,
          source: 'chapter',
          value: {
            it: 'Nascosta nella Valle come Alayne Stone, figlia bastarda di Petyr Baelish',
            en: 'Hidden in the Vale as Alayne Stone, Petyr Baelish’s bastard daughter',
          },
        },
        // Stage 5 (#1846): Petyr's plan for her, split by medium. The books':
        // in Alayne II of A Feast for Crows (chapter 267), at the Gates of
        // the Moon, Petyr gives her a marriage contract with Harrold
        // Hardyng, Lord Robert's heir, whose approval she must win before
        // they are betrothed (A Wiki of Ice and Fire, Chapter 41). "The Wars
        // To Come" (episode 41), the first episode that lists the chapter,
        // only orders it.
        {
          episode: 41,
          chapter: 267,
          source: 'chapter',
          value: {
            it: 'Nascosta nella Valle come Alayne Stone, destinata da Petyr Baelish a Harrold Hardyng',
            en: 'Hidden in the Vale as Alayne Stone, meant by Petyr Baelish for Harrold Hardyng',
          },
        },
        // The show's: past Moat Cailin he tells her she will marry Ramsay
        // Bolton, and the Boltons greet her at Winterfell in "High Sparrow"
        // (episode 43). The books' Boltons wed another girl in A Dance with
        // Dragons: Reek II (chapter 292), where Ramsay meets her, is the
        // chapter the episode page lists, and only orders this step.
        {
          episode: 43,
          chapter: 292,
          source: 'episode',
          value: {
            it: 'Portata a Grande Inverno per sposare Ramsay Bolton',
            en: 'Brought to Winterfell to marry Ramsay Bolton',
          },
        },
        // The show's alone: she weds Ramsay in the godswood of Winterfell in
        // "Unbowed, Unbent, Unbroken" (episode 46). The books' wedding is
        // another girl's, in The Prince of Winterfell (chapter 309), which
        // only orders it (#852).
        {
          episode: 46,
          chapter: 309,
          source: 'episode',
          value: { it: 'Moglie di Ramsay Bolton', en: 'Ramsay Bolton’s wife' },
        },
        // The show's alone: she and Theon jump from the walls of Winterfell
        // in "Mother's Mercy" (episode 50). The books' Theon jumps with
        // another girl in Theon I of A Dance with Dragons (chapter 323),
        // which only orders it.
        {
          episode: 50,
          chapter: 323,
          source: 'episode',
          value: {
            it: 'Saltata dalle mura di Grande Inverno con Theon Greyjoy',
            en: 'Leapt from the walls of Winterfell with Theon Greyjoy',
          },
        },
        // Stage 6 (#1949), the show's alone: Brienne of Tarth saves her and
        // Theon from the Bolton hunters and swears herself to Sansa in "The
        // Red Woman" (episode 51); she reaches Jon Snow at Castle Black in
        // "Book of the Stranger" (episode 54) and talks him into taking back
        // Winterfell; she enters Winterfell after the Boltons' defeat in
        // "Battle of the Bastards" (episode 59) (Game of Thrones Wiki, Sansa
        // Stark and the three episode pages). The books keep her in the Vale;
        // no chapter tells these, so chapter 344 orders them, except the
        // flight: "The Red Woman" lists Theon I (323) for it, which orders it
        // like her story there (#1974).
        {
          episode: 51,
          chapter: 323,
          source: 'episode',
          value: {
            it: 'Fuggita da Grande Inverno, sotto la protezione di Brienne di Tarth',
            en: 'Fled from Winterfell, under Brienne of Tarth’s protection',
          },
        },
        {
          episode: 54,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Con Jon Snow, decisa a riprendersi Grande Inverno',
            en: 'With Jon Snow, set on taking back Winterfell',
          },
        },
        {
          episode: 59,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Tornata a Grande Inverno dopo la sconfitta dei Bolton',
            en: 'Back at Winterfell after the Boltons’ defeat',
          },
        },
        // Stage 7 (#2550), the show's alone: Jon leaves her to rule the North
        // while he sails to Dragonstone, "Stormborn" (episode 62). Chapter
        // 344 only orders it.
        {
          episode: 62,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Alla guida del Nord in assenza di Jon Snow',
            en: 'Ruling the North while Jon Snow is away',
          },
        },
        // Stage 8 (#2633), the show's alone: Jon comes home to Winterfell, where
        // she welcomes Daenerys and keeps the stores, "Winterfell" (episode 68);
        // Theon asks for "Lady Stark" in "A Knight of the Seven Kingdoms" (69).
        // Chapter 344 only orders it.
        {
          episode: 68,
          chapter: 344,
          source: 'episode',
          value: { it: 'Signora di Grande Inverno', en: 'Lady of Winterfell' },
        },
        // Stage 8 (#2633), the show's alone: she declares the North independent in
        // the Dragonpit and is crowned at Winterfell, "The Iron Throne" (episode
        // 73). Chapter 344 only orders it.
        {
          episode: 73,
          chapter: 344,
          source: 'episode',
          value: { it: 'Regina del Nord', en: 'Queen in the North' },
        },
      ],
      log: {
        it: 'Accoglie il re nel cortile di Grande Inverno con il resto della famiglia. Il re propone a suo padre di darla in sposa al principe ereditario.',
        en: 'She greets the king in the yard of Winterfell with the rest of her family. The king proposes to her father that she marry the crown prince.',
      },
      status: [
        { episode: 1, chapter: 5, value: 'alive' },
        { episode: 8, chapter: 52, value: 'captured' },
        // Stage 4 (#1749): out of the queen's hands once she is aboard
        // Petyr's ship, "Breaker of Chains" (episode 33) and Sansa V
        // (chapter 205).
        { episode: 33, chapter: 205, value: 'alive' },
        // Stage 5 (#1870), show only: locked in her bedchamber since the
        // wedding, "The Gift" (episode 47), ordered at A Ghost in
        // Winterfell (318) like her story there.
        { episode: 47, chapter: 318, source: 'episode', value: 'captured' },
        // Stage 6 (#1985), show only: out of the Boltons' hands once Brienne
        // kills the men sent after her, in "The Red Woman" (episode 51), as
        // her role there; Theon I (323), which the episode lists for the
        // flight, orders it like her story there (#1974).
        { episode: 51, chapter: 323, source: 'episode', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 1,
          chapter: 5,
          factions: ['house-stark'],
          value: { it: 'Casa Stark', en: 'House Stark' },
        },
      ],
    },
    'arya-stark': {
      relationships: season1Relationships['arya-stark'],
      chronicle: season1Chronicles['arya-stark'],
      role: [
        {
          episode: 1,
          chapter: 5,
          value: {
            it: 'Figlia di lord Eddard Stark',
            en: 'Daughter of Lord Eddard Stark',
          },
        },
        // Stage 4 (#1750): she leaves the Hound and shows the iron coin to a
        // Braavosi captain, who takes her aboard for his home port: "The
        // Children" (episode 40) and Arya XIII (chapter 218).
        {
          episode: 40,
          chapter: 218,
          value: {
            it: 'Su una nave diretta a Braavos',
            en: 'On a ship bound for Braavos',
          },
        },
        // Stage 5 (#1844): the temple of the Many-Faced God takes her in:
        // "The House of Black and White" (episode 42), where Jaqen lets her
        // in, and Arya I of A Feast for Crows (chapter 232), where the old
        // priest asks if she is hungry.
        {
          episode: 42,
          chapter: 232,
          value: {
            it: 'Accolta in un tempio di Braavos',
            en: 'Taken in by a temple in Braavos',
          },
        },
        // Sent out of the temple under another name: "Hardhome" (episode
        // 48), where she sells shellfish as Lanna and reports back to the
        // temple, and Arya II (chapter 248), where the priest sends her to
        // the fishmonger's household and she chooses the name Cat.
        {
          episode: 48,
          chapter: 248,
          value: {
            it: 'Mandata fuori dal tempio sotto falso nome',
            en: 'Sent out of the temple under another name',
          },
        },
        // Struck blind in the temple: "Mother's Mercy" (episode 50) and Cat
        // of the Canals (chapter 260), the morning after the waif's warm
        // milk.
        {
          episode: 50,
          chapter: 260,
          value: {
            it: 'Resa cieca nel tempio di Braavos',
            en: 'Struck blind in the temple in Braavos',
          },
        },
        // Stage 6 (#1953). Her sight comes back after her training blind:
        // "Oathbreaker" (episode 53), where Jaqen gives her water from the
        // temple's well, and The Blind Girl (chapter 317), where she sees a
        // candle flame at the end of the chapter (A Wiki of Ice and Fire,
        // Chapter 45, Kindly man and Waif; Game of Thrones Wiki,
        // "Oathbreaker", which adapts it).
        {
          episode: 53,
          chapter: 317,
          value: {
            it: 'In addestramento nel tempio di Braavos, con la vista restituita',
            en: 'Training in the temple in Braavos, her sight given back',
          },
        },
        // The books alone: after her first killing, the poisoned coin for
        // the old man, the kindly man gives her an acolyte's robe, in The
        // Ugly Little Girl (chapter 336; A Wiki of Ice and Fire, Chapter 64,
        // Kindly man and Waif). "The Dance of Dragons" (episode 49), which
        // adapts the chapter for the old man, only orders it.
        {
          episode: 49,
          chapter: 336,
          source: 'chapter',
          value: {
            it: 'Accolita del tempio di Braavos',
            en: 'Acolyte of the temple in Braavos',
          },
        },
        // The show alone, ordered at chapter 344: the episode pages list no
        // Dance chapter for these scenes (Game of Thrones Wiki, Arya Stark
        // and each episode). Jaqen gives her the actress to kill in "The
        // Door" (55); she spares Lady Crane and leaves the temple with Needle
        // in "Blood of My Blood" (56).
        {
          episode: 55,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Mandata dal tempio di Braavos a uccidere un’attrice',
            en: 'Sent by the temple in Braavos to kill an actress',
          },
        },
        {
          episode: 56,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Fuggita dal tempio di Braavos dopo aver risparmiato l’attrice',
            en: 'Gone from the temple in Braavos after sparing the actress',
          },
        },
        // "No One" (58): she kills the waif, tells Jaqen who she is and says
        // she is going home. "The Winds of Winter" (60): at the Twins she
        // takes revenge on Lord Walder Frey for her mother and brother,
        // ordered at 344 with his death, which an earlier stage filed there.
        {
          episode: 58,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Di nuovo Arya Stark, diretta a casa',
            en: 'Arya Stark once more, bound for home',
          },
        },
        {
          episode: 60,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Tornata a Westeros per vendicare la sua famiglia',
            en: 'Back in Westeros, avenging her family',
          },
        },
        // Stage 7 (#2550), the show's alone: she comes home to Winterfell and
        // finds Sansa and Bran there, "The Spoils of War" (episode 64).
        // Chapter 344 only orders it.
        {
          episode: 64,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Tornata a Grande Inverno, con Sansa e Bran',
            en: 'Home at Winterfell, with Sansa and Bran',
          },
        },
        // Stage 8 (#2633), the show's alone: she kills the Night King in the
        // godswood, "The Long Night" (episode 70); she rides south after Cersei
        // with Sandor Clegane, "The Last of the Starks" (71); she leaves the burning
        // city alive, "The Bells" (72); she sails west of Westeros, "The Iron
        // Throne" (73). Chapter 344 only orders all four.
        {
          episode: 70,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Tornata a Grande Inverno, dove ha ucciso il Re della Notte',
            en: 'Home at Winterfell, where she killed the Night King',
          },
        },
        // Stage 8 (#2633), the show's alone, as above.
        {
          episode: 71,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Partita verso sud con Sandor Clegane per uccidere Cersei',
            en: 'Gone south with Sandor Clegane to kill Cersei',
          },
        },
        // Stage 8 (#2633), the show's alone, as above.
        {
          episode: 72,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Sopravvissuta all’incendio di Approdo del Re',
            en: 'Survivor of the burning of King’s Landing',
          },
        },
        // Stage 8 (#2633), the show's alone, as above.
        {
          episode: 73,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'In viaggio per mare a ovest di Westeros',
            en: 'Sailing west of Westeros',
          },
        },
      ],
      log: {
        it: 'Accoglie il re nel cortile di Grande Inverno con il resto della famiglia. Come i suoi fratelli, tiene uno dei cuccioli di meta-lupo.',
        en: 'She greets the king in the yard of Winterfell with the rest of her family. Like her brothers and sister, she keeps one of the direwolf pups.',
      },
      status: [
        { episode: 1, chapter: 5, value: 'alive' },
        // Taken by the Lannister soldiers after the fight at the holdfast in
        // "What Is Dead May Never Die" (episode 13), by Ser Gregor Clegane's
        // men in Arya V (chapter 93); she walks out of Harrenhal with Gendry
        // and Hot Pie in "The Prince of Winterfell" (episode 18) and Arya X
        // (chapter 138, #1465).
        { episode: 13, chapter: 93, value: 'captured' },
        { episode: 18, chapter: 138, value: 'alive' },
        // Stage 3 (#1636), split by medium. The books' outlaws take her in
        // Arya II (chapter 157) and hold her for ransom until the Hound
        // carries her off in Arya VIII (187). In the show Thoros says she is
        // no prisoner ("Walk of Punishment"), so its pin is the Hound's
        // kidnapping in "The Bear and the Maiden Fair" (episode 27); she is
        // still his captive at the end of season 3 (owner check: 22–25).
        { episode: 22, chapter: 157, source: 'chapter', value: 'captured' },
        { episode: 27, chapter: 187, source: 'episode', value: 'captured' },
        // Stage 4 (#1750): she rides away from the Hound, left dying, and
        // he holds her no longer. "The Children" (episode 40), after his
        // fight with Brienne; Arya XIII (chapter 218), after his wounds at
        // the inn at the crossroads.
        { episode: 40, chapter: 218, value: 'alive' },
      ],
      affiliation: [
        {
          episode: 1,
          chapter: 5,
          factions: ['house-stark'],
          value: { it: 'Casa Stark', en: 'House Stark' },
        },
      ],
    },
    'bran-stark': {
      relationships: season1Relationships['bran-stark'],
      chronicle: season1Chronicles['bran-stark'],
      role: [
        {
          episode: 1,
          chapter: 2,
          value: {
            it: 'Figlio di lord Eddard Stark',
            en: 'Son of Lord Eddard Stark',
          },
        },
        // He hears the lords and smallfolk of the North in Robb's place:
        // "The North Remembers" (episode 11) and Bran II (chapter 90).
        {
          episode: 11,
          chapter: 90,
          value: {
            it: 'Signore di Grande Inverno in assenza del fratello',
            en: 'Lord of Winterfell in his brother’s absence',
          },
        },
        // #1641. He heads north with the Reeds and Hodor: in "Dark Wings,
        // Dark Words" (episode 22) the Reeds find his party on its way to
        // the Wall and go on with it; in Bran VII of A Clash of Kings
        // (chapter 143) Osha takes Rickon one way and Bran goes north with
        // the Reeds, Hodor and Summer.
        {
          episode: 22,
          chapter: 143,
          value: {
            it: 'In viaggio verso nord con i Reed',
            en: 'On the road north with the Reeds',
          },
        },
        // He passes beyond the Wall at the Nightfort, shown the way by Sam:
        // "Mhysa" (episode 30) and Bran IV (chapter 200), past the book's
        // stage, which keeps its later chapter (#852).
        {
          episode: 30,
          chapter: 200,
          value: {
            it: 'Oltre la Barriera con i Reed',
            en: 'Beyond the Wall with the Reeds',
          },
        },
        // Stage 4 (#1752): a child of the forest leads him into the cave
        // where her people live, to the old man rooted in it: "The Children"
        // (episode 40) and Bran II of A Dance with Dragons (chapter 285).
        // #1986: the books' cave lies under a hill with a grove of
        // weirwoods, not one great tree as the show's, so the text names
        // neither (A Wiki of Ice and Fire, Cave of the three-eyed crow).
        {
          episode: 40,
          chapter: 285,
          value: {
            it: 'Nella grotta dei figli della foresta, oltre la Barriera',
            en: 'In the cave of the children of the forest, beyond the Wall',
          },
        },
        // #1951. He learns to look into the past through the weirwoods:
        // "Home" (episode 52), where the old man shows him young Ned at
        // Winterfell, and Bran III (chapter 306), where he sees his father
        // at the godswood's heart tree. "Home" lists Bran III among the
        // chapters it adapts (Game of Thrones Wiki, "Home"; A Wiki of Ice
        // and Fire, Chapter 34).
        {
          episode: 52,
          chapter: 306,
          value: {
            it: 'Allievo del veggente verde nella grotta oltre la Barriera',
            en: 'Pupil of the greenseer in the cave beyond the Wall',
          },
        },
        // #1951, the show's alone: the dead overrun the cave and Meera drags
        // him away on a sled in "The Door" (episode 55); his uncle Benjen
        // tells him he is now the Three-Eyed Raven in "Blood of My Blood"
        // (episode 56) (Game of Thrones Wiki, both episodes). The books keep
        // him in the cave; chapter 344 only orders both.
        {
          episode: 55,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'In fuga dalla grotta con Meera Reed, oltre la Barriera',
            en: 'Fleeing the cave with Meera Reed, beyond the Wall',
          },
        },
        {
          episode: 56,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Il nuovo Corvo con tre occhi, oltre la Barriera',
            en: 'The new Three-Eyed Raven, beyond the Wall',
          },
        },
        // Stage 7 (#2550), the show's alone: he and Meera reach the gate of
        // Castle Black, "Dragonstone" (episode 61), and Winterfell, "The
        // Queen's Justice" (episode 63). Chapter 344 only orders both.
        {
          episode: 61,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Il Corvo con tre occhi, giunto a Castello Nero con Meera Reed',
            en: 'The Three-Eyed Raven, come to Castle Black with Meera Reed',
          },
        },
        // Stage 7 (#2550), the show's alone, as above.
        {
          episode: 63,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Il Corvo con tre occhi, tornato a Grande Inverno',
            en: 'The Three-Eyed Raven, back at Winterfell',
          },
        },
        // Stage 8 (#2633), the show's alone: the lords in the Dragonpit choose him
        // king and hail him Bran the Broken, "The Iron Throne" (episode 73).
        // Chapter 344 only orders it.
        {
          episode: 73,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Bran lo Spezzato, re degli Andali e dei Primi Uomini',
            en: 'Bran the Broken, King of the Andals and the First Men',
          },
        },
      ],
      // Log lengthened for #1831 with what both media hold by episode 1 and site
      // chapter 2. Show: season 1 episode 1 (GOT101): Bran’s first execution,
      // Jon’s “don’t look away”, his praise, “the man who passes the sentence
      // should swing the sword”, the dead direwolf, Eddard meaning to kill the
      // pups out of mercy, Jon’s five pups for five trueborn children and the
      // condition that they raise them themselves. Books: A Wiki of Ice and
      // Fire, Chapter 1 (Bran I, site 2): the first time he may join, Jon
      // reminding him not to look away and complimenting him, the First Men’s
      // custom, the direwolf, Eddard first saying killing them would be best,
      // Jon’s count of the legitimate children, and the pups to be raised by the
      // children themselves.
      log: {
        it: 'Bran è uno dei figli minori di lord Eddard Stark di Grande Inverno. Un disertore dei Guardiani della notte deve essere decapitato, e per la prima volta il padre gli permette di andare a vedere l’esecuzione. Bran parte a cavallo con il padre, il fratello maggiore Robb, il fratellastro bastardo Jon Snow e il pupillo del padre, Theon Greyjoy. Jon gli dice di non distogliere lo sguardo, e Bran guarda il padre tagliare la testa all’uomo. Poi Jon loda Bran, e il padre spiega a Bran che chi pronuncia la sentenza deve anche brandire la spada. Sulla via di casa il gruppo trova una meta-lupa morta con i suoi cuccioli. Eddard pensa che sia meglio ucciderli, ma Jon gli ricorda che c’è un cucciolo per ciascuno dei suoi figli legittimi. Eddard permette loro di tenerli, a patto che li allevino da sé, e anche Bran ne ha uno.',
        en: 'Bran is one of the younger sons of Lord Eddard Stark of Winterfell. A deserter from the Night’s Watch is to be beheaded, and for the first time his father lets him come along to see the sentence carried out. Bran rides out with his father, his elder brother Robb, his bastard half-brother Jon Snow and his father’s ward Theon Greyjoy. Jon tells him not to look away, and Bran watches as his father takes the man’s head. Afterwards Jon praises him for it, and his father explains that the man who passes the sentence should swing the sword. On the way home the party finds a dead direwolf and her pups. Eddard thinks it better to kill them, but Jon reminds him that there is one pup for each of his trueborn children. Eddard lets them keep the pups, as long as they raise them themselves, and Bran gets one.',
      },
      status: [
        { episode: 1, chapter: 2, value: 'alive' },
        // The books' alone: Theon holds him in Winterfell from Bran VI
        // (chapter 120) until Theon IV (chapter 124) finds him gone. The
        // show has him yield and escape in the same episode, so episodes 16
        // and 17 only order the changes.
        { episode: 16, chapter: 120, source: 'chapter', value: 'captured' },
        { episode: 17, chapter: 124, source: 'chapter', value: 'alive' },
        // Stage 4 (#1752), the show's alone: the mutineers at Craster's
        // Keep take him, Hodor and the Reeds prisoner in "Oathkeeper"
        // (episode 34), and he gets away the night Jon's party storms the
        // keep in "First of His Name" (episode 35). The books never take
        // him there; Bran I of A Dance with Dragons (chapter 276), the
        // chapter those episodes adapt for the mutineers' end, only orders
        // the changes.
        { episode: 34, chapter: 276, source: 'episode', value: 'captured' },
        { episode: 35, chapter: 276, source: 'episode', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 1,
          chapter: 2,
          factions: ['house-stark'],
          value: { it: 'Casa Stark', en: 'House Stark' },
        },
      ],
    },
    'rickon-stark': {
      relationships: season1Relationships['rickon-stark'],
      chronicle: season1Chronicles['rickon-stark'],
      role: {
        it: 'Figlio di lord Eddard Stark',
        en: 'Son of Lord Eddard Stark',
      },
      log: {
        it: 'È il più piccolo dei figli Stark e tiene uno dei cuccioli di meta-lupo. Accoglie il re nel cortile di Grande Inverno con il resto della famiglia.',
        en: 'He is the youngest of the Stark children and keeps one of the direwolf pups. He greets the king in the yard of Winterfell with the rest of his family.',
      },
      status: [
        { episode: 1, chapter: 5, value: 'alive' },
        // As Bran's: held by Theon from Bran VI (chapter 120) to his escape
        // in Theon IV (chapter 124), the books' alone.
        { episode: 16, chapter: 120, source: 'chapter', value: 'captured' },
        { episode: 17, chapter: 124, source: 'chapter', value: 'alive' },
        // Stage 6 (#1949), the show's alone: Smalljon Umber brings him and
        // Osha to Ramsay at Winterfell as prisoners, with Shaggydog's head,
        // in "Oathbreaker" (episode 53) (Game of Thrones Wiki, Rickon Stark
        // and "Oathbreaker"). The books leave him on Skagos; chapter 344
        // orders it.
        { episode: 53, chapter: 344, source: 'episode', value: 'captured' },
        { episode: 59, chapter: 344, source: 'episode', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 1,
          chapter: 5,
          factions: ['house-stark'],
          value: { it: 'Casa Stark', en: 'House Stark' },
        },
      ],
    },
    'jon-snow': {
      relationships: season1Relationships['jon-snow'],
      chronicle: season1Chronicles['jon-snow'],
      role: [
        {
          episode: 1,
          chapter: 2,
          value: {
            it: 'Figlio bastardo di lord Eddard Stark',
            en: 'Lord Eddard Stark’s bastard son',
          },
        },
        {
          episode: 3,
          chapter: 20,
          value: {
            it: 'Recluta dei Guardiani della notte',
            en: 'Recruit of the Night’s Watch',
          },
        },
        {
          episode: 7,
          chapter: 49,
          value: {
            it: 'Confratello giurato dei Guardiani della notte, attendente del Lord Comandante',
            en: 'Sworn brother of the Night’s Watch, steward to the Lord Commander',
          },
        },
        // The show's alone: he leaves the Lord Commander's service to scout
        // the mountains with Qhorin Halfhand, and Samwell Tarly takes his
        // place, in "The Ghost of Harrenhal" (episode 15). In the books he
        // stays Mormont's steward, lent to Qhorin; chapter 117 only orders
        // it.
        {
          episode: 15,
          chapter: 117,
          source: 'episode',
          value: {
            it: 'Confratello giurato dei Guardiani della notte, in avanscoperta con Qhorin il Monco',
            en: 'Sworn brother of the Night’s Watch, ranging with Qhorin Halfhand',
          },
        },
        // On Qhorin Halfhand's orders he kills him, so that the wildlings
        // take him for a deserter: "Valar Morghulis" (episode 20) and Jon
        // VIII (chapter 142).
        {
          episode: 20,
          chapter: 142,
          value: {
            it: 'Confratello giurato dei Guardiani della notte, finto disertore tra i bruti',
            en: 'Sworn brother of the Night’s Watch, posing as a deserter among the wildlings',
          },
        },
        // He breaks away from the wildling raiders south of the Wall and
        // rides back to Castle Black: "Mhysa" (episode 30) and Jon VI of A
        // Storm of Swords (chapter 192), where Maester Aemon tends his
        // wound (#1638).
        {
          episode: 30,
          chapter: 192,
          value: {
            it: 'Confratello giurato dei Guardiani della notte, tornato a Castello Nero',
            en: 'Sworn brother of the Night’s Watch, back at Castle Black',
          },
        },
        // Stage 4 (#1752): the brothers choose him to lead the Watch after
        // Mormont, in Jon XII (chapter 223), where Mormont's raven settles
        // on his shoulder and he wins the vote. The show's choosing is "The
        // House of Black and White" (episode 42), past its stage, which
        // keeps its later episode (#852).
        {
          episode: 42,
          chapter: 223,
          value: {
            it: 'Lord Comandante dei Guardiani della notte',
            en: 'Lord Commander of the Night’s Watch',
          },
        },
        // Stage 6 (#1947), the show's alone: after hanging his murderers he
        // gives Edd his cloak and Castle Black and says his watch is ended,
        // in "Oathbreaker" (episode 53); the northern lords hail him King in
        // the North at Winterfell in "The Winds of Winter" (episode 60) (Game
        // of Thrones Wiki, both episode pages). The books leave him for dead
        // in Jon XIII; no chapter tells either, so chapter 344 orders both.
        {
          episode: 53,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Ex Lord Comandante dei Guardiani della notte',
            en: 'Former Lord Commander of the Night’s Watch',
          },
        },
        {
          episode: 60,
          chapter: 344,
          source: 'episode',
          value: { it: 'Re del Nord', en: 'King in the North' },
        },
        // Stage 8 (#2633), the show's alone: the lords rebuke him for bending the
        // knee to Daenerys although they named him King in the North, and Sam tells
        // him in the crypts that his father was Rhaegar Targaryen, "Winterfell"
        // (episode 68). Chapter 344 only orders it.
        {
          episode: 68,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Ex Re del Nord, venuto a sapere di essere figlio di Rhaegar Targaryen',
            en: 'Former King in the North, told he is Rhaegar Targaryen’s son',
          },
        },
        // Stage 8 (#2633), the show's alone: after he kills Daenerys, King Bran
        // sends him to the Night's Watch, and he rides beyond the Wall with
        // Tormund and the wildlings, "The Iron Throne" (episode 73). Chapter 344
        // only orders it.
        {
          episode: 73,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Di nuovo confratello dei Guardiani della notte, andato oltre la Barriera con il popolo libero',
            en: 'Brother of the Night’s Watch again, gone beyond the Wall with the free folk',
          },
        },
      ],
      // Log lengthened for #1831 with what both media hold by episode 1 and site
      // chapter 2. Show: season 1 episode 1 (GOT101): Jon’s praise for Bran, the
      // five pups for the five Stark children and the sigil (Quotes), the albino
      // runt Jon finds as they leave and Theon’s “That one’s yours, Snow”.
      // Books: A Wiki of Ice and Fire, Chapter 1 (Bran I, site 2): Jon reminding
      // Bran not to look away and complimenting him, Eddard first saying killing
      // them would be best, the sigil of House Stark, the sixth pup, an albino,
      // and Theon claiming it will die quicker.
      log: {
        it: 'Jon Snow è il figlio bastardo di lord Eddard Stark, cresciuto a Grande Inverno con i figli legittimi del padre. Parte a cavallo con il padre, i fratellastri Robb e Bran e il pupillo Theon Greyjoy per assistere alla decapitazione di un disertore dei Guardiani della notte. È la prima esecuzione di Bran, e Jon gli dice di non distogliere lo sguardo. Poi lo loda per aver guardato. Sulla via del ritorno il gruppo trova una meta-lupa morta con i suoi cuccioli. Eddard pensa che sia meglio ucciderli, ma Jon fa notare che sono cinque, uno per ciascuno dei figli legittimi di Eddard, e che il meta-lupo è il simbolo di Casa Stark. Eddard si lascia convincere. Mentre il gruppo riparte, Jon trova un sesto cucciolo, bianco. Theon lo deride, e Jon lo tiene per sé.',
        en: 'Jon Snow is the bastard son of Lord Eddard Stark, raised at Winterfell with his father’s trueborn children. He rides out with his father, his half-brothers Robb and Bran and the ward Theon Greyjoy to see a deserter from the Night’s Watch beheaded. It is Bran’s first execution, and Jon tells him not to look away. Afterwards he praises Bran for watching. On the way back the party finds a dead direwolf and her pups. Eddard thinks it best to kill them, but Jon points out that there are five pups, one for each of Eddard’s trueborn children, and that the direwolf is the sigil of House Stark. Eddard gives in. As the party is leaving, Jon finds a sixth pup, a white one. Theon mocks it, and Jon keeps it for himself.',
      },
      status: [
        { episode: 1, chapter: 2, value: 'alive' },
        // The show's alone: Ygritte leads him into a wildling ambush in "A
        // Man Without Honor" (episode 17), and the Lord of Bones cuts him
        // free in "Valar Morghulis" (episode 20). In the books he yields and
        // is accepted in the same chapter; chapters 127 and 142 only order
        // the changes.
        { episode: 17, chapter: 127, source: 'episode', value: 'captured' },
        { episode: 20, chapter: 142, source: 'episode', value: 'alive' },
        // Stage 4 (#1752), the books' alone: Janos Slynt and Alliser Thorne
        // reach Castle Black, call him a turncloak and have him thrown into
        // an ice cell in Jon IX (chapter 213); Slynt has him brought out to
        // treat with Mance Rayder, and kill him, in Jon X (chapter 217).
        // The show holds a hearing in "Two Swords" and lets him go, so
        // episodes 39 and 40, the battle and the parley, only order the
        // changes.
        { episode: 39, chapter: 213, source: 'chapter', value: 'imprisoned' },
        { episode: 40, chapter: 217, source: 'chapter', value: 'alive' },
        // Stabbed at Castle Black: dead in "Mother's Mercy" (episode 50), left
        // for dead in Jon XIII of A Dance with Dragons (owner, #1292). The
        // show alone brings him back, in "Home" (episode 52).
        { episode: 50, chapter: 341, source: 'episode', value: 'deceased' },
        {
          episode: 50,
          chapter: 341,
          source: 'chapter',
          value: 'presumed-dead',
        },
        { episode: 52, chapter: 344, source: 'episode', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 1,
          chapter: 2,
          factions: ['house-stark'],
          value: { it: 'Casa Stark', en: 'House Stark' },
        },
        {
          episode: 3,
          chapter: 20,
          factions: ['nights-watch'],
          value: { it: 'Guardiani della notte', en: 'Night’s Watch' },
        },
        // Stage 6 (#1947), the show's alone: he leaves the Watch in
        // "Oathbreaker" (episode 53) and raises the North for House Stark;
        // chapter 344 orders it, as it does his role. House Stark alone: a
        // parentage told later is never tagged (owner, 2026-12-28, #2495).
        {
          episode: 53,
          chapter: 344,
          source: 'episode',
          factions: ['house-stark'],
          value: { it: 'Casa Stark', en: 'House Stark' },
        },
        // Stage 7 (#2550), the show's alone: he calls Daenerys his queen and
        // agrees to bend the knee, "Beyond the Wall" (episode 66). Chapter
        // 344 only orders it. Its faction tags stay as they were: bending the
        // knee makes no House Targaryen membership (#2573).
        {
          episode: 66,
          chapter: 344,
          source: 'episode',
          factions: ['house-stark'],
          value: {
            it: 'Casa Stark, fedele a Daenerys Targaryen',
            en: 'House Stark, pledged to Daenerys Targaryen',
          },
        },
        // Stage 8 (#2659), the show's alone: King Bran sends him to the
        // Night's Watch, and he arrives at Castle Black and dons the black
        // cloak again, "The Iron Throne" (episode 73; Game of Thrones Wiki,
        // Jon Snow). Chapter 344 only orders it. The Night's Watch alone, as
        // at his first arrival (episode 3): joining the Watch ends his House
        // Stark membership, and the parentage told at 68 is never tagged
        // (#2495).
        {
          episode: 73,
          chapter: 344,
          source: 'episode',
          factions: ['nights-watch'],
          value: { it: 'Guardiani della notte', en: 'Night’s Watch' },
        },
      ],
    },
    'benjen-stark': {
      relationships: season1Relationships['benjen-stark'],
      chronicle: season1Chronicles['benjen-stark'],
      role: [
        {
          episode: 1,
          chapter: 6,
          value: {
            it: 'Ranger dei Guardiani della notte',
            en: 'Ranger of the Night’s Watch',
          },
        },
        // #1951, the show's alone: he saves Bran and Meera from the dead in
        // "Blood of My Blood" (episode 56) and tells them a White Walker
        // stabbed him and the children of the forest kept him from turning
        // (Game of Thrones Wiki, Benjen Stark and "Blood of My Blood"). The
        // books never bring him back; chapter 344 only orders it.
        {
          episode: 56,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Ex ranger, salvato dai figli della foresta oltre la Barriera',
            en: 'Former ranger, saved by the children of the forest beyond the Wall',
          },
        },
      ],
      log: {
        it: 'Scende dalla Barriera a Grande Inverno durante la visita del re. Al banchetto parla con Jon, che gli chiede di portarlo con sé sulla Barriera.',
        en: 'He comes down from the Wall to Winterfell during the king’s visit. At the feast he talks with Jon, who asks to go back to the Wall with him.',
      },
      status: [
        { episode: 1, chapter: 6, value: 'alive' },
        // Show: his horse comes back without him. Books: Yoren tells Robb
        // and Bran he is missing, in Bran IV (#1361).
        { episode: 7, chapter: 25, value: 'missing' },
        { episode: 56, chapter: 344, source: 'episode', value: 'alive' },
        { episode: 66, chapter: 344, source: 'episode', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 1,
          chapter: 6,
          factions: ['nights-watch', 'house-stark'],
          value: {
            it: 'Guardiani della notte, nato in Casa Stark',
            en: 'Night’s Watch, born into House Stark',
          },
        },
      ],
    },
    'grey-wind': {
      relationships: season1Relationships['grey-wind'],
      chronicle: season1Chronicles['grey-wind'],
      role: { it: 'Meta-lupo di Robb Stark', en: 'Robb Stark’s direwolf' },
      log: {
        it: 'È uno dei cuccioli trovati accanto alla madre morta, sulla via del ritorno a Grande Inverno. Lo prende Robb.',
        en: 'He is one of the pups found beside their dead mother on the way back to Winterfell. Robb takes him.',
      },
      status: [
        { episode: 8, chapter: 11, value: 'alive' },
        { episode: 29, chapter: 198, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 8,
          chapter: 11,
          value: { it: 'Casa Stark', en: 'House Stark' },
        },
      ],
    },
    'lady-direwolf': {
      relationships: season1Relationships['lady-direwolf'],
      chronicle: season1Chronicles['lady-direwolf'],
      role: { it: 'Meta-lupa di Sansa Stark', en: 'Sansa Stark’s direwolf' },
      log: {
        it: 'È una dei cuccioli trovati accanto alla madre morta, sulla via del ritorno a Grande Inverno. La prende Sansa.',
        en: 'She is one of the pups found beside their dead mother on the way back to Winterfell. Sansa takes her.',
      },
      status: [
        { episode: 1, chapter: 16, value: 'alive' },
        { episode: 2, chapter: 17, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 1,
          chapter: 16,
          value: { it: 'Casa Stark', en: 'House Stark' },
        },
      ],
    },
    'nymeria': {
      relationships: season1Relationships.nymeria,
      chronicle: season1Chronicles.nymeria,
      role: [
        {
          episode: 2,
          chapter: 8,
          value: { it: 'Meta-lupa di Arya Stark', en: 'Arya Stark’s direwolf' },
        },
        // Stage 7 (#2550), the show's alone: Arya meets her in the riverlands
        // at the head of a wolf pack, and she goes back to it, "Stormborn"
        // (episode 62). Chapter 344 only orders it.
        {
          episode: 62,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Meta-lupa di Arya Stark, a capo di un branco di lupi',
            en: 'Arya Stark’s direwolf, at the head of a wolf pack',
          },
        },
      ],
      log: {
        it: 'È una dei cuccioli trovati accanto alla madre morta, sulla via del ritorno a Grande Inverno. La prende Arya.',
        en: 'She is one of the pups found beside their dead mother on the way back to Winterfell. Arya takes her.',
      },
      status: [{ episode: 2, chapter: 8, value: 'alive' }],
      affiliation: [
        {
          episode: 2,
          chapter: 8,
          value: { it: 'Casa Stark', en: 'House Stark' },
        },
      ],
    },
    'summer-direwolf': {
      relationships: season1Relationships['summer-direwolf'],
      chronicle: season1Chronicles['summer-direwolf'],
      role: { it: 'Meta-lupo di Bran Stark', en: 'Bran Stark’s direwolf' },
      log: {
        it: 'È uno dei cuccioli trovati accanto alla madre morta, sulla via del ritorno a Grande Inverno. Lo prende Bran.',
        en: 'He is one of the pups found beside their dead mother on the way back to Winterfell. Bran takes him.',
      },
      status: [
        { episode: 4, chapter: 18, value: 'alive' },
        { episode: 55, chapter: 344, source: 'episode', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 4,
          chapter: 18,
          value: { it: 'Casa Stark', en: 'House Stark' },
        },
      ],
    },
    'shaggydog': {
      relationships: season1Relationships.shaggydog,
      chronicle: season1Chronicles.shaggydog,
      role: { it: 'Meta-lupo di Rickon Stark', en: 'Rickon Stark’s direwolf' },
      log: {
        it: 'È uno dei cuccioli trovati accanto alla madre morta, sulla via del ritorno a Grande Inverno. Va a Rickon, il più piccolo dei fratelli.',
        en: 'He is one of the pups found beside their dead mother on the way back to Winterfell. He goes to Rickon, the youngest of the children.',
      },
      status: [
        { episode: 10, chapter: 25, value: 'alive' },
        { episode: 53, chapter: 344, source: 'episode', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 10,
          chapter: 25,
          value: { it: 'Casa Stark', en: 'House Stark' },
        },
      ],
    },
    'ghost-direwolf': {
      relationships: season1Relationships['ghost-direwolf'],
      chronicle: season1Chronicles['ghost-direwolf'],
      role: { it: 'Meta-lupo di Jon Snow', en: 'Jon Snow’s direwolf' },
      log: {
        it: 'È il sesto cucciolo della cucciolata, tutto bianco, trovato da Jon in disparte dagli altri. Jon lo tiene per sé.',
        en: 'He is the sixth pup of the litter, all white, found by Jon apart from the others. Jon keeps him for himself.',
      },
      status: [
        { episode: 4, chapter: 6, value: 'alive' },
        // The mutineers at Craster's Keep cage him in "Oathkeeper"
        // (episode 34), and he gets free and kills Rast in "First of His
        // Name" (episode 35). The show's alone; Jon XII (chapter 223), which
        // episode 35 lists for his return to Jon, only orders them.
        { episode: 34, chapter: 223, source: 'episode', value: 'captured' },
        { episode: 35, chapter: 223, source: 'episode', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 4,
          chapter: 6,
          value: { it: 'Casa Stark', en: 'House Stark' },
        },
      ],
    },
    'theon-greyjoy': {
      relationships: season1Relationships['theon-greyjoy'],
      chronicle: season1Chronicles['theon-greyjoy'],
      role: [
        {
          episode: 1,
          chapter: 2,
          value: { it: 'Pupillo di Eddard Stark', en: 'Eddard Stark’s ward' },
        },
        // Robb sends him to his father with the offer of an alliance: "The
        // North Remembers" (episode 11) and Catelyn I (chapter 81).
        {
          episode: 11,
          chapter: 81,
          value: {
            it: 'Inviato di Robb Stark alle Isole di Ferro',
            en: 'Robb Stark’s envoy to the Iron Islands',
          },
        },
        // He takes Winterfell and has himself called its prince: "The Old
        // Gods and the New" (episode 16) and Bran VI (chapter 120).
        {
          episode: 16,
          chapter: 120,
          value: {
            it: 'Principe di Grande Inverno',
            en: 'Prince of Winterfell',
          },
        },
        // #1641. Both media tell, at the stage's end, who holds him and
        // where. "Mhysa" (episode 30): Roose tells Walder Frey that the
        // ironborn handed Theon to Ramsay, and Yara means to sail for the
        // Dreadfort to bring him home. Catelyn VI of A Storm of Swords
        // (chapter 193): Roose tells Robb that Ramsay holds Theon at the
        // Dreadfort and shows him a strip of his skin. The show's torture
        // and gelding are told in the books only in A Dance with Dragons, so
        // neither is filed here; the name Reek is his epithet (#1753).
        {
          episode: 30,
          chapter: 193,
          value: {
            it: 'Prigioniero di Ramsay Snow a Forte Terrore',
            en: 'Ramsay Snow’s prisoner at the Dreadfort',
          },
        },
        // Stage 4 (#1753): Ramsay sends him to the ironborn holding Moat
        // Cailin as Theon Greyjoy, to offer them terms, and the garrison
        // surrenders, in "The Mountain and the Viper" (episode 38) and Reek
        // II of A Dance with Dragons (chapter 292), past the stage (#852).
        {
          episode: 38,
          chapter: 292,
          value: {
            it: 'Inviato di Ramsay agli uomini di ferro di Moat Cailin',
            en: 'Ramsay’s envoy to the ironborn at Moat Cailin',
          },
        },
        // Stage 5 (#1846): Ramsay's servant at Winterfell. In "High Sparrow"
        // (episode 43) he serves the Boltons' table there; the books bring
        // him to Winterfell for Ramsay's wedding in The Prince of Winterfell
        // of A Dance with Dragons (chapter 309), a later threshold kept
        // (#852).
        {
          episode: 43,
          chapter: 309,
          value: {
            it: 'Servo di Ramsay a Grande Inverno',
            en: 'Ramsay’s servant at Winterfell',
          },
        },
        // He jumps from the walls of Winterfell with Ramsay's wife: Sansa in
        // "Mother's Mercy" (episode 50), another girl in Theon I of A Dance
        // with Dragons (chapter 323), a later threshold kept (#852). Where
        // they land is the next season's and the next book's, so his status
        // stays as it is.
        {
          episode: 50,
          chapter: 323,
          value: {
            it: 'Saltato dalle mura di Grande Inverno con la moglie di Ramsay',
            en: 'Leapt from the walls of Winterfell with Ramsay’s wife',
          },
        },
        // Stage 6 (#1949), books only: Tycho Nestoris's party, come by way
        // of Winterfell, brings him and the girl he leapt with to Stannis
        // Baratheon's camp at the crofters' village in The Sacrifice
        // (chapter 334), where Asha does not know him until he names
        // himself (A Wiki of Ice and Fire, Chapter 62). "Book of the
        // Stranger" (54), the first episode to list the chapter, orders it.
        // His show side past episode 53 is the Iron Islands group's.
        {
          episode: 54,
          chapter: 334,
          source: 'chapter',
          value: {
            it: 'Fuggito da Grande Inverno, portato al campo di Stannis Baratheon',
            en: 'Escaped from Winterfell, brought to Stannis Baratheon’s camp',
          },
        },
        // Stage 6 (#1959), the show's alone: he parts from Sansa to go home in
        // "Home" (episode 52), reaches Pyke and backs his sister for the throne
        // in "Book of the Stranger" (54), and flees with her after the
        // kingsmoot in "The Door" (55) (Game of Thrones Wiki, the three
        // episodes). "Home" lists Theon I (323), where Theon tells Ramsay's
        // bride she will be taken to Jon, so 323 orders the first like his
        // story there (#1974); The Sacrifice (334) and The Wayward Bride (298),
        // which episodes 54 and 55 list, order the others.
        {
          episode: 52,
          chapter: 323,
          source: 'episode',
          value: {
            it: 'In viaggio verso casa, alle Isole di Ferro',
            en: 'On his way home to the Iron Islands',
          },
        },
        {
          episode: 54,
          chapter: 334,
          source: 'episode',
          value: {
            it: 'Tornato a Pyke, sostiene la sorella nella successione al padre',
            en: 'Back at Pyke, backing his sister to succeed their father',
          },
        },
        {
          episode: 55,
          chapter: 298,
          source: 'episode',
          value: {
            it: 'Fuggito dalle Isole di Ferro con la sorella',
            en: 'Fled from the Iron Islands with his sister',
          },
        },
        // #1955: the show alone. In "The Broken Man" (57) he and his sister
        // stop over in Volantis with the Iron Fleet, and she tells him she
        // means to take it to Meereen and Daenerys before Euron does,
        // ordered at The Iron Suitor (Chapter 56, site 328), which the
        // episode lists. In "Battle of the Bastards" (59) the two offer
        // Daenerys their ships in Meereen, and she agrees to back his
        // sister's claim on terms; no Dance chapter tells it, so 344 orders
        // it (Game of Thrones Wiki, the two episodes and Theon Greyjoy).
        {
          episode: 57,
          chapter: 328,
          source: 'episode',
          value: {
            it: 'Al fianco della sorella, diretto a Meereen con la Flotta di Ferro',
            en: 'At his sister’s side, bound for Meereen with the Iron Fleet',
          },
        },
        {
          episode: 59,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Al fianco della sorella, alleato di Daenerys Targaryen',
            en: 'At his sister’s side, allied with Daenerys Targaryen',
          },
        },
        // Stage 7 (#2550), the show's alone: he jumps overboard when Euron
        // takes his sister's ship, "Stormborn" (episode 62), and wins back
        // her men to go and save her, "The Dragon and the Wolf" (episode 67).
        // Chapter 344 only orders both.
        {
          episode: 62,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Sopravvissuto all’attacco di Euron alla flotta della sorella',
            en: 'Survivor of Euron’s attack on his sister’s fleet',
          },
        },
        // Stage 7 (#2550), the show's alone, as above.
        {
          episode: 67,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'A capo degli uomini di ferro superstiti della sorella, deciso a salvarla',
            en: 'At the head of his sister’s surviving ironborn, set on saving her',
          },
        },
        // Stage 8 (#2633), the show's alone: he frees his sister from Euron's ship
        // and she lets him go to help the Starks defend Winterfell, "Winterfell"
        // (episode 68); he reaches it and asks to fight, "A Knight of the Seven
        // Kingdoms" (episode 69). Chapter 344 only orders both.
        {
          episode: 68,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Salvatore della sorella, diretto a Grande Inverno',
            en: 'His sister’s rescuer, bound for Winterfell',
          },
        },
        // Stage 8 (#2633), the show's alone, as above.
        {
          episode: 69,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Tornato a Grande Inverno a combattere per gli Stark',
            en: 'Come back to Winterfell to fight for the Starks',
          },
        },
      ],
      // Stage 4 (#1753): the name his captor gives him. In "Mhysa" (episode
      // 30) Ramsay tells him he smells and gives him the name, and beats him
      // until he says it (Game of Thrones Wiki, the episode). The books
      // tell it in Reek I of A Dance with Dragons (chapter 284), past the
      // stage (#852), as the Dreadfort's visit does.
      epithet: [
        { episode: 30, chapter: 284, value: { it: 'Reek', en: 'Reek' } },
      ],
      log: {
        it: 'Accompagna Lord Stark all’esecuzione di un disertore dei Guardiani della notte. Al ritorno è con i ragazzi quando trovano una lupa morta e i suoi cuccioli, e vorrebbe ucciderli.',
        en: 'He rides with Lord Stark to the execution of a deserter from the Night’s Watch. On the way back he is with the boys when they find a dead direwolf and her pups, and he wants to kill the pups.',
      },
      status: [
        { episode: 1, chapter: 2, value: 'alive' },
        // His own men knock him out and hand him to the Boltons besieging
        // Winterfell: "Valar Morghulis" (episode 20). In Theon VI the
        // Bastard of Bolton strikes him down in the sack, and the books
        // leave his fate open past the stage; chapter 140 only orders it.
        { episode: 20, chapter: 140, source: 'episode', value: 'captured' },
        // #1641. The books' reader learns he lives, held at the Dreadfort,
        // in Catelyn VI (chapter 193), at the role's pin; the show has had
        // him captive since episode 20, so episode 30 only orders it.
        { episode: 30, chapter: 193, source: 'chapter', value: 'captured' },
        // Stage 6 (#1949), the show's alone: Brienne of Tarth saves him and
        // Sansa from the Bolton hunters in "The Red Woman" (episode 51),
        // which adapts Theon I (323) and orders it (Game of Thrones Wiki,
        // "The Red Woman").
        { episode: 51, chapter: 323, source: 'episode', value: 'alive' },
        // Stage 6 (#1949), books only: Theon I (323) ends in the leap; he is
        // next seen alive, out of Ramsay's hands, in The Sacrifice (chapter
        // 334), ordered at 54 like his role.
        { episode: 54, chapter: 334, source: 'chapter', value: 'alive' },
        { episode: 70, chapter: 344, source: 'episode', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 1,
          chapter: 2,
          factions: ['house-greyjoy'],
          value: {
            it: 'Casa Greyjoy, pupillo di Casa Stark',
            en: 'House Greyjoy, ward of House Stark',
          },
        },
        // He chooses his father's side against the Starks: baptised in the
        // Drowned God's faith in "What Is Dead May Never Die" (episode 13),
        // and given his part in Balon's war in Theon II (chapter 98).
        {
          episode: 13,
          chapter: 98,
          factions: ['house-greyjoy'],
          value: { it: 'Casa Greyjoy', en: 'House Greyjoy' },
        },
      ],
    },
    'luwin': {
      relationships: season1Relationships.luwin,
      chronicle: season1Chronicles.luwin,
      role: { it: 'Maestro di Grande Inverno', en: 'Maester of Winterfell' },
      log: {
        it: 'Serve la Casa Stark come consigliere e guaritore. Porta a Lord Stark e alla moglie una lettera segreta della sorella di lei. Consiglia a Lord Stark di accettare l’offerta del re.',
        en: 'He serves House Stark as counsellor and healer. He brings Lord Stark and his wife a secret letter from her sister. He advises Lord Stark to accept the king’s offer.',
      },
      status: [
        { episode: 1, chapter: 7, value: 'alive' },
        { episode: 20, chapter: 143, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 1,
          chapter: 7,
          factions: ['house-stark'],
          value: { it: 'Casa Stark', en: 'House Stark' },
        },
      ],
    },
    'rodrik-cassel': {
      relationships: season1Relationships['rodrik-cassel'],
      chronicle: season1Chronicles['rodrik-cassel'],
      role: [
        {
          episode: 1,
          chapter: 8,
          value: {
            it: 'Maestro d’armi di Grande Inverno',
            en: 'Master-at-arms of Winterfell',
          },
        },
        {
          episode: 8,
          chapter: 56,
          source: 'chapter',
          value: {
            it: 'Castellano di Grande Inverno',
            en: 'Castellan of Winterfell',
          },
        },
      ],
      log: {
        it: 'Addestra alle armi i ragazzi di Grande Inverno. È uno dei cavalieri al servizio di Lord Stark.',
        en: 'He trains the boys of Winterfell at arms. He is one of the knights who serve Lord Stark.',
      },
      status: [
        { episode: 1, chapter: 8, value: 'alive' },
        { episode: 16, chapter: 140, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 1,
          chapter: 8,
          factions: ['house-stark'],
          value: { it: 'Casa Stark', en: 'House Stark' },
        },
      ],
    },
    'old-nan': {
      relationships: season1Relationships['old-nan'],
      chronicle: season1Chronicles['old-nan'],
      role: { it: 'Servitrice di Grande Inverno', en: 'Servant at Winterfell' },
      log: {
        it: 'Fa parte della servitù degli Stark da molto tempo. I ragazzi di Grande Inverno conoscono le sue storie sull’inverno e su ciò che vive oltre la Barriera.',
        en: 'She has served in the Stark household for a long time. The children of Winterfell know her stories of winter and of what lives beyond the Wall.',
      },
      status: [{ episode: 3, chapter: 15, value: 'alive' }],
      affiliation: [
        {
          episode: 3,
          chapter: 15,
          factions: ['house-stark'],
          value: { it: 'Casa Stark', en: 'House Stark' },
        },
      ],
    },
    'hodor': {
      relationships: season1Relationships.hodor,
      chronicle: season1Chronicles.hodor,
      role: [
        {
          episode: 4,
          chapter: 25,
          value: {
            it: 'Servitore di Grande Inverno',
            en: 'Servant at Winterfell',
          },
        },
        // #1986: he slips out of Winterfell with the boys and Osha, at her
        // own step: "The Old Gods and the New" (episode 16) and Theon IV of
        // A Clash of Kings (chapter 124).
        {
          episode: 16,
          chapter: 124,
          value: {
            it: 'In fuga con Bran e Rickon Stark',
            en: 'On the run with Bran and Rickon Stark',
          },
        },
        // #1986: he carries Bran north, at Bran's own step: "Dark Wings,
        // Dark Words" (episode 22) and Bran VII (chapter 143).
        {
          episode: 22,
          chapter: 143,
          value: {
            it: 'In viaggio verso nord con Bran Stark',
            en: 'On the road north with Bran Stark',
          },
        },
        // #1986: he passes the Wall with Bran, at Bran's own step: "Mhysa"
        // (episode 30) and Bran IV of A Storm of Swords (chapter 200).
        {
          episode: 30,
          chapter: 200,
          value: {
            it: 'Oltre la Barriera con Bran Stark',
            en: 'Beyond the Wall with Bran Stark',
          },
        },
        // #1986: "The Children" (episode 40), where he carries Bran to the
        // old man in the roots, and Bran II of A Dance with Dragons (chapter
        // 285), where he fights the dead with Bran in his mind and goes down
        // into the cave (Game of Thrones Wiki, "The Children"; A Wiki of Ice
        // and Fire, Hodor). The books leave him there.
        {
          episode: 40,
          chapter: 285,
          value: {
            it: 'Con Bran Stark nella grotta dei figli della foresta, oltre la Barriera',
            en: 'With Bran Stark in the cave of the children of the forest, beyond the Wall',
          },
        },
      ],
      log: {
        it: 'È altissimo e forte, ma semplice, e l’unica parola che dice è “Hodor”. Porta in braccio Bran, che non può camminare, fino alla sala grande per incontrare Tyrion Lannister.',
        en: 'He is very tall and strong but simple, and the only word he says is “Hodor”. He carries Bran, who cannot walk, down to the great hall to meet Tyrion Lannister.',
      },
      status: [
        { episode: 4, chapter: 25, value: 'alive' },
        // Stage 4 (#1752), the show's alone: held with Bran by the
        // mutineers at Craster's Keep from "Oathkeeper" (episode 34) to
        // "First of His Name" (episode 35), as Bran's steps; Bran I of A
        // Dance with Dragons (chapter 276) only orders them.
        { episode: 34, chapter: 276, source: 'episode', value: 'captured' },
        { episode: 35, chapter: 276, source: 'episode', value: 'alive' },
        { episode: 55, chapter: 344, source: 'episode', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 4,
          chapter: 25,
          factions: ['house-stark'],
          value: { it: 'Casa Stark', en: 'House Stark' },
        },
      ],
    },
    'osha': {
      relationships: season1Relationships.osha,
      chronicle: season1Chronicles.osha,
      role: [
        {
          episode: 6,
          chapter: 38,
          value: { it: 'Donna dei Bruti', en: 'Wildling' },
        },
        {
          episode: 7,
          chapter: 54,
          value: {
            it: 'Prigioniera al lavoro a Grande Inverno',
            en: 'Captive servant at Winterfell',
          },
        },
        // She slips out of Winterfell with Bran, Rickon and Hodor while
        // Theon holds it: "The Old Gods and the New" (episode 16) and Theon
        // IV (chapter 124).
        {
          episode: 16,
          chapter: 124,
          value: {
            it: 'In fuga con Bran e Rickon Stark',
            en: 'On the run with Bran and Rickon Stark',
          },
        },
        // #1641. She parts from Bran and takes Rickon away: in "The Rains
        // of Castamere" (episode 29) Bran sends them to the Umbers; in Bran
        // VII of A Clash of Kings (chapter 143) Luwin tells her to part the
        // boys and she leaves with Rickon. Where they go differs by medium,
        // so the role does not say.
        {
          episode: 29,
          chapter: 143,
          value: {
            it: 'In fuga con Rickon Stark',
            en: 'On the run with Rickon Stark',
          },
        },
        // The show alone: handed to Ramsay with Rickon in "Oathbreaker"
        // (episode 53), with her status. Chapter 344 orders it.
        {
          episode: 53,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Prigioniera a Grande Inverno con Rickon Stark',
            en: 'Prisoner at Winterfell with Rickon Stark',
          },
        },
      ],
      log: {
        it: 'Con un gruppo di fuorilegge assale Bran mentre cavalca fuori da Grande Inverno. Quando i suoi compagni vengono uccisi, si arrende a Robb. Robb la porta al castello come prigioniera.',
        en: 'With a band of outlaws she attacks Bran while he rides outside Winterfell. When her companions are killed, she surrenders to Robb. Robb takes her back to the castle as a prisoner.',
      },
      status: [
        // Taken alive in the wolfswood in both media (#1361).
        { episode: 6, chapter: 38, value: 'captured' },
        // Free once she flees Winterfell with the boys, at the role's pin.
        { episode: 16, chapter: 124, value: 'alive' },
        // Stage 6 (#1949), the show's alone: Smalljon Umber hands her and
        // Rickon to Ramsay at Winterfell in "Oathbreaker" (episode 53) (Game
        // of Thrones Wiki, Osha and "Oathbreaker"). Chapter 344 orders it.
        { episode: 53, chapter: 344, source: 'episode', value: 'captured' },
        { episode: 54, chapter: 344, source: 'episode', value: 'deceased' },
      ],
      affiliation: [
        { episode: 6, chapter: 38, value: { it: 'Bruti', en: 'Wildlings' } },
        {
          episode: 7,
          chapter: 54,
          value: {
            it: 'Grande Inverno, prigioniera',
            en: 'Winterfell, captive',
          },
        },
        // Sworn to nobody, she now keeps the Stark boys: at the role's pin.
        {
          episode: 16,
          chapter: 124,
          factions: ['house-stark'],
          value: { it: 'Casa Stark', en: 'House Stark' },
        },
      ],
    },
    'mordane': {
      relationships: season1Relationships.mordane,
      chronicle: season1Chronicles.mordane,
      role: {
        it: 'Septa e istitutrice delle figlie degli Stark',
        en: 'Septa and tutor to the Stark girls',
      },
      log: {
        it: 'Insegna a Sansa e ad Arya il cucito e le buone maniere. Le segue nelle lezioni a Grande Inverno.',
        en: 'She teaches Sansa and Arya needlework and manners. She oversees their lessons at Winterfell.',
      },
      status: [
        { episode: 1, chapter: 8, value: 'alive' },
        { episode: 10, chapter: 68, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 1,
          chapter: 8,
          factions: ['house-stark'],
          value: { it: 'Casa Stark', en: 'House Stark' },
        },
      ],
    },
    'jory-cassel': {
      relationships: season1Relationships['jory-cassel'],
      chronicle: season1Chronicles['jory-cassel'],
      role: {
        it: 'Capitano della guardia di Casa Stark',
        en: 'Captain of the House Stark guard',
      },
      log: {
        it: 'Cavalca con Lord Stark all’esecuzione di un disertore. Al ritorno è con il gruppo che trova i cuccioli di metalupo nella neve.',
        en: 'He rides with Lord Stark to the execution of a deserter. On the way back he is with the party that finds the direwolf pups in the snow.',
      },
      status: [
        { episode: 1, chapter: 2, value: 'alive' },
        { episode: 5, chapter: 36, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 1,
          chapter: 2,
          factions: ['house-stark'],
          value: { it: 'Casa Stark', en: 'House Stark' },
        },
      ],
    },
    'jeor-mormont': {
      relationships: season1Relationships['jeor-mormont'],
      chronicle: season1Chronicles['jeor-mormont'],
      role: {
        it: 'Lord comandante dei Guardiani della notte',
        en: 'Lord Commander of the Night’s Watch',
      },
      // Log lengthened for #1831 with what both media hold by episode 3 and site
      // chapter 20. Show: “Lord Snow” (GOT103), At the Wall: Jeor watching the
      // recruits train under Thorne, the “thieves and runaways”, Benjen leaving
      // on a ranging, Tyrion at Castle Black and the Watch dangerously
      // undermanned. Books: the Ice and Fire Wiki’s Jon III (site 20): training
      // under Alliser Thorne, the recruits who rode up with Jon, Benjen gone on
      // a ranging a few days after Jon arrived, Tyrion at Castle Black, and the
      // Lord Commander sending for Jon; Catelyn I (site 3) has the Watch below a
      // thousand men.
      log: {
        it: 'Jeor Mormont è il Lord Comandante dei Guardiani della notte, l’ordine che sorveglia la Barriera, e lo guida da Castello Nero. È un uomo anziano e burbero. I Guardiani sono a corto di uomini, e molte delle nuove reclute sono criminali mandati alla Barriera. Le reclute si addestrano nel cortile del castello sotto ser Alliser Thorne. Tra loro c’è Jon Snow, il figlio bastardo di lord Eddard Stark di Grande Inverno, arrivato alla Barriera con lo zio Benjen Stark, un ranger dei Guardiani. Da allora Benjen ha lasciato Castello Nero per una perlustrazione. Con loro è venuto anche Tyrion Lannister, il fratello della regina, che voleva vedere la Barriera ed è ospite a Castello Nero.',
        en: 'Jeor Mormont is the Lord Commander of the Night’s Watch, the order that guards the Wall, and he commands it from Castle Black. He is a gruff old man. The Watch is short of men, and many of its new recruits are criminals sent to the Wall. They train in the castle yard under Ser Alliser Thorne. Among them is Jon Snow, the bastard son of Lord Eddard Stark of Winterfell, who came to the Wall with his uncle Benjen Stark, a ranger of the Watch. Benjen has since left Castle Black on a ranging. Tyrion Lannister, the queen’s brother, came north with them to see the Wall, and he is staying at Castle Black as a guest.',
      },
      status: [
        { episode: 3, chapter: 20, value: 'alive' },
        { episode: 24, chapter: 177, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 3,
          chapter: 20,
          factions: ['nights-watch'],
          value: { it: 'Guardiani della notte', en: 'Night’s Watch' },
        },
      ],
    },
    'aemon': {
      relationships: season1Relationships.aemon,
      chronicle: season1Chronicles.aemon,
      role: [
        {
          episode: 3,
          chapter: 22,
          value: {
            it: 'Maestro di Castello Nero',
            en: 'Maester of Castle Black',
          },
        },
        // Stage 5 (#1845), the books' alone: Jon sends him to Oldtown by sea
        // with Sam and Gilly in Samwell I of A Feast for Crows (chapter
        // 231). The show keeps him at Castle Black until he dies there in
        // "The Gift" (episode 47); episode 42, the first whose "In the
        // books" lists Samwell I, only orders it.
        {
          episode: 42,
          chapter: 231,
          source: 'chapter',
          value: {
            it: 'Maestro dei Guardiani della notte, mandato per mare a Vecchia Città',
            en: 'Maester of the Night’s Watch, sent to Oldtown by sea',
          },
        },
      ],
      log: {
        it: 'È molto anziano e cieco. Siede con il lord comandante quando a Tyrion Lannister viene chiesto di far sapere a corte che la Barriera ha bisogno di uomini.',
        en: 'He is very old and blind. He sits with the Lord Commander when Tyrion Lannister is asked to tell the court that the Wall needs men.',
      },
      status: [
        { episode: 3, chapter: 22, value: 'alive' },
        { episode: 47, chapter: 261, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 3,
          chapter: 22,
          factions: ['nights-watch'],
          value: { it: 'Guardiani della notte', en: 'Night’s Watch' },
        },
        // His birth house (owner, 2026-12-28, #2495), once he tells Jon who
        // he is: "Baelor" (episode 9) and Jon VIII (chapter 61), where he
        // reveals he is Aemon Targaryen, son of King Maekar (Game of Thrones
        // Wiki, "Baelor"; A Wiki of Ice and Fire, Chapter 60).
        {
          episode: 9,
          chapter: 61,
          factions: ['nights-watch', 'house-targaryen'],
          value: {
            it: 'Guardiani della notte, nato in Casa Targaryen',
            en: 'Night’s Watch, born into House Targaryen',
          },
        },
      ],
    },
    'samwell-tarly': {
      relationships: season1Relationships['samwell-tarly'],
      chronicle: season1Chronicles['samwell-tarly'],
      role: [
        {
          episode: 4,
          chapter: 27,
          value: {
            it: 'Recluta dei Guardiani della notte',
            en: 'Recruit of the Night’s Watch',
          },
        },
        {
          episode: 7,
          chapter: 49,
          value: {
            it: 'Attendente di maestro Aemon',
            en: 'Steward to Maester Aemon',
          },
        },
        // The books send him beyond the Wall in Maester Aemon's place, to
        // keep the ranging's ravens: Jon I (chapter 80). Episode 11 only
        // orders it.
        {
          episode: 11,
          chapter: 80,
          source: 'chapter',
          value: {
            it: 'Attendente che porta i corvi oltre la Barriera',
            en: 'Steward keeping the ravens beyond the Wall',
          },
        },
        // The show has him take Jon's place as the Lord Commander's steward
        // when Jon leaves with Qhorin Halfhand: "The Ghost of Harrenhal"
        // (episode 15). Chapter 117 only orders it.
        {
          episode: 15,
          chapter: 117,
          source: 'episode',
          value: {
            it: 'Attendente del lord comandante',
            en: 'Steward to the Lord Commander',
          },
        },
        // Stage 5 (#1845): bound for the Citadel to train as a maester.
        // "Mother's Mercy" (episode 50), where Sam asks Jon to send him to
        // Oldtown in Aemon's place and Jon lets him go with Gilly, and
        // Samwell I of A Feast for Crows (chapter 231), where Jon sends him
        // to the Citadel to replace Aemon, by sea with Gilly and the old
        // maester. He reaches the Citadel in Samwell V (271), the next step.
        {
          episode: 50,
          chapter: 231,
          value: {
            it: 'Confratello dei Guardiani della notte, diretto alla Cittadella per diventare maestro',
            en: 'Brother of the Night’s Watch, bound for the Citadel to train as a maester',
          },
        },
        // Stage 5 (#1845), the books' alone: he reaches the Citadel in
        // Samwell V (chapter 271), where Alleras takes him to Archmaester
        // Marwyn. No season-5 episode adapts the chapter, so the season's
        // last episode, 50, only orders it, as it does Alleras and Marwyn.
        // The show's own step is at 60, below.
        {
          episode: 50,
          chapter: 271,
          source: 'chapter',
          value: {
            it: 'Confratello dei Guardiani della notte, alla Cittadella per diventare maestro',
            en: 'Brother of the Night’s Watch, at the Citadel to train as a maester',
          },
        },
        // Stage 6 (#1961), the show's alone. His father lets Gilly and the
        // baby stay at Horn Hill and turns him out; he leaves by night with
        // them and the family sword, "Blood of My Blood" (episode 56). He is
        // let into the Citadel's library, "The Winds of Winter" (episode 60;
        // Game of Thrones Wiki, the two episodes). No Dance chapter tells
        // either, and Samwell V (271) comes before his step at 56, so
        // chapter 344 orders both.
        {
          episode: 56,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Confratello dei Guardiani della notte, diretto alla Cittadella con la spada del padre',
            en: 'Brother of the Night’s Watch, bound for the Citadel with his father’s sword',
          },
        },
        {
          episode: 60,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Confratello dei Guardiani della notte, ammesso alla biblioteca della Cittadella',
            en: 'Brother of the Night’s Watch, admitted to the Citadel’s library',
          },
        },
        // Stage 7 (#2550), the show's alone: he leaves the Citadel with
        // Gilly, "Eastwatch" (episode 65), and reaches Winterfell, "The
        // Dragon and the Wolf" (episode 67). Chapter 344 only orders both.
        {
          episode: 65,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Confratello dei Guardiani della notte, partito dalla Cittadella con Gilly',
            en: 'Brother of the Night’s Watch, gone from the Citadel with Gilly',
          },
        },
        // Stage 7 (#2550), the show's alone, as above.
        {
          episode: 67,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Confratello dei Guardiani della notte, giunto a Grande Inverno',
            en: 'Brother of the Night’s Watch, come to Winterfell',
          },
        },
        // Stage 8 (#2633), the show's alone: he votes for Bran in the Dragonpit
        // and comes to the small council as Grand Maester, "The Iron Throne"
        // (episode 73). Chapter 344 only orders it.
        {
          episode: 73,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Gran Maestro nel Concilio ristretto di re Bran',
            en: 'Grand Maester on King Bran’s small council',
          },
        },
      ],
      log: {
        it: 'Arriva a Castello Nero grasso, impacciato e incapace di combattere. Alliser Thorne lo umilia nel cortile, e Jon prende le sue difese. Racconta che è stato suo padre a mandarlo alla Barriera.',
        en: 'He arrives at Castle Black fat, clumsy and unable to fight. Alliser Thorne humiliates him in the yard, and Jon stands up for him. He says it was his father who sent him to the Wall.',
      },
      status: [{ episode: 4, chapter: 27, value: 'alive' }],
      affiliation: [
        {
          episode: 4,
          chapter: 27,
          factions: ['nights-watch'],
          value: { it: 'Guardiani della notte', en: 'Night’s Watch' },
        },
        // Stage 8 (#2659), the show's alone: see his role at 73. As Grand
        // Maester he serves King Bran, and the Game of Thrones Wiki (Samwell
        // Tarly) gives the Night's Watch as his former side, so his membership
        // ends here. Chapter 344 only orders it. His seat is the ranks page's
        // (#2660).
        {
          episode: 73,
          chapter: 344,
          source: 'episode',
          value: { it: 'Al servizio di re Bran', en: 'King Bran’s service' },
        },
      ],
    },
    'alliser-thorne': {
      relationships: season1Relationships['alliser-thorne'],
      chronicle: season1Chronicles['alliser-thorne'],
      role: [
        {
          episode: 3,
          chapter: 20,
          value: {
            it: 'Maestro d’armi di Castello Nero',
            en: 'Master-at-arms of Castle Black',
          },
        },
        // Stage 4 (#1752), the show's alone: back at the Wall, he leads
        // the Watch until a new Lord Commander is chosen. "Two Swords"
        // (episode 31) has him preside over Jon's hearing as acting Lord
        // Commander (synopsis), and in "Oathkeeper" (episode 34) Janos
        // Slynt tells him he cannot stay acting Lord Commander forever. In
        // the books he comes back with Slynt in Jon IX (chapter 213) and
        // holds no such post; that chapter only orders the step.
        {
          episode: 31,
          chapter: 213,
          source: 'episode',
          value: {
            it: 'Lord Comandante facente funzione dei Guardiani della notte',
            en: 'Acting Lord Commander of the Night’s Watch',
          },
        },
        // Stage 5 (#1845), the show's alone: the acting post ends when the
        // brothers choose Jon Lord Commander over him in "The House of Black
        // and White" (episode 42). Samwell V of A Storm of Swords (chapter
        // 222), whose choosing Jon's own step pins at 223, only orders it.
        {
          episode: 42,
          chapter: 223,
          source: 'episode',
          value: {
            it: 'Confratello dei Guardiani della notte',
            en: 'Brother of the Night’s Watch',
          },
        },
        // Stage 5 (#1845), the show's alone: Jon names him First Ranger in
        // "High Sparrow" (episode 43). Jon II of A Dance with Dragons
        // (chapter 279), which the episode adapts for that scene, only
        // orders it; the books never make him First Ranger.
        {
          episode: 43,
          chapter: 279,
          source: 'episode',
          value: {
            it: 'Primo Ranger dei Guardiani della notte',
            en: 'First Ranger of the Night’s Watch',
          },
        },
        // The show's alone: he leads the brothers who stab Jon in
        // "Mother's Mercy" (episode 50). In the books another brother leads
        // the attack in Jon XIII of A Dance with Dragons (chapter 341),
        // which only orders it.
        {
          episode: 50,
          chapter: 341,
          source: 'episode',
          value: {
            it: 'Capo dell’ammutinamento contro il Lord Comandante Jon Snow',
            en: 'Leader of the mutiny against Lord Commander Jon Snow',
          },
        },
        // #1984, the books' alone: in Jon VI of A Dance with Dragons (site
        // chapter 300) Jon sends him beyond the Wall with Dywen on a ranging
        // (A Wiki of Ice and Fire, Chapter 28), and in Jon VIII (311) Leathers
        // is master-at-arms. No season-6 episode lists the chapter, so 54, at
        // the same point of the stage, only orders it.
        {
          episode: 54,
          chapter: 300,
          source: 'chapter',
          value: {
            it: 'Confratello dei Guardiani della notte, mandato da Jon Snow in ricognizione oltre la Barriera',
            en: 'Brother of the Night’s Watch, sent ranging beyond the Wall by Jon Snow',
          },
        },
      ],
      log: {
        it: 'Addestra le reclute dei Guardiani della notte con disprezzo. Jon è il più abile di loro, e lui lo chiama “Lord Snow” per deriderlo.',
        en: 'He trains the recruits of the Night’s Watch with contempt. Jon is the most skilled of them, and he calls him “Lord Snow” to mock him.',
      },
      status: [
        { episode: 3, chapter: 20, value: 'alive' },
        // #1984, the show's alone: once Jon is back in "Home" (episode 52)
        // he, Olly and the officers who mutinied with him are led to the ice
        // cells (Game of Thrones Wiki, "Home"), until the hanging at 53.
        // Captured, not imprisoned: held without a sentence (#1973,
        // chronicle verifier). Jon XIII (341), which the episode page lists
        // for the giant at the gate, orders it.
        { episode: 52, chapter: 341, source: 'episode', value: 'captured' },
        { episode: 53, chapter: 344, source: 'episode', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 3,
          chapter: 20,
          factions: ['nights-watch'],
          value: { it: 'Guardiani della notte', en: 'Night’s Watch' },
        },
      ],
    },
    'yoren': {
      relationships: season1Relationships.yoren,
      chronicle: season1Chronicles.yoren,
      role: {
        it: 'Reclutatore dei Guardiani della notte',
        en: 'Recruiter for the Night’s Watch',
      },
      log: {
        it: 'Si unisce al gruppo diretto alla Barriera con Jon e suo zio. Porta con sé due condannati come nuove reclute.',
        en: 'He joins the party riding to the Wall with Jon and his uncle. He brings two convicts with him as new recruits.',
      },
      status: [
        { episode: 3, chapter: 14, value: 'alive' },
        // Killed by Amory Lorch's men in "What Is Dead May Never Die"
        // (episode 13). The books tell it in Arya V (chapter 93), where Arya
        // finds his body and buries him; in Arya IV (chapter 88) she only
        // loses sight of him in the fight.
        { episode: 13, chapter: 93, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 3,
          chapter: 14,
          factions: ['nights-watch'],
          value: { it: 'Guardiani della notte', en: 'Night’s Watch' },
        },
      ],
    },
    'cersei-lannister': {
      relationships: season1Relationships['cersei-lannister'],
      chronicle: season1Chronicles['cersei-lannister'],
      affiliation: [
        {
          episode: 1,
          chapter: 5,
          factions: ['house-lannister'],
          value: { it: 'Casa Lannister', en: 'House Lannister' },
        },
      ],
      // Log lengthened for #1831 with what both media hold by episode 1 and site
      // chapter 5. Show: “Winter Is Coming” (GOT101): Cersei in a large
      // wheelhouse, the welcome in the yard, Robert demanding the crypts to
      // Cersei’s impatience, Jon Arryn’s death, the offer of the Hand and the
      // match for Joffrey; her twin is on the synopsis. Books: A Wiki of Ice and
      // Fire, Chapter 4 (Eddard I, site 5): the queen and the younger children
      // leaving the wheelhouse, Cersei objecting to the crypts and led away by
      // her twin, the offer and the betrothal.
      log: {
        it: 'Cersei Lannister è la regina dei Sette Regni, la moglie di re Robert. Viaggia verso nord con il re, i loro figli e i suoi fratelli, il gemello ser Jaime e Tyrion, quando Robert va a Grande Inverno a trovare il suo vecchio amico Eddard Stark, e arriva al castello in una grande carrozza. Appena finiti i saluti nel cortile del castello, Robert chiede di scendere nelle cripte per rendere omaggio a Lyanna, la sorella defunta di Eddard, che un tempo era stata promessa a lui. Cersei protesta, ma il re non la ascolta. Jon Arryn, il Primo Cavaliere del Re, è morto, e nelle cripte Robert chiede a Eddard di prenderne il posto. Propone anche che il loro figlio Joffrey sposi Sansa, la figlia di Eddard.',
        en: 'Cersei Lannister is the queen of the Seven Kingdoms, the wife of King Robert. She travels north with the king, their children and her brothers, her twin Ser Jaime and Tyrion, when Robert goes to Winterfell to see his old friend Eddard Stark, and she reaches the castle in a large wheelhouse. As soon as the greetings in the castle yard are over, Robert asks to go down to the crypts to pay his respects to Eddard’s dead sister, Lyanna, who was once promised to him. Cersei objects, but the king does not listen. Jon Arryn, the Hand of the King, has died, and in the crypts Robert asks Eddard to take his place. He also proposes that their son Joffrey marry Eddard’s daughter Sansa.',
      },
      role: [
        {
          episode: 1,
          chapter: 5,
          value: {
            it: 'Regina dei Sette Regni',
            en: 'Queen of the Seven Kingdoms',
          },
        },
        {
          episode: 7,
          chapter: 50,
          value: {
            it: 'Regina, madre del nuovo re',
            en: 'Queen, mother of the new king',
          },
        },
        // Stage 5 (#1842), books only: in Cersei I of A Feast for Crows
        // (site chapter 229) Jaime refuses to be Hand and she tells him she
        // will rule as queen regent until Tommen comes of age. The show never
        // makes her regent; episode 41 only orders it.
        {
          episode: 41,
          chapter: 229,
          source: 'chapter',
          value: {
            it: 'Regina reggente per re Tommen',
            en: 'Queen regent for King Tommen',
          },
        },
        // Stage 6 (#1945), books only: in Cersei I of A Dance with Dragons
        // (site chapter 326) she is still held in the Great Sept, and Ser
        // Kevan rules as Lord Regent with Mace Tyrell as Hand (A Wiki of Ice
        // and Fire, Chapter 54 and Robert Strong; Ice and Fire Wiki, Mace
        // Tyrell). The show never made her regent; episode 48, which adapts
        // the chapter, only orders it.
        {
          episode: 48,
          chapter: 326,
          source: 'chapter',
          value: {
            it: 'Regina madre, privata della reggenza',
            en: 'Queen mother, stripped of the regency',
          },
        },
        // Stage 6 (#1945), the show's alone: after the Great Sept burns and
        // Tommen dies, Qyburn crowns her on the Iron Throne in "The Winds of
        // Winter" (episode 60; Game of Thrones Wiki, Qyburn and Cersei
        // Lannister). The books end with her awaiting trial, so chapter 344,
        // the epilogue the episode adapts, only orders it.
        {
          episode: 60,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Regina dei Sette Regni, sul Trono di Spade',
            en: 'Queen of the Seven Kingdoms, on the Iron Throne',
          },
        },
      ],
      status: [
        { episode: 1, chapter: 5, value: 'alive' },
        // Stage 5 (#1842): the Faith takes her at the Great Sept and the
        // septas lock her in a cell: "The Gift" (episode 47) and Cersei X
        // (site chapter 269).
        { episode: 47, chapter: 269, value: 'captured' },
        // Back in the Red Keep after her walk of atonement, awaiting trial:
        // "Mother's Mercy" (episode 50). The books tell the walk in Cersei II
        // of A Dance with Dragons (site chapter 337), so that later pin
        // stands (#852) and nothing of it is told before then.
        { episode: 50, chapter: 337, value: 'alive' },
        { episode: 72, chapter: 344, source: 'episode', value: 'deceased' },
      ],
    },
    'jaime-lannister': {
      relationships: season1Relationships['jaime-lannister'],
      chronicle: season1Chronicles['jaime-lannister'],
      affiliation: [
        {
          episode: 1,
          chapter: 5,
          factions: ['kingsguard', 'house-lannister'],
          value: {
            it: 'Guardia reale, nato in Casa Lannister',
            en: 'Kingsguard, born into House Lannister',
          },
        },
        // Stage 6 (#1983), the show's alone: out of the Kingsguard, he
        // serves his house and his king away from the capital, "Blood of My
        // Blood" (episode 56), with his role step above. His birth house
        // stays (#2031); the Kingsguard ends here.
        {
          episode: 56,
          chapter: 344,
          source: 'episode',
          factions: ['house-lannister'],
          value: { it: 'Casa Lannister', en: 'House Lannister' },
        },
      ],
      log: {
        it: 'È un cavaliere della Guardia reale, al servizio del re. Arriva a Grande Inverno con la corte, accanto alla sorella, la regina.',
        en: 'He is a knight of the Kingsguard, in the king’s service. He arrives at Winterfell with the court, beside his sister the queen.',
      },
      role: [
        {
          episode: 1,
          chapter: 5,
          value: {
            it: 'Cavaliere della Guardia reale',
            en: 'Knight of the Kingsguard',
          },
        },
        {
          episode: 8,
          chapter: 58,
          value: {
            it: 'Lord Comandante della Guardia reale',
            en: 'Lord Commander of the Kingsguard',
          },
        },
        // Stage 5 (#1849), the books' alone. Jaime III of A Feast for Crows
        // (chapter 253): Cersei sends him to end the siege of Riverrun (A
        // Wiki of Ice and Fire, Chapter 27). The show sends him to Dorne
        // instead; "The House of Black and White" (42), which lists the
        // chapter, only orders it.
        {
          episode: 42,
          chapter: 253,
          source: 'chapter',
          value: {
            it: 'Lord Comandante della Guardia reale, mandato a porre fine all’assedio di Delta delle Acque',
            en: 'Lord Commander of the Kingsguard, sent to end the siege of Riverrun',
          },
        },
        // Stage 6 (#1983), the show's alone: after the standoff at the Great
        // Sept, Tommen strips him of his place in the Kingsguard and he is
        // ordered to help the Freys retake Riverrun, in "Blood of My Blood"
        // (episode 56; Game of Thrones Wiki, the episode). The books keep him
        // Lord Commander; chapter 344 orders it, as his drawing stage.
        {
          episode: 56,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Rimosso dalla Guardia reale, mandato a riprendere Delta delle Acque',
            en: 'Dismissed from the Kingsguard, sent to retake Riverrun',
          },
        },
        // Jaime VII (chapter 270): Riverrun yields without a battle
        // (Chapter 44). "No One" (58) lists the chapter and orders it, as
        // Ryman Frey's death.
        {
          episode: 58,
          chapter: 270,
          source: 'chapter',
          value: {
            it: 'Lord Comandante della Guardia reale, a Delta delle Acque dopo la resa del castello',
            en: 'Lord Commander of the Kingsguard, at Riverrun after its surrender',
          },
        },
        // Stage 6 (#1959), the show's alone: he takes the siege over from the
        // Freys in "The Broken Man" (episode 57), Riverrun yields to him in "No
        // One" (58), and he is back in the capital with his army in "The Winds
        // of Winter" (60) (Game of Thrones Wiki, the three episodes). Jaime V
        // (259) and Jaime VII (270), which episodes 57 and 58 list, order the
        // first two; no chapter tells the last, so 344 orders it.
        {
          episode: 57,
          chapter: 259,
          source: 'episode',
          value: {
            it: 'Alla guida dell’esercito Lannister che assedia Delta delle Acque',
            en: 'At the head of the Lannister army besieging Riverrun',
          },
        },
        {
          episode: 58,
          chapter: 270,
          source: 'episode',
          value: {
            it: 'Alla guida dell’esercito Lannister, ha ottenuto la resa di Delta delle Acque',
            en: 'At the head of the Lannister army, after Riverrun’s surrender',
          },
        },
        {
          episode: 60,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Alla guida dell’esercito Lannister, tornato ad Approdo del Re',
            en: 'At the head of the Lannister army, back in King’s Landing',
          },
        },
        // Stage 6 (#1959), the books' alone: he ends the siege of Raventree
        // Hall in Jaime I of A Dance with Dragons (chapter 320). In Cersei I
        // (chapter 326) Kevan tells Cersei that he has been missing since
        // Raventree (A Wiki of Ice and Fire, Chapters 48 and 54). "No One" (58)
        // and "Blood of My Blood" (56), which list the chapters, only order
        // them.
        {
          episode: 58,
          chapter: 320,
          source: 'chapter',
          value: {
            it: 'Lord Comandante della Guardia reale, ha posto fine all’assedio di Raventree Hall',
            en: 'Lord Commander of the Kingsguard, who ended the siege of Raventree Hall',
          },
        },
        {
          episode: 56,
          chapter: 326,
          source: 'chapter',
          value: {
            it: 'Lord Comandante della Guardia reale, scomparso nelle Terre dei Fiumi',
            en: 'Lord Commander of the Kingsguard, missing in the riverlands',
          },
        },
        // Stage 7 (#2550), the show's alone: Cersei names him commander of
        // her armies, "The Queen's Justice" (episode 63), and he leaves
        // King's Landing alone to keep his pledge to fight the dead, "The
        // Dragon and the Wolf" (episode 67). Chapter 344 only orders both.
        {
          episode: 63,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Comandante degli eserciti della regina Cersei',
            en: 'Commander of Queen Cersei’s armies',
          },
        },
        // Stage 7 (#2550), the show's alone, as above.
        {
          episode: 67,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Partito da solo da Approdo del Re per combattere i morti',
            en: 'Gone from King’s Landing alone to fight the dead',
          },
        },
        // Stage 8 (#2633), the show's alone: he rides into Winterfell to keep his
        // promise to fight the dead, "Winterfell" (episode 68); Daenerys lets him
        // stay once Brienne vouches for him, "A Knight of the Seven Kingdoms"
        // (episode 69). Chapter 344 only orders both.
        {
          episode: 68,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Giunto da solo a Grande Inverno per combattere i morti',
            en: 'Come to Winterfell alone to fight the dead',
          },
        },
        // Stage 8 (#2633), the show's alone, as above.
        {
          episode: 69,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Risparmiato da Daenerys a Grande Inverno, sulla parola di Brienne',
            en: 'Spared at Winterfell by Daenerys, on Brienne’s word',
          },
        },
        // Stage 8 (#2633), the show's alone: he leaves Brienne at night to go back
        // to Cersei, "The Last of the Starks" (episode 71). Chapter 344 only
        // orders it.
        {
          episode: 71,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Ripartito da Grande Inverno per tornare da Cersei',
            en: 'Gone from Winterfell to return to Cersei',
          },
        },
      ],
      status: [
        { episode: 1, chapter: 5, value: 'alive' },
        { episode: 9, chapter: 64, value: 'captured' },
        // Still a prisoner when Brienne takes him south in chains and when
        // Roose Bolton's men (the show's Locke, the books' Brave Companions)
        // take him to Harrenhal. Roose lets him go to King's Landing, and he
        // rides out with his escort, in "The Bear and the Maiden Fair"
        // (episode 27) and Jaime VI of A Storm of Swords (chapter 188,
        // #1637).
        { episode: 27, chapter: 188, value: 'alive' },
        // Stage 5 (#1843), the show alone: Areo Hotah's guards take him in
        // the Water Gardens, "Unbowed, Unbent, Unbroken" (episode 46), and
        // Prince Doran receives him and agrees to send Myrcella home with
        // him, "The Dance of Dragons" (episode 49). The books' Jaime never
        // goes to Dorne; chapter 247 and The Watcher of A Dance with Dragons
        // (310), where his 49 story sits, only order them.
        { episode: 46, chapter: 247, source: 'episode', value: 'captured' },
        { episode: 49, chapter: 310, source: 'episode', value: 'alive' },
        // Stage 6 (#1959), the books' alone: missing, with his role at chapter
        // 326.
        { episode: 56, chapter: 326, source: 'chapter', value: 'missing' },
        { episode: 72, chapter: 344, source: 'episode', value: 'deceased' },
      ],
    },
    'tyrion-lannister': {
      relationships: season1Relationships['tyrion-lannister'],
      chronicle: season1Chronicles['tyrion-lannister'],
      affiliation: [
        {
          episode: 1,
          chapter: 5,
          factions: ['house-lannister'],
          value: { it: 'Casa Lannister', en: 'House Lannister' },
        },
        // #1848, the show's alone: in Daenerys's service from "Hardhome"
        // (episode 48), ordered at Tyrion XII (338), as his role step is.
        // His birth house stays (owner, 2026-12-28, #2495; #2030).
        {
          episode: 48,
          chapter: 338,
          source: 'episode',
          factions: ['house-lannister'],
          value: {
            it: 'Al servizio di Daenerys Targaryen, nato in Casa Lannister',
            en: 'Daenerys Targaryen’s service, born into House Lannister',
          },
        },
        // #1957, the books' alone: he signs the register of the Second
        // Sons in Tyrion XII (Chapter 66, site 338), ordered at 60, the
        // episode at the same point of the stage. His birth house stays
        // (owner, 2026-12-28, #2495; #2031).
        {
          episode: 60,
          chapter: 338,
          source: 'chapter',
          factions: ['house-lannister'],
          value: {
            it: 'Secondi Figli, nato in Casa Lannister',
            en: 'Second Sons, born into House Lannister',
          },
        },
        // Stage 8 (#2633), the show's alone: see his role at 73. His birth house
        // stays, as in the step before (#2495).
        {
          episode: 73,
          chapter: 344,
          source: 'episode',
          factions: ['house-lannister'],
          value: {
            it: 'Al servizio di re Bran, nato in Casa Lannister',
            en: 'King Bran’s service, born into House Lannister',
          },
        },
      ],
      // Log lengthened for #1831 with what both media hold by episode 1 and site
      // chapter 5. The book gate chapter shows Tyrion only riding in with the
      // court, and nothing he does on screen alone (the brothel, the talk with
      // Jon) holds there, so the log stays short; the crypts and the offer are
      // Cersei’s log. Show: “Winter Is Coming” (GOT101): the court riding to
      // Winterfell, Tyrion the queen’s dwarf brother. Books: A Wiki of Ice and
      // Fire, Chapter 4 (Eddard I, site 5): Tyrion following Jaime and Joffrey
      // into the yard.
      log: {
        it: 'Tyrion Lannister è un nano, il fratello minore della regina Cersei e del suo gemello, ser Jaime. Viaggia verso nord con re Robert, la regina, i loro figli e il resto della corte, quando il re va a Grande Inverno a trovare il suo vecchio amico Eddard Stark. Gli Stark accolgono il seguito reale nel cortile del castello.',
        en: 'Tyrion Lannister is a dwarf, the younger brother of Queen Cersei and of her twin, Ser Jaime. He travels north with King Robert, the queen, their children and the rest of the court, when the king goes to Winterfell to see his old friend Eddard Stark. The Starks receive the royal party in the castle yard.',
      },
      role: [
        {
          episode: 1,
          chapter: 5,
          value: {
            it: 'Fratello minore della regina',
            en: 'The queen’s younger brother',
          },
        },
        {
          episode: 10,
          chapter: 70,
          value: {
            it: 'Primo Cavaliere in vece del padre',
            en: 'Acting Hand of the King',
          },
        },
        // Wounded on the Blackwater, he wakes to learn his father has come
        // to rule as Hand: "Valar Morghulis" (episode 20) and Tyrion XV
        // (chapter 141).
        {
          episode: 20,
          chapter: 141,
          value: {
            it: 'Ex Primo Cavaliere in vece del padre',
            en: 'Former acting Hand of the King',
          },
        },
        // Stage 3 (#1634): his father names him master of coin in
        // Littlefinger's place, at the small council of "Walk of
        // Punishment" (episode 23) and Tyrion III (chapter 163).
        {
          episode: 23,
          chapter: 163,
          value: { it: 'Maestro del conio', en: 'Master of coin' },
        },
        // Stage 4 (#1747): the queen has him seized as the king dies at the
        // wedding feast, "The Lion and the Rose" (episode 32) and Tyrion
        // VIII (chapter 204).
        {
          episode: 32,
          chapter: 204,
          value: {
            it: 'Accusato della morte del re',
            en: 'Accused of the king’s murder',
          },
        },
        // His champion loses the trial by combat and he is condemned: "The
        // Mountain and the Viper" (episode 38), where Tywin sentences him to
        // death, and Tyrion X (chapter 214), where the gold cloaks take him
        // to the black cells.
        {
          episode: 38,
          chapter: 214,
          value: {
            it: 'Condannato per la morte del re',
            en: 'Condemned for the king’s murder',
          },
        },
        // Jaime frees him and Varys gets him out of the city: "The
        // Children" (episode 40) and Tyrion XI (chapter 221).
        {
          episode: 40,
          chapter: 221,
          value: { it: 'Fuggiasco', en: 'Fugitive' },
        },
        // #1848, stage 5: Tyrion and Varys's road. Every book side is A
        // Dance with Dragons (site 272 + its chapter N), a later threshold
        // kept (#852): nothing of it is told at 271. A Feast for Crows has no
        // Tyrion chapter.
        // He sets out east to Daenerys: "The Wars To Come" (episode 41),
        // where he agrees to ride with Varys to Meereen to meet her, and
        // Tyrion II (Chapter 5, site 277), where Illyrio sends him on to meet
        // her (Game of Thrones Wiki, the episode; A Wiki of Ice and Fire,
        // Chapter 5). Tyrion I (273) has Illyrio only propose her.
        {
          episode: 41,
          chapter: 277,
          value: {
            it: 'Fuggiasco, in viaggio verso est per raggiungere Daenerys Targaryen',
            en: 'Fugitive, on his way east to Daenerys Targaryen',
          },
        },
        // #1989: the books alone, the pair of his captured status. In Tyrion VI
        // (Chapter 22, site 294) a man he does not know takes him prisoner in
        // Selhorys (A Wiki of Ice and Fire, Chapter 22). No season-6 episode
        // lists the chapter, so 54, at the same point of the stage, orders it.
        {
          episode: 54,
          chapter: 294,
          source: 'chapter',
          value: {
            it: 'Prigioniero di uno sconosciuto, catturato a Selhorys',
            en: 'A stranger’s captive, seized in Selhorys',
          },
        },
        // Jorah's captive: "High Sparrow" (episode 43), where Jorah seizes
        // him in Volantis, and Tyrion VII (Chapter 27, site 299), where Tyrion
        // tells his captor he knows him for Ser Jorah Mormont; until then the
        // books' role above names no one.
        {
          episode: 43,
          chapter: 299,
          value: {
            it: 'Prigioniero di Jorah Mormont',
            en: 'Jorah Mormont’s captive',
          },
        },
        // The show's alone: Malko's slavers take him and Jorah on the shore
        // of Slaver's Bay in "Unbowed, Unbent, Unbroken" (episode 46),
        // ordered at Tyrion IX (Chapter 40, site 312), which the episode
        // page lists for the slavers sighting them. The books' slavers take
        // the ship off-page, and Tyrion X (319) opens at the auction.
        {
          episode: 46,
          chapter: 312,
          source: 'episode',
          value: {
            it: 'Prigioniero di schiavisti, insieme a Jorah Mormont',
            en: 'Captive of slavers, with Jorah Mormont',
          },
        },
        // Sold with Jorah to one master, Yezzan zo Qaggaz: "The Gift"
        // (episode 47), where Yezzan buys Jorah and then Tyrion, and Tyrion
        // X (Chapter 47, site 319), where Yezzan buys Tyrion and Penny and
        // then Jorah (Game of Thrones Wiki, the episode and Malko; A Wiki of
        // Ice and Fire, Chapter 47). Yezzan is filed for the books alone
        // (#1957), and this step is the show's too, so the text does not name
        // him.
        {
          episode: 47,
          chapter: 319,
          value: {
            it: 'Schiavo, comprato dallo stesso padrone di Jorah Mormont',
            en: 'Slave, bought by the same master as Jorah Mormont',
          },
        },
        // The show's alone: the books' Tyrion never meets Daenerys in A Dance
        // with Dragons (his own steps, #1957, close the list). Brought before
        // her, he is spared and kept as her adviser
        // in "Hardhome" (episode 48; Game of Thrones Wiki, the episode),
        // ordered at Tyrion XII (Chapter 66, site 338), the one Tyrion
        // chapter the episode page lists.
        {
          episode: 48,
          chapter: 338,
          source: 'episode',
          value: {
            it: 'Consigliere di Daenerys Targaryen',
            en: 'Adviser to Daenerys Targaryen',
          },
        },
        // Left with Grey Worm and Missandei to keep Meereen while Jorah and
        // Daario search for Daenerys, in "Mother's Mercy" (episode 50),
        // ordered at The Queensguard (Chapter 55, site 327), as #1847 orders
        // Grey Worm's and Missandei's steps of the same scene.
        {
          episode: 50,
          chapter: 327,
          source: 'episode',
          value: {
            it: 'Consigliere di Daenerys Targaryen, aiuta a governare Meereen in assenza della regina',
            en: 'Adviser to Daenerys Targaryen, helping run Meereen in the queen’s absence',
          },
        },
        // #1955: the show alone. Daenerys comes back to Meereen on Drogon in
        // "No One" (58), ordered at The Queen's Hand (Chapter 70, site 342),
        // which the episode lists, and he advises her on the masters' fleet
        // in "Battle of the Bastards" (59). She names him Hand of the Queen
        // in "The Winds of Winter" (60), which no Dance chapter tells, so
        // 344 orders it (Game of Thrones Wiki, the three episodes).
        {
          episode: 58,
          chapter: 342,
          source: 'episode',
          value: {
            it: 'Consigliere della regina Daenerys a Meereen',
            en: 'Adviser to Queen Daenerys in Meereen',
          },
        },
        {
          episode: 60,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Primo Cavaliere della regina Daenerys',
            en: 'Hand of the Queen to Daenerys',
          },
        },
        // #1957, the books' alone. He leads Jorah and another slave to the
        // tents of the Second Sons and their commander takes them in: Tyrion
        // XI (Chapter 57, site 329). He signs the company's register in
        // Tyrion XII (Chapter 66, site 338; A Wiki of Ice and Fire, both).
        // No season-6 episode page lists either, so the same point of the
        // stage orders them.
        {
          episode: 58,
          chapter: 329,
          source: 'chapter',
          value: {
            it: 'Schiavo in fuga, accolto dai Secondi Figli',
            en: 'Runaway slave, taken in by the Second Sons',
          },
        },
        {
          episode: 60,
          chapter: 338,
          source: 'chapter',
          value: {
            it: 'Arruolato nei Secondi Figli, mercenari al soldo di Yunkai',
            en: 'Enlisted in the Second Sons, sellswords in Yunkai’s pay',
          },
        },
        // Stage 8 (#2633), the show's alone: he resigns as Daenerys's Hand and is
        // arrested, and King Bran names him his Hand, "The Iron Throne" (episode
        // 73). Chapter 344 only orders it.
        {
          episode: 73,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Primo Cavaliere di re Bran',
            en: 'Hand of the King to Bran',
          },
        },
      ],
      status: [
        { episode: 1, chapter: 5, value: 'alive' },
        { episode: 4, chapter: 29, value: 'captured' },
        { episode: 6, chapter: 41, value: 'alive' },
        // Stage 4 (#1747): held in a cell of the Red Keep from his arrest at
        // the wedding feast (episode 32, chapter 204) until Jaime frees him
        // (episode 40, chapter 221). He is held for trial and then for his
        // execution, never serving a sentence of prison, so the step is
        // `captured` throughout (#1771, `CharacterStatus`).
        { episode: 32, chapter: 204, value: 'captured' },
        { episode: 40, chapter: 221, value: 'alive' },
        // #1848: seized and held, by Jorah, then by slavers, then as a
        // slave: "High Sparrow" (episode 43) and Tyrion VI (Chapter 22, site
        // 294), where a Westerosi man takes him prisoner in Selhorys to be
        // delivered to the queen (A Wiki of Ice and Fire, Chapter 22).
        { episode: 43, chapter: 294, value: 'captured' },
        // The show's alone: Daenerys spares him and takes him into her
        // service, "Hardhome" (episode 48), ordered at Tyrion XII (338).
        { episode: 48, chapter: 338, source: 'episode', value: 'alive' },
        // #1957, the books' alone: out of his owner's camp in Tyrion XI
        // (329), as his role step says.
        { episode: 58, chapter: 329, source: 'chapter', value: 'alive' },
      ],
    },
    'tywin-lannister': {
      relationships: season1Relationships['tywin-lannister'],
      chronicle: season1Chronicles['tywin-lannister'],
      affiliation: [
        {
          episode: 7,
          chapter: 57,
          factions: ['house-lannister'],
          value: { it: 'Casa Lannister', en: 'House Lannister' },
        },
      ],
      // Log lengthened for #1831 with what both media hold by episode 7 and site
      // chapter 57. Show: “You Win or You Die” (GOT107): Tywin’s army raised to
      // punish Catelyn’s capture of Tyrion, Jaime sent against Riverrun, Tyrion
      // the least worthy of the family but any affront to a Lannister punished;
      // “A Golden Crown” (GOT106): Eddard summoning Tywin to court to answer for
      // his bannerman’s raids. Books (no page for Tyrion VII, site 57, is cached
      // or on the Ice and Fire Wiki): its Tywin Lannister page (lord of Casterly
      // Rock, the assault on the riverlands after Tyrion’s arrest) and Tyrion
      // Lannister page (Tywin resents him). The affront, the summons, Tywin’s
      // regard for Jaime and Jaime’s army against the Tullys came out in
      // review: no book page read confirms them, or dates them before chapter 57.
      // The log says only that Tywin brings his army to the riverlands: GOT107
      // has him poised to invade them, and at chapter 57 his host is at the
      // crossroads inn (the record’s gate; the tywJaimeWar pin at 7/57).
      log: {
        it: 'Lord Tywin Lannister di Castel Granito è il capo di Casa Lannister e il padre della regina Cersei, di ser Jaime e di Tyrion. Quando Catelyn Stark cattura Tyrion e lo porta via come suo prigioniero, Tywin raduna un esercito e lo porta nelle Terre dei Fiumi. Tywin ha poca stima di Tyrion.',
        en: 'Lord Tywin Lannister of Casterly Rock is the head of House Lannister and the father of Queen Cersei, Ser Jaime and Tyrion. When Catelyn Stark seizes Tyrion and takes him away as her prisoner, Tywin raises an army and brings it to the riverlands. Tywin thinks little of Tyrion.',
      },
      role: [
        {
          episode: 7,
          chapter: 57,
          value: {
            it: 'Signore di Castel Granito',
            en: 'Lord of Casterly Rock',
          },
        },
        {
          episode: 10,
          chapter: 58,
          value: { it: 'Primo Cavaliere del Re', en: 'Hand of the King' },
        },
      ],
      status: [
        { episode: 7, chapter: 57, value: 'alive' },
        { episode: 40, chapter: 221, value: 'deceased' },
      ],
    },
    'joffrey-baratheon': {
      relationships: season1Relationships['joffrey-baratheon'],
      chronicle: season1Chronicles['joffrey-baratheon'],
      affiliation: [
        {
          episode: 1,
          chapter: 5,
          factions: ['house-baratheon'],
          value: { it: 'Casa Baratheon', en: 'House Baratheon' },
        },
      ],
      log: {
        it: 'È il primogenito del re e della regina, e l’erede al trono. Arriva a Grande Inverno con la corte.',
        en: 'He is the eldest child of the king and queen, and heir to the throne. He arrives at Winterfell with the court.',
      },
      role: [
        {
          episode: 1,
          chapter: 5,
          value: { it: 'Principe ereditario', en: 'Crown prince' },
        },
        {
          episode: 7,
          chapter: 50,
          value: { it: 'Re dei Sette Regni', en: 'King of the Seven Kingdoms' },
        },
      ],
      status: [
        { episode: 1, chapter: 5, value: 'alive' },
        { episode: 32, chapter: 204, value: 'deceased' },
      ],
    },
    'myrcella-baratheon': {
      relationships: season1Relationships['myrcella-baratheon'],
      chronicle: season1Chronicles['myrcella-baratheon'],
      affiliation: [
        {
          episode: 1,
          chapter: 6,
          factions: ['house-baratheon'],
          value: { it: 'Casa Baratheon', en: 'House Baratheon' },
        },
      ],
      log: {
        it: 'È la figlia del re e della regina, ancora bambina. Viaggia verso nord con i genitori e i fratelli.',
        en: 'She is the young daughter of the king and queen. She travels north with her parents and brothers.',
      },
      role: [
        {
          episode: 1,
          chapter: 6,
          value: { it: 'Principessa', en: 'Princess' },
        },
        // Sent to Dorne to be raised by the Martells, her betrothed's house:
        // "The Old Gods and the New" (episode 16) and Tyrion IX (chapter
        // 115).
        {
          episode: 16,
          chapter: 115,
          value: {
            it: 'Principessa mandata a Dorne',
            en: 'Princess sent to Dorne',
          },
        },
        // Stage 5 (#1843), books only: Princess Arianne's plot to crown her
        // ends on the Greenblood, where Myrcella is left bleeding, The
        // Queenmaker of A Feast for Crows (site chapter 247). The Princess in
        // the Tower (266) tells that Gerold Dayne's stroke has scarred her
        // face. Episodes 46 and 49, which adapt them, only order them.
        {
          episode: 46,
          chapter: 247,
          source: 'chapter',
          value: {
            it: 'Principessa ferita in un complotto per incoronarla',
            en: 'Princess wounded in a plot to crown her',
          },
        },
        {
          episode: 49,
          chapter: 266,
          source: 'chapter',
          value: {
            it: 'Principessa sfregiata in un complotto per incoronarla',
            en: 'Princess scarred in a plot to crown her',
          },
        },
        // #1991, both sides: the crown asks for her back and Prince Doran
        // agrees. The show sends his son with her, "The Dance of Dragons"
        // (episode 49). In the books Ser Balon Swann brings the request and
        // Doran charges Nymeria Sand with taking her, The Watcher of A Dance
        // with Dragons (site chapter 310; A Wiki of Ice and Fire, Chapter
        // 38). She has not left yet in either, so the text says only that
        // she is called home, which holds after she sails too.
        {
          episode: 49,
          chapter: 310,
          value: {
            it: 'Principessa richiamata ad Approdo del Re',
            en: 'Princess called home to King’s Landing',
          },
        },
      ],
      status: [
        { episode: 1, chapter: 6, value: 'alive' },
        { episode: 50, chapter: 344, source: 'episode', value: 'deceased' },
      ],
    },
    'tommen-baratheon': {
      relationships: season1Relationships['tommen-baratheon'],
      chronicle: season1Chronicles['tommen-baratheon'],
      affiliation: [
        {
          episode: 1,
          chapter: 6,
          factions: ['house-baratheon'],
          value: { it: 'Casa Baratheon', en: 'House Baratheon' },
        },
      ],
      log: {
        it: 'È il figlio più piccolo del re e della regina. Viaggia verso nord con i genitori, il fratello e la sorella.',
        en: 'He is the youngest child of the king and queen. He travels north with his parents, his brother and his sister.',
      },
      role: [
        { episode: 1, chapter: 6, value: { it: 'Principe', en: 'Prince' } },
        // Stage 4 (#1747): king after his brother. "First of His Name"
        // (episode 35) crowns him. The books first call him king in Jaime IX
        // (chapter 216); earlier chapters only make him heir (#1783 review).
        {
          episode: 35,
          chapter: 216,
          value: { it: 'Re dei Sette Regni', en: 'King of the Seven Kingdoms' },
        },
        // Stage 6 (#1945), the show's alone: at the Great Sept he announces
        // that the Crown and the Faith stand together, and Margaery need not
        // walk, in "Blood of My Blood" (episode 56; Game of Thrones Wiki,
        // High Sparrow and Tommen Baratheon). The books' Tommen makes no such
        // pact; Cersei I (chapter 326), which the episode adapts, only
        // orders it.
        {
          episode: 56,
          chapter: 326,
          source: 'episode',
          value: {
            it: 'Re, alleato della Fede',
            en: 'King, allied with the Faith',
          },
        },
      ],
      status: [
        { episode: 1, chapter: 6, value: 'alive' },
        { episode: 60, chapter: 344, source: 'episode', value: 'deceased' },
      ],
    },
    'robert-baratheon': {
      relationships: season1Relationships['robert-baratheon'],
      chronicle: season1Chronicles['robert-baratheon'],
      affiliation: [
        {
          episode: 1,
          chapter: 5,
          factions: ['house-baratheon'],
          value: { it: 'Casa Baratheon', en: 'House Baratheon' },
        },
      ],
      log: {
        it: 'È il re dei Sette Regni. Viene a Grande Inverno con la regina e la corte e chiede al signore del castello, suo vecchio amico, di diventare il suo Primo Cavaliere.',
        en: 'He is the king of the Seven Kingdoms. He comes to Winterfell with the queen and the court and asks the castle’s lord, his old friend, to become his Hand.',
      },
      role: { it: 'Re dei Sette Regni', en: 'King of the Seven Kingdoms' },
      status: [
        { episode: 1, chapter: 5, value: 'alive' },
        { episode: 7, chapter: 50, value: 'deceased' },
      ],
    },
    'renly-baratheon': {
      relationships: season1Relationships['renly-baratheon'],
      chronicle: season1Chronicles['renly-baratheon'],
      affiliation: [
        {
          episode: 3,
          chapter: 16,
          factions: ['house-baratheon'],
          value: { it: 'Casa Baratheon', en: 'House Baratheon' },
        },
      ],
      log: {
        it: 'È il più giovane dei fratelli del re. Segue la corte ed è cordiale con i nuovi arrivati.',
        en: 'He is the youngest of the king’s brothers. He keeps to the court and is friendly to newcomers.',
      },
      role: [
        {
          episode: 3,
          chapter: 16,
          value: {
            it: 'Fratello minore del re',
            en: 'The king’s younger brother',
          },
        },
        {
          episode: 7,
          chapter: 50,
          value: {
            it: 'Fratello del re defunto, fuggito da Approdo del Re',
            en: 'The late king’s brother, fled from King’s Landing',
          },
        },
        {
          episode: 10,
          chapter: 70,
          value: {
            it: 'Pretendente al Trono di Spade',
            en: 'Claimant to the Iron Throne',
          },
        },
      ],
      status: [
        { episode: 3, chapter: 16, value: 'alive' },
        { episode: 15, chapter: 107, value: 'deceased' },
      ],
    },
    'lysa-arryn': {
      relationships: season1Relationships['lysa-arryn'],
      chronicle: season1Chronicles['lysa-arryn'],
      affiliation: [
        {
          episode: 5,
          chapter: 35,
          factions: ['house-arryn'],
          value: { it: 'Casa Arryn', en: 'House Arryn' },
        },
        // Her birth house (owner, 2026-12-28, #2495). Catelyn's sister, so a
        // Tully, from House Tully's show gate, "A Golden Crown" (episode 6).
        // The books can name it at her own gate, Catelyn VI (chapter 35).
        {
          episode: 6,
          chapter: 35,
          factions: ['house-arryn', 'house-tully'],
          value: {
            it: 'Casa Arryn, nata in Casa Tully',
            en: 'House Arryn, born into House Tully',
          },
        },
      ],
      log: {
        it: 'È la sorella di Catelyn e la vedova dell’ultimo Primo Cavaliere del Re. Vive nel Nido dell’Aquila con il figlio e lo protegge da tutto.',
        en: 'She is Catelyn’s sister and the widow of the last Hand of the King. She lives in the Eyrie with her son and shields him from everything.',
      },
      role: [
        {
          episode: 5,
          chapter: 35,
          value: { it: 'Lady del Nido dell’Aquila', en: 'Lady of the Eyrie' },
        },
        // Stage 4 (#1749): she weds Petyr Baelish the day he comes, at the
        // Eyrie in "First of His Name" (episode 35) and at his tower in the
        // Fingers in Sansa VI (chapter 212).
        {
          episode: 35,
          chapter: 212,
          value: {
            it: 'Lady del Nido dell’Aquila, moglie di Petyr Baelish',
            en: 'Lady of the Eyrie, wife of Petyr Baelish',
          },
        },
      ],
      status: [
        { episode: 5, chapter: 35, value: 'alive' },
        { episode: 37, chapter: 224, value: 'deceased' },
      ],
    },
    'robin-arryn': {
      relationships: season1Relationships['robin-arryn'],
      chronicle: season1Chronicles['robin-arryn'],
      affiliation: [
        {
          episode: 5,
          chapter: 35,
          factions: ['house-arryn'],
          value: { it: 'Casa Arryn', en: 'House Arryn' },
        },
      ],
      log: {
        it: 'È l’unico figlio di Lysa e il giovane lord del Nido dell’Aquila. Sua madre governa la Valle in suo nome.',
        en: 'He is Lysa’s only son and the young lord of the Eyrie. His mother rules the Vale in his name.',
      },
      role: [
        {
          episode: 5,
          chapter: 35,
          value: { it: 'Lord del Nido dell’Aquila', en: 'Lord of the Eyrie' },
        },
        // Stage 5 (#1846), the show's alone: Lord Yohn Royce takes him as his
        // ward at Runestone to train him to fight in "The Wars To Come"
        // (episode 41). The books' Lords Declarant ask for the same and are
        // refused; Alayne II of A Feast for Crows (chapter 267), the Vale
        // chapter the episode page lists, only orders it.
        {
          episode: 41,
          chapter: 267,
          source: 'episode',
          value: {
            it: 'Lord del Nido dell’Aquila, pupillo di lord Yohn Royce',
            en: 'Lord of the Eyrie, Lord Yohn Royce’s ward',
          },
        },
      ],
      status: [{ episode: 5, chapter: 35, value: 'alive' }],
    },
    'bronn': {
      relationships: season1Relationships.bronn,
      chronicle: season1Chronicles.bronn,
      affiliation: [
        {
          episode: 4,
          chapter: 32,
          value: { it: 'Nessuna casata', en: 'No house' },
        },
        {
          episode: 6,
          chapter: 41,
          factions: ['house-lannister'],
          value: { it: 'Casa Lannister', en: 'House Lannister' },
        },
        // Stage 2 (#2027), the show's alone, as his role steps: Tyrion gives
        // him the City Watch in "The Night Lands" (episode 12), and Tywin
        // takes it back in "Valar Morghulis" (episode 20). The books give
        // the command to Jacelyn Bywater; chapters 82 and 141 only order
        // the steps.
        {
          episode: 12,
          chapter: 82,
          source: 'episode',
          factions: ['house-lannister', 'city-watch'],
          value: {
            it: 'Casa Lannister, comandante della Guardia cittadina',
            en: 'House Lannister, commander of the City Watch',
          },
        },
        {
          episode: 20,
          chapter: 141,
          source: 'episode',
          factions: ['house-lannister'],
          value: { it: 'Casa Lannister', en: 'House Lannister' },
        },
        // The books' alone (#1990), at the pin of his lordship below.
        {
          episode: 44,
          chapter: 262,
          source: 'chapter',
          value: { it: 'Casa Stokeworth', en: 'House Stokeworth' },
        },
        // Stage 8 (#2659), the show's alone: after Bran is chosen king, Bronn
        // is made Lord of Highgarden and master of coin, and sits at the first
        // small council, "The Iron Throne" (episode 73; Game of Thrones Wiki,
        // Bronn). Chapter 344 only orders it. His House Lannister membership
        // ends here; his seats are the ranks page's (#2660).
        {
          episode: 73,
          chapter: 344,
          source: 'episode',
          value: { it: 'Al servizio di re Bran', en: 'King Bran’s service' },
        },
      ],
      // Log lengthened for #1831 with what both media hold by episode 4 and site
      // chapter 32. Show: season 1 episode 4 (GOT104): the sellsword Bronn at
      // the Crossroads Inn, Tyrion arriving from the Wall, Catelyn travelling in
      // secret to Winterfell, Tyrion ending her anonymity, her call on the men
      // owing her father fealty, the charge of trying to murder Bran, and the
      // swords around Tyrion. Books: the Ice and Fire Wiki’s Catelyn V (site
      // 29): the inn, Tyrion recognising her, her call on her father’s sworn men
      // and the charge, and Bronn among those who answer, as the 4/32 book story
      // has it. For #1831: Yoren of the Night’s Watch travelling south with
      // Tyrion, the full inn and the room Tyrion buys from a guest, and Ser
      // Rodrik Cassel with Catelyn, in both the episode synopsis and Catelyn V.
      log: {
        it: 'Bronn è un mercenario che combatte per chiunque lo paghi. Si trova alla locanda all’incrocio quando Tyrion Lannister vi si ferma nel suo viaggio verso sud dalla Barriera, insieme a Yoren dei Guardiani della notte. La locanda è piena, e Tyrion compra una stanza da uno degli uomini che vi alloggiano. Alla locanda c’è anche Catelyn Stark, la moglie del Primo Cavaliere del Re, che sta tornando a casa in segreto con ser Rodrik Cassel. Tyrion la riconosce. Catelyn chiede agli uomini nella sala che hanno giurato fedeltà a suo padre di aiutarla a catturarlo, e accusa Tyrion di aver cercato di far uccidere suo figlio Bran. Gli uomini sguainano le spade, e Tyrion viene fatto prigioniero.',
        en: 'Bronn is a sellsword who fights for whoever pays him. He is at the inn at the crossroads when Tyrion Lannister stops there on his way south from the Wall, with Yoren of the Night’s Watch. The inn is full, and Tyrion buys a room from one of the men staying there. Catelyn Stark, the wife of the Hand of the King, is at the inn too, travelling home in secret with Ser Rodrik Cassel. Tyrion recognises her. Catelyn calls on the men in the room who are sworn to her father to help her seize him, and accuses Tyrion of trying to have her son Bran murdered. The men draw their swords, and Tyrion is taken prisoner.',
      },
      role: [
        {
          episode: 4,
          chapter: 32,
          value: { it: 'Mercenario', en: 'Sellsword' },
        },
        {
          episode: 6,
          chapter: 41,
          value: { it: 'Il mercenario di Tyrion', en: 'Tyrion’s sellsword' },
        },
        // The show's alone: Tyrion gives him the City Watch in "The Night
        // Lands" (episode 12) and his father takes it back in "Valar
        // Morghulis" (episode 20). The books give the command to Jacelyn
        // Bywater; chapters 82 and 141 only order the steps.
        {
          episode: 12,
          chapter: 82,
          source: 'episode',
          value: {
            it: 'Comandante della Guardia cittadina',
            en: 'Commander of the City Watch',
          },
        },
        {
          episode: 20,
          chapter: 141,
          source: 'episode',
          value: {
            it: 'Ex comandante della Guardia cittadina',
            en: 'Former commander of the City Watch',
          },
        },
        // Stage 3 (#1634): knighted for the Blackwater, Ser Bronn of the
        // Blackwater still guards Tyrion for pay: "Valar Dohaeris" (episode
        // 21) and Tyrion I (chapter 148).
        {
          episode: 21,
          chapter: 148,
          value: {
            it: 'Cavaliere al soldo di Tyrion',
            en: 'Knight in Tyrion’s pay',
          },
        },
        // Stage 4 (#1747): the queen arranges his match with Lollys
        // Stokeworth, and he will not stand for Tyrion against the
        // Mountain: "Mockingbird" (episode 37) and Tyrion IX (chapter 210).
        // Split by medium: Lollys's record is the books' alone, so the
        // show's text does not name her.
        {
          episode: 37,
          chapter: 210,
          source: 'episode',
          value: {
            it: 'Cavaliere promesso sposo a una nobile',
            en: 'Knight betrothed to a noblewoman',
          },
        },
        {
          episode: 37,
          chapter: 210,
          source: 'chapter',
          value: {
            it: 'Cavaliere promesso sposo a Lollys Stokeworth',
            en: 'Knight betrothed to Lollys Stokeworth',
          },
        },
        // Stage 5 (#1843), split by medium. The show: at Castle Stokeworth
        // Jaime tells him that the queen has given Lollys to Ser Wyllis
        // Bracken, and takes him to Dorne to bring Myrcella home, "The House
        // of Black and White" (episode 42); chapter 242, which the episode
        // adapts for him, only orders it. The books: he has wed Lollys and
        // lives at Stokeworth, where he names her son Tyrion Tanner, Jaime
        // II of A Feast for Crows (site chapter 242).
        {
          episode: 42,
          chapter: 242,
          source: 'episode',
          value: {
            it: 'Cavaliere al seguito di Jaime nella missione a Dorne',
            en: 'Knight on Jaime’s mission to Dorne',
          },
        },
        {
          episode: 42,
          chapter: 242,
          source: 'chapter',
          value: {
            it: 'Cavaliere sposato con Lollys Stokeworth',
            en: 'Knight wed to Lollys Stokeworth',
          },
        },
        // Books only: Lady Tanda dies and he calls himself Lord Stokeworth,
        // Cersei VIII (site chapter 262). Episode 44 only orders it.
        {
          episode: 44,
          chapter: 262,
          source: 'chapter',
          value: { it: 'Lord di Stokeworth', en: 'Lord of Stokeworth' },
        },
        // Stage 6 (#1959), the show's alone: he sails home from Dorne with
        // Jaime in "Mother's Mercy" (episode 50), and the ship reaches King's
        // Landing in "The Red Woman" (51), where he is not seen; in "Blood of
        // My Blood" (56) Jaime means to send him for hired killers (Game of
        // Thrones Wiki, the three episodes). No chapter tells it, so 344
        // orders it.
        {
          episode: 51,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Cavaliere tornato da Dorne, al servizio di Jaime',
            en: 'Knight back from Dorne, in Jaime’s service',
          },
        },
        // Stage 6 (#1959), the show's alone: he rides with Jaime to Riverrun in
        // "The Broken Man" (episode 57), and is still beside him at the Twins
        // and on the return to King's Landing in "The Winds of Winter" (60)
        // (Game of Thrones Wiki, the two episodes). Jaime V (259), which
        // episode 57 lists, only orders it.
        {
          episode: 57,
          chapter: 259,
          source: 'episode',
          value: {
            it: 'Cavaliere al seguito di Jaime e dell’esercito Lannister',
            en: 'Knight riding with Jaime and the Lannister army',
          },
        },
        // Stage 8 (#2633), the show's alone: Qyburn pays him in Cersei's name to
        // kill Tyrion and Jaime, "Winterfell" (episode 68); he spares them when
        // Tyrion promises him Highgarden, "The Last of the Starks" (71); he sits
        // on the small council as Lord of Highgarden and Master of Coin, "The
        // Iron Throne" (73). Chapter 344 only orders all three.
        {
          episode: 68,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Cavaliere assoldato da Cersei per uccidere i fratelli di lei',
            en: 'Knight hired by Cersei to kill her brothers',
          },
        },
        // Stage 8 (#2633), the show's alone, as above.
        {
          episode: 71,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Cavaliere a cui Tyrion ha promesso Alto Giardino',
            en: 'Knight promised Highgarden by Tyrion',
          },
        },
        // Stage 8 (#2633), the show's alone, as above.
        {
          episode: 73,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Lord di Alto Giardino e maestro del conio',
            en: 'Lord of Highgarden and master of coin',
          },
        },
      ],
      status: [
        { episode: 4, chapter: 32, value: 'alive' },
        // Stage 5 (#1843), the show alone: Areo Hotah's guards take him
        // after the fight in the Water Gardens, "Unbowed, Unbent, Unbroken"
        // (episode 46), and Prince Doran lets him go with Jaime, "The Dance
        // of Dragons" (episode 49). The books' Bronn never goes to Dorne;
        // chapter 247, which episode 46 adapts for the plot in the Water
        // Gardens, and The Watcher of A Dance with Dragons (310), where his 49
        // story sits, only order them.
        { episode: 46, chapter: 247, source: 'episode', value: 'captured' },
        { episode: 49, chapter: 310, source: 'episode', value: 'alive' },
      ],
    },
    'shae': {
      relationships: season1Relationships.shae,
      chronicle: season1Chronicles.shae,
      affiliation: [
        {
          episode: 9,
          chapter: 63,
          value: { it: 'Esercito dei Lannister', en: 'Lannister host' },
        },
      ],
      log: {
        it: 'È una giovane che segue l’accampamento dei Lannister. Bronn la trova per Tyrion e lei passa con lui la notte prima della battaglia.',
        en: 'She is a young woman who follows the Lannister camp. Bronn finds her for Tyrion, and she spends the night before the battle with him.',
      },
      role: [
        {
          episode: 9,
          chapter: 63,
          value: {
            it: 'Prostituta al seguito dell’esercito',
            en: 'Camp follower',
          },
        },
        // Hidden at court as a maid, in each medium to a different lady. The
        // show makes her Sansa's handmaiden in "What Is Dead May Never Die"
        // (episode 13); chapter 99 only orders it.
        {
          episode: 13,
          chapter: 99,
          source: 'episode',
          value: {
            it: 'Ancella di Sansa Stark',
            en: 'Sansa Stark’s handmaiden',
          },
        },
        // The books place her with Lollys Stokeworth. Varys proposes it in
        // Tyrion X (chapter 118); Tyrion XI (chapter 123) tells that she has
        // entered Lollys's service as a bedmaid. Episode 18 only orders it.
        {
          episode: 18,
          chapter: 123,
          source: 'chapter',
          value: {
            it: 'Cameriera di Lollys Stokeworth',
            en: 'Lollys Stokeworth’s maid',
          },
        },
      ],
      status: [
        { episode: 9, chapter: 63, value: 'alive' },
        { episode: 40, chapter: 221, value: 'deceased' },
      ],
    },
    'walder-frey': {
      relationships: season1Relationships['walder-frey'],
      chronicle: season1Chronicles['walder-frey'],
      affiliation: [
        {
          episode: 9,
          chapter: 60,
          factions: ['house-frey'],
          value: { it: 'Casa Frey', en: 'House Frey' },
        },
        // He betrays Robb Stark at the wedding he hosts, and Roose Bolton
        // kills Robb with the Lannisters' regards, in "The Rains of
        // Castamere" (episode 29) and Catelyn VII (chapter 195, #1635).
        {
          episode: 29,
          chapter: 195,
          factions: ['house-frey'],
          value: {
            it: 'Casa Frey, alleata di Casa Lannister',
            en: 'House Frey, allied with House Lannister',
          },
        },
      ],
      // Log lengthened for #1831 with what both media hold by episode 9 and site
      // chapter 60. Show: season 1 episode 9 (GOT109): the fortified crossing of
      // the Green Fork, Walder sworn to Catelyn’s father but waiting to see who
      // was winning, the Tully army defeated, the castle too perilous for Robb,
      // Catelyn’s bargain, the soldiers, Robb and Arya each to marry one of
      // Walder’s children and Olyvar as squire; season 1 episode 8 (GOT108) has
      // the Twins as the only crossing. Books (no page for Catelyn IX, site 60,
      // is cached or on the Ice and Fire Wiki): its Walder Frey page (ninety-one
      // name days, at least 28 children, slow to answer Edmure’s call, the deal
      // Catelyn negotiates, two marriages, Olyvar as squire), The Twins page
      // (twin castles and the bridge everyone going in or out of the North
      // must cross) and Robb Stark page (the deal struck as Robb marches south).
      // His soldiers, the waiting, the danger to Robb and the Tully defeat came
      // out in review: no book page read confirms them, or dates them before
      // chapter 60.
      log: {
        it: 'Walder Frey è il vecchissimo signore delle Torri Gemelle, due castelli che si fronteggiano sulle due rive del fiume, uniti da un ponte. Ha moltissimi figli e nipoti. Quando Robb Stark marcia verso sud con il suo esercito, il ponte delle Torri Gemelle è l’unico passaggio che può usare. Walder ha giurato fedeltà ai Tully, la famiglia della madre di Robb, Catelyn, ma è stato lento a rispondere alla loro chiamata alle armi. Catelyn tratta con Walder per conto di Robb. Walder lascia passare l’esercito in cambio di matrimoni: Robb sposerà una ragazza di Casa Frey, e sua sorella Arya uno dei figli di Walder. Inoltre Olyvar, figlio di Walder, diventerà lo scudiero di Robb. Robb accetta.',
        en: 'Walder Frey is the very old lord of the Twins, two castles facing each other across the river, with a bridge between them. He has a great many children and grandchildren. When Robb Stark marches south with his army, the bridge at the Twins is the only crossing he can use. Walder is sworn to the Tullys, the family of Robb’s mother, Catelyn, but he has been slow to answer their call to arms. Catelyn bargains with Walder on Robb’s behalf. Walder lets the army cross in exchange for marriages: Robb is to wed a girl of House Frey, and Robb’s sister Arya one of Walder’s sons. Walder’s son Olyvar is also to become Robb’s squire. Robb agrees.',
      },
      role: [
        {
          episode: 9,
          chapter: 60,
          value: { it: 'Signore del Guado', en: 'Lord of the Crossing' },
        },
        // Show only: "I'm lord of Riverrun!", he boasts after the Red
        // Wedding in "Mhysa" (episode 30). The books give Riverrun to his
        // son Emmon, in Tyrion VI (chapter 197), which only orders it
        // (#1635).
        {
          episode: 30,
          chapter: 197,
          source: 'episode',
          value: {
            it: 'Signore del Guado e di Delta delle Acque',
            en: 'Lord of the Crossing and of Riverrun',
          },
        },
        // Stage 6 (#1959), the show's alone: Petyr Baelish tells Sansa that
        // Brynden Tully has retaken Riverrun in "The Door" (episode 55), and
        // Walder hears of the loss in "Blood of My Blood" (56); Edmure yields
        // the castle to the Lannisters and the Freys in "No One" (58) (Game of
        // Thrones Wiki, the three episodes). The chapter "The Door" lists for
        // the talk, Sansa I of A Feast for Crows (236), tells of a siege, not
        // of a castle retaken, so 344 orders the first; Jaime VII (270), which
        // episode 58 lists, orders the second.
        {
          episode: 55,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Signore del Guado, ha perso Delta delle Acque',
            en: 'Lord of the Crossing, who has lost Riverrun',
          },
        },
        {
          episode: 58,
          chapter: 270,
          source: 'episode',
          value: {
            it: 'Signore del Guado, con Delta delle Acque di nuovo in mano ai Frey',
            en: 'Lord of the Crossing, with Riverrun back in Frey hands',
          },
        },
      ],
      status: [
        { episode: 9, chapter: 60, value: 'alive' },
        { episode: 60, chapter: 344, source: 'episode', value: 'deceased' },
      ],
    },
    'ros': {
      relationships: season1Relationships.ros,
      chronicle: season1Chronicles.ros,
      affiliation: [
        {
          episode: 4,
          chapter: 25,
          value: { it: 'Bordello di Grande Inverno', en: 'Winterfell brothel' },
        },
        {
          episode: 7,
          chapter: 48,
          source: 'episode',
          value: { it: 'Bordello di Ditocorto', en: 'Littlefinger’s brothel' },
        },
      ],
      log: {
        it: 'Lavora nel bordello del borgo fuori Grande Inverno. Tra i suoi clienti ci sono Theon e Tyrion.',
        en: 'She works in the brothel of the town outside Winterfell. Theon and Tyrion are among her clients.',
      },
      role: { it: 'Prostituta', en: 'Prostitute' },
      status: [
        { episode: 4, chapter: 25, value: 'alive' },
        // The queen seizes her, taking her for Tyrion's lover, in "The
        // Prince of Winterfell" (episode 18), and she is back at the brothel
        // when Varys calls on her in "Valar Morghulis" (episode 20).
        // Chapters 128 and 141 only order the changes.
        { episode: 18, chapter: 128, source: 'episode', value: 'captured' },
        { episode: 20, chapter: 141, source: 'episode', value: 'alive' },
        { episode: 26, chapter: 175, source: 'episode', value: 'deceased' },
      ],
    },
    'ilyn-payne': {
      relationships: season1Relationships['ilyn-payne'],
      chronicle: season1Chronicles['ilyn-payne'],
      role: { it: 'Boia del re', en: 'King’s headsman' },
      log: {
        it: 'È il cavaliere che esegue le condanne a morte del re. Il Re Folle gli fece strappare la lingua, e da allora non parla più. Quando Sansa Stark lo incontra, il suo aspetto la spaventa.',
        en: 'He is the knight who carries out the king’s death sentences. The Mad King had his tongue torn out, and he has not spoken since. When Sansa Stark meets him, his looks frighten her.',
      },
      status: [{ episode: 2, chapter: 16, value: 'alive' }],
      affiliation: [
        {
          episode: 2,
          chapter: 16,
          value: { it: 'Corte del re', en: 'The king’s court' },
        },
      ],
    },
    'barristan-selmy': {
      relationships: season1Relationships['barristan-selmy'],
      chronicle: season1Chronicles['barristan-selmy'],
      role: [
        {
          episode: 3,
          chapter: 16,
          value: {
            it: 'Lord comandante della Guardia Reale',
            en: 'Lord Commander of the Kingsguard',
          },
        },
        {
          episode: 8,
          chapter: 58,
          value: {
            it: 'Cavaliere congedato dalla Guardia Reale',
            en: 'Knight dismissed from the Kingsguard',
          },
        },
        // #1639: in "Valar Dohaeris" (episode 21) he saves Daenerys in
        // Astapor, gives his name and offers her his service; "Walk of
        // Punishment" (episode 23) first shows him in it, advising her with
        // Jorah, and she tells them both how to advise her. The show's
        // alone: the books bring him to her as Arstan Whitebeard, a record
        // of its own, and say who he is only in Daenerys V of A Storm of
        // Swords (chapter 201), the scene episode 21 adapts, which orders it.
        {
          episode: 23,
          chapter: 201,
          source: 'episode',
          value: {
            it: 'Cavaliere al servizio di Daenerys',
            en: 'Knight in Daenerys’s service',
          },
        },
        // #1754: the books' side. Arstan Whitebeard, a record of his own,
        // says who he is in Daenerys V (site chapter 201) and swears his
        // sword to Daenerys, who sends him away; in Daenerys VI (215) she
        // forgives him and takes his sword (A Wiki of Ice and Fire,
        // Chapters 57 and 71). "The Mountain and the Viper" (episode 38),
        // where the show's Daenerys keeps him and banishes Jorah, orders it.
        {
          episode: 38,
          chapter: 215,
          source: 'chapter',
          value: {
            it: 'Cavaliere al servizio di Daenerys',
            en: 'Knight in Daenerys’s service',
          },
        },
        // #1988: the books alone. In Daenerys I of A Dance with Dragons (site
        // 274) he is Lord Commander of her Queensguard (A Wiki of Ice and
        // Fire, Chapter 2). No season-6 episode lists the chapter, so 51, at
        // the same point of the stage, orders it.
        {
          episode: 51,
          chapter: 274,
          source: 'chapter',
          value: {
            it: 'Lord comandante della Guardia della Regina di Daenerys',
            en: 'Lord Commander of Daenerys’s Queensguard',
          },
        },
        // #1955: the books alone (the show's Barristan dies at 44). In The
        // Queen's Hand (Chapter 70, site 342) he heads, as the queen's Hand,
        // the council that rules Meereen until Daenerys returns (A Wiki of
        // Ice and Fire, Chapter 70). "No One" (58), the first season-6
        // episode that lists the chapter, only orders it.
        {
          episode: 58,
          chapter: 342,
          source: 'chapter',
          value: {
            it: 'Primo Cavaliere della regina, a capo del consiglio che governa Meereen',
            en: 'Hand of the Queen, at the head of the council ruling Meereen',
          },
        },
      ],
      // Log lengthened for #1831 with what both media hold by episode 3 and site
      // chapter 16, which meet him in different scenes (the Red Keep on screen,
      // the road south in the books), so the story keeps what both establish.
      // Show: “Lord Snow” (GOT103): the Lord Commander of the Kingsguard with
      // Robert and Jaime. Books: the Ice and Fire Wiki’s Sansa I (site 16): Ser
      // Barristan Selmy riding out to escort the king back to King’s Landing;
      // the Kingsguard and its white cloaks, and Jaime among them, come earlier
      // in the book.
      log: {
        it: 'Ser Barristan Selmy è il Lord Comandante della Guardia reale, i cavalieri che hanno giurato di proteggere il re, e come i suoi confratelli veste di bianco. È un cavaliere anziano, ma ancora forte. Serve re Robert, che è andato a Grande Inverno per fare del suo vecchio amico Eddard Stark il suo nuovo Primo Cavaliere. Tra i cavalieri al comando di Barristan c’è il fratello della regina, ser Jaime Lannister.',
        en: 'Ser Barristan Selmy is the Lord Commander of the Kingsguard, the knights sworn to protect the king, and like his brothers he wears white. He is an old knight, but still strong. He serves King Robert, who has travelled to Winterfell to make his old friend Eddard Stark his new Hand. Among the knights under Barristan’s command is the queen’s brother, Ser Jaime Lannister.',
      },
      status: [
        { episode: 3, chapter: 16, value: 'alive' },
        { episode: 44, chapter: 344, source: 'episode', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 3,
          chapter: 16,
          factions: ['kingsguard'],
          value: { it: 'Guardia reale', en: 'Kingsguard' },
        },
        {
          episode: 8,
          chapter: 58,
          formerFactions: ['kingsguard'],
          value: { it: 'Ex Guardia reale', en: 'Formerly of the Kingsguard' },
        },
        // #1639: the show's alone, as his role step above.
        {
          episode: 23,
          chapter: 201,
          source: 'episode',
          value: {
            it: 'Al servizio di Daenerys Targaryen',
            en: 'Daenerys Targaryen’s service',
          },
        },
        // #1754: the books' side, as his role step above.
        {
          episode: 38,
          chapter: 215,
          source: 'chapter',
          value: {
            it: 'Al servizio di Daenerys Targaryen',
            en: 'Daenerys Targaryen’s service',
          },
        },
      ],
    },
    'syrio-forel': {
      relationships: season1Relationships['syrio-forel'],
      chronicle: season1Chronicles['syrio-forel'],
      role: {
        it: 'Maestro di spada di Arya Stark',
        en: 'Arya Stark’s sword master',
      },
      log: {
        it: 'Eddard Stark lo assume perché insegni a sua figlia Arya a usare la spada. Le insegna il modo di combattere di Braavos, partendo da una spada di legno. Per tutti gli altri, le loro sono lezioni di danza.',
        en: 'Eddard Stark hires him to teach his daughter Arya to use a sword. He teaches her the Braavosi way of fighting, starting with a wooden sword. To everyone else, these are dancing lessons.',
      },
      status: [
        { episode: 3, chapter: 23, value: 'alive' },
        { episode: 8, chapter: 51, value: 'presumed-dead' },
      ],
      affiliation: [
        {
          episode: 3,
          chapter: 23,
          value: {
            it: 'Al servizio di Casa Stark',
            en: 'In House Stark’s service',
          },
        },
      ],
    },
    'petyr-baelish': {
      relationships: season1Relationships['petyr-baelish'],
      chronicle: season1Chronicles['petyr-baelish'],
      role: [
        {
          episode: 3,
          chapter: 19,
          value: { it: 'Maestro del conio', en: 'Master of coin' },
        },
        // The king rewards him with Harrenhal for the Tyrell alliance:
        // "Valar Morghulis" (episode 20) and, unconfirmed, Sansa VIII
        // (chapter 139), the court of rewards.
        {
          episode: 20,
          chapter: 139,
          value: {
            it: 'Maestro del conio e lord di Harrenhal',
            en: 'Master of coin and Lord of Harrenhal',
          },
        },
        // Stage 3 (#1634): bound for the Vale to wed Lysa Arryn, he gives up
        // the coin to Tyrion at the small council of "Walk of Punishment"
        // (episode 23) and Tyrion III (chapter 163).
        {
          episode: 23,
          chapter: 163,
          value: {
            it: 'Lord di Harrenhal e pretendente di Lysa Arryn',
            en: 'Lord of Harrenhal and suitor to Lysa Arryn',
          },
        },
        // Stage 4 (#1749): Lysa weds him the day he comes, "First of His
        // Name" (episode 35) and Sansa VI (chapter 212).
        {
          episode: 35,
          chapter: 212,
          value: {
            it: 'Lord di Harrenhal e marito di Lysa Arryn',
            en: 'Lord of Harrenhal and husband of Lysa Arryn',
          },
        },
        // She falls through the Moon Door, "Mockingbird" (episode 37) and
        // Sansa VII (chapter 224). Lord Protector of the Vale is not filed:
        // neither medium gives him the title inside the stage in the pages
        // read.
        {
          episode: 37,
          chapter: 224,
          value: {
            it: 'Lord di Harrenhal e vedovo di Lysa Arryn',
            en: 'Lord of Harrenhal and widower of Lysa Arryn',
          },
        },
        // Stage 5 (#1846), the books' alone: in Sansa I of A Feast for Crows
        // (chapter 236) Lord Nestor Royce tells him that Yohn Royce is
        // gathering lords to remove him as Lord Protector of the Vale (A
        // Wiki of Ice and Fire, Chapter 10). The show names the title later
        // (the Game of Thrones Wiki cites it to episode 67; owner check), so
        // this step is the books' for now; episode 41, the season's first
        // Vale episode, only orders it.
        {
          episode: 41,
          chapter: 236,
          source: 'chapter',
          value: {
            it: 'Lord Protettore della Valle e lord di Harrenhal',
            en: 'Lord Protector of the Vale and Lord of Harrenhal',
          },
        },
      ],
      // Log lengthened for #1831 with what both media hold by episode 3 and site
      // chapter 19. Show: season 1 episode 3 (GOT103): master of coin, his man
      // spotting Catelyn, the brothel he owns where Varys waits, the dagger lost
      // in a wager to Tyrion and his promise of help. Books: the Ice and Fire
      // Wiki’s Catelyn IV (site 19) and the 3/19 book story: the City Watch
      // bringing her to him, their youth together, Varys joining them, the
      // dagger lost to Tyrion at a tourney, and the move to one of his brothels.
      log: {
        it: 'Petyr Baelish, detto Ditocorto, siede nel Concilio ristretto del re come maestro del conio. Conosce Catelyn Stark fin da quando erano ragazzi. Catelyn arriva in segreto ad Approdo del Re con il pugnale usato contro suo figlio Bran. La notizia del suo arrivo giunge a Petyr, e lei viene condotta da lui. Anche Varys, che siede con lui nel Concilio ristretto, viene a sapere di lei. Petyr riconosce il pugnale: era suo, finché non lo ha perso in una scommessa con Tyrion Lannister, il fratello della regina. Offre a Catelyn il suo aiuto, e la tiene nascosta in uno dei suoi bordelli.',
        en: 'Petyr Baelish, called Littlefinger, sits on the king’s small council as master of coin. He has known Catelyn Stark since they were young. Catelyn comes to King’s Landing in secret, carrying the dagger that was used against her son Bran. Word of her arrival reaches Petyr, and she is brought to him. Varys, who sits with him on the council, learns of her too. Petyr recognises the dagger: it used to be his, until he lost it in a wager to Tyrion Lannister, the queen’s brother. He offers Catelyn his help, and keeps her hidden in one of his brothels.',
      },
      status: [
        { episode: 3, chapter: 19, value: 'alive' },
        { episode: 67, chapter: 344, source: 'episode', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 3,
          chapter: 19,
          value: { it: 'Concilio ristretto', en: 'Small council' },
        },
      ],
    },
    'varys': {
      relationships: season1Relationships.varys,
      chronicle: season1Chronicles.varys,
      role: [
        // The books first name his office at Eddard IV's council (site
        // chapter 21, Chapter 20), the show at his gate, "Lord Snow" (episode
        // 3). The step stays at his gate: a role opens on its record in both
        // media, and one episode holds one step (verifier, #2506).
        {
          episode: 3,
          chapter: 19,
          value: { it: 'Maestro dei sussurri', en: 'Master of whisperers' },
        },
        // #1848, stage 5: gone from the court since he got Tyrion out of the
        // city. "The Wars To Come" (episode 41) has him in Pentos with
        // Tyrion, unable to go back to King's Landing; Cersei I of A Feast
        // for Crows (site chapter 229, Chapter 3) has Cersei find him absent
        // from the Red Keep and send Ser Meryn to find him (Game of Thrones
        // Wiki, the episode; A Wiki of Ice and Fire, Chapter 3).
        {
          episode: 41,
          chapter: 229,
          value: {
            it: 'Maestro dei sussurri, sparito dalla Fortezza Rossa',
            en: 'Master of whisperers, vanished from the Red Keep',
          },
        },
        // Qyburn takes his place on the small council at the pair of
        // Qyburn's own step in `season-3.ts`: "The House of Black and White"
        // (episode 42) and Cersei IV (site chapter 243, Chapter 17), where
        // Qyburn "has replaced Varys on the council" (A Wiki of Ice and Fire).
        {
          episode: 42,
          chapter: 243,
          value: {
            it: 'Ex maestro dei sussurri, sparito dalla Fortezza Rossa',
            en: 'Former master of whisperers, vanished from the Red Keep',
          },
        },
        // The show's alone: he walks up to Tyrion on the walls of Meereen
        // and offers his little birds to help run the city, "Mother's Mercy"
        // (episode 50; Game of Thrones Wiki, the episode and Varys), ordered
        // at The Queensguard (327), as Tyrion's step of the same episode.
        {
          episode: 50,
          chapter: 327,
          source: 'episode',
          value: {
            it: 'Ex maestro dei sussurri, giunto a Meereen per affiancare Tyrion Lannister',
            en: 'Former master of whisperers, come to Meereen to join Tyrion Lannister',
          },
        },
        // #1955: the show alone, ordered at 344: no Dance chapter tells it.
        // In "No One" (58) he leaves Meereen on a secret errand, to find
        // Daenerys friends in Westeros; in "The Winds of Winter" (60) he
        // stands beside her on the flagship as her fleet sails west (Game of
        // Thrones Wiki, the two episodes and Varys).
        {
          episode: 58,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Ex maestro dei sussurri, partito per Westeros in cerca di alleati per Daenerys',
            en: 'Former master of whisperers, gone to Westeros to find Daenerys allies',
          },
        },
        {
          episode: 60,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Consigliere di Daenerys, in viaggio con la sua flotta verso Westeros',
            en: 'Adviser to Daenerys, sailing west with her fleet',
          },
        },
        // Stage 6 (#1983), the books' own: he comes out of hiding in the Red
        // Keep and kills Ser Kevan, in A Dance with Dragons' epilogue (site
        // chapter 344; A Wiki of Ice and Fire, Epilogue). "The Winds of
        // Winter" (episode 60), which adapts the epilogue, only orders it.
        {
          episode: 60,
          chapter: 344,
          source: 'chapter',
          value: {
            it: 'Ex maestro dei sussurri, tornato in segreto nella Fortezza Rossa',
            en: 'Former master of whisperers, back in the Red Keep in secret',
          },
        },
        // Stage 7 (#2550), the show's alone: he lands on Dragonstone with
        // Daenerys, "Dragonstone" (episode 61). Chapter 344 only orders it.
        {
          episode: 61,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Consigliere di Daenerys a Roccia del Drago',
            en: 'Adviser to Daenerys on Dragonstone',
          },
        },
        // Stage 8 (#2633), the show's alone: he has come north to Winterfell with
        // Daenerys, "Winterfell" (episode 68), so "on Dragonstone" no longer
        // holds. Chapter 344 only orders it.
        {
          episode: 68,
          chapter: 344,
          source: 'episode',
          value: { it: 'Consigliere di Daenerys', en: 'Adviser to Daenerys' },
        },
      ],
      log: {
        it: 'Siede nel Concilio ristretto, e i suoi informatori gli riferiscono ciò che accade in città. Sa che Catelyn è arrivata in segreto e si unisce al suo incontro con Ditocorto per esaminare il pugnale.',
        en: 'He sits on the small council, and his informers tell him what happens in the city. He knows Catelyn has arrived in secret and joins her meeting with Littlefinger to look at the dagger.',
      },
      status: [
        { episode: 3, chapter: 19, value: 'alive' },
        { episode: 72, chapter: 344, source: 'episode', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 3,
          chapter: 19,
          value: { it: 'Concilio ristretto', en: 'Small council' },
        },
        // #1848, the show's alone: in Pentos he tells Tyrion that he and
        // Illyrio have worked in secret to restore House Targaryen, "The Wars
        // To Come" (episode 41; Game of Thrones Wiki, the episode and Varys).
        // Cersei II of A Feast for Crows (233), which the episode adapts,
        // only orders it, before the books' own step at 243, so that a
        // reader of the books could never reach it in their place.
        {
          episode: 41,
          chapter: 233,
          source: 'episode',
          value: {
            it: 'Sostenitore di Casa Targaryen',
            en: 'Supporter of House Targaryen',
          },
        },
        // The books' alone: off the council once Qyburn has his seat, at the
        // pair of his role step above; A Feast for Crows tells nothing of
        // whom he serves. Episode 42 only orders it.
        {
          episode: 42,
          chapter: 243,
          source: 'chapter',
          value: {
            it: 'Ex membro del concilio ristretto',
            en: 'Former member of the small council',
          },
        },
        // Stage 6 (#1983), the books' own: he tells the dying Kevan that he
        // works for a Targaryen's return to the throne, in A Dance with
        // Dragons' epilogue (site chapter 344; A Wiki of Ice and Fire,
        // Epilogue). Episode 60, which adapts the epilogue, only orders it.
        {
          episode: 60,
          chapter: 344,
          source: 'chapter',
          value: {
            it: 'Sostenitore di Casa Targaryen',
            en: 'Supporter of House Targaryen',
          },
        },
      ],
    },
    'pycelle': {
      relationships: season1Relationships.pycelle,
      chronicle: season1Chronicles.pycelle,
      role: { it: 'Gran maestro', en: 'Grand Maester' },
      log: {
        it: 'È il gran maestro e siede da molti anni nel Concilio ristretto. Quando Eddard Stark arriva ad Approdo del Re come nuovo Primo Cavaliere, lo accoglie insieme al resto del Concilio.',
        en: 'He is the Grand Maester and has sat on the small council for many years. When Eddard Stark arrives in King’s Landing as the new Hand, he receives him with the rest of the council.',
      },
      status: [
        { episode: 3, chapter: 21, value: 'alive' },
        // Tyrion has him thrown in a cell for carrying his plan to the queen:
        // "What Is Dead May Never Die" (episode 13) and Tyrion VI (chapter
        // 99).
        { episode: 13, chapter: 99, value: 'imprisoned' },
        // Freed at the queen's demand: the show in "Garden of Bones" (episode
        // 14), the books in Tyrion VII (chapter 103), where Tyrion tells
        // Lancel the queen may have him, though not back on the council
        // (#1617).
        { episode: 14, chapter: 103, value: 'alive' },
        // Killed in both media (#1983): Qyburn's little birds in "The Winds
        // of Winter" (episode 60), and in A Dance with Dragons' epilogue
        // (site chapter 344) Ser Kevan, struck by Varys's crossbow bolt, sees
        // him dead at his table. The episode adapts the epilogue (Game of
        // Thrones Wiki, the episode; A Wiki of Ice and Fire, Epilogue).
        { episode: 60, chapter: 344, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 3,
          chapter: 21,
          value: { it: 'Concilio ristretto', en: 'Small council' },
        },
      ],
    },
    'sandor-clegane': {
      relationships: season1Relationships['sandor-clegane'],
      chronicle: season1Chronicles['sandor-clegane'],
      role: [
        {
          episode: 4,
          chapter: 5,
          value: {
            it: 'Guardia del corpo del principe Joffrey',
            en: 'Prince Joffrey’s bodyguard',
          },
        },
        {
          episode: 8,
          chapter: 58,
          value: {
            it: 'Membro della Guardia Reale',
            en: 'Member of the Kingsguard',
          },
        },
        // He leaves the battle and the white cloak: "Blackwater" (episode 19)
        // and Sansa VII (chapter 136), where he leaves the cloak in Sansa's
        // chamber. Tyrion XIII (133) has him refuse the sortie, not the
        // Kingsguard (A Wiki of Ice and Fire).
        {
          episode: 19,
          chapter: 136,
          value: {
            it: 'Disertore della Guardia Reale',
            en: 'Deserter from the Kingsguard',
          },
        },
        // Stage 6 (#1959), the show's alone, with his status at 57: the septon
        // who nursed him is hanged and his people are killed while he cuts wood
        // in "The Broken Man" (episode 57), and Beric Dondarrion asks him to
        // join his men in "No One" (58) (Game of Thrones Wiki, the two
        // episodes). The septon's name is pending, so the text leaves it out.
        // No chapter tells either, so 344 orders them.
        {
          episode: 57,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Sopravvissuto al massacro della comunità che lo aveva accolto',
            en: 'Survivor of the massacre of the community that took him in',
          },
        },
        {
          episode: 58,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Invitato a unirsi alla Fratellanza senza vessilli',
            en: 'Asked to join the Brotherhood Without Banners',
          },
        },
        // Stage 7 (#2550), the show's alone: he rides north with the
        // Brotherhood, "Dragonstone" (episode 61), and joins Jon Snow's party
        // beyond the Wall, "Eastwatch" (episode 65). Chapter 344 only orders
        // both. His affiliation stays "No allegiance": #2573 adds no
        // membership.
        {
          episode: 61,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'In viaggio verso nord con la Fratellanza senza vessilli',
            en: 'Riding north with the Brotherhood Without Banners',
          },
        },
        // Stage 7 (#2550), the show's alone, as above.
        {
          episode: 65,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Nel gruppo di Jon Snow, partito oltre la Barriera per catturare un non morto',
            en: 'In Jon Snow’s party, gone beyond the Wall to capture a wight',
          },
        },
        // Stage 7 (#2550, verifier correction), the show's alone: he brings
        // the wight to the Dragonpit in King's Landing, "The Dragon and the
        // Wolf" (episode 67). Chapter 344 only orders it.
        {
          episode: 67,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Giunto ad Approdo del Re con il non morto catturato oltre la Barriera',
            en: 'Come to King’s Landing with the wight captured beyond the Wall',
          },
        },
        // Stage 8 (#2633), the show's alone: he rides into Winterfell with Jon's
        // and Daenerys's host, "Winterfell" (episode 68). Chapter 344 only
        // orders it.
        {
          episode: 68,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Giunto a Grande Inverno con Jon Snow e Daenerys',
            en: 'Come to Winterfell with Jon Snow and Daenerys',
          },
        },
        // Stage 8 (#2633), the show's alone: he rides down the Kingsroad for his
        // unfinished business with Gregor, "The Last of the Starks" (episode 71).
        // Chapter 344 only orders it.
        {
          episode: 71,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Partito verso sud per fare i conti con il fratello Gregor',
            en: 'Gone south to settle things with his brother Gregor',
          },
        },
      ],
      log: {
        it: 'Arriva a Grande Inverno con il seguito del re. È un uomo enorme, al servizio del principe Joffrey.',
        en: 'He comes to Winterfell with the king’s party. He is a huge man in the service of Prince Joffrey.',
      },
      status: [
        { episode: 4, chapter: 5, value: 'alive' },
        // Stage 3 (#1636): the outlaws bring him in as a prisoner in "Dark
        // Wings, Dark Words" (episode 22), the Mad Huntsman in Arya V
        // (chapter 173), split by medium so the pair does not anchor episode
        // 22 to chapter 173. He wins his trial by combat and goes free in
        // "Kissed by Fire" (episode 25); the books try him in Arya VI (178)
        // and tell him let go in Arya VII (183), the safe later pin.
        { episode: 22, chapter: 173, source: 'episode', value: 'captured' },
        { episode: 22, chapter: 173, source: 'chapter', value: 'captured' },
        { episode: 25, chapter: 183, value: 'alive' },
        // Arya leaves him dying, in each medium after its own fight: with
        // Brienne in "The Children" (episode 40), with Polliver and the
        // Tickler at the inn at the crossroads in Arya XIII (chapter 218).
        // Stage 4 (#1750) checked the pair and adds no step.
        { episode: 40, chapter: 218, value: 'presumed-dead' },
        { episode: 57, chapter: 344, source: 'episode', value: 'alive' },
        { episode: 72, chapter: 344, source: 'episode', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 4,
          chapter: 5,
          factions: ['house-lannister'],
          value: { it: 'Casa Lannister', en: 'House Lannister' },
        },
        {
          episode: 8,
          chapter: 58,
          factions: ['kingsguard'],
          value: { it: 'Guardia reale', en: 'Kingsguard' },
        },
        {
          episode: 19,
          chapter: 136,
          value: { it: 'Nessuna fedeltà', en: 'No allegiance' },
        },
      ],
    },
    'janos-slynt': {
      relationships: season1Relationships['janos-slynt'],
      chronicle: season1Chronicles['janos-slynt'],
      role: [
        {
          episode: 4,
          chapter: 28,
          value: {
            it: 'Comandante della Guardia cittadina',
            en: 'Commander of the City Watch',
          },
        },
        {
          episode: 8,
          chapter: 58,
          value: {
            it: 'Lord di Harrenhal, comandante della Guardia cittadina',
            en: 'Lord of Harrenhal, commander of the City Watch',
          },
        },
        // Tyrion has him arrested and sent to the Wall: "The Night Lands"
        // (episode 12) and Tyrion II (chapter 82).
        {
          episode: 12,
          chapter: 82,
          value: { it: 'Esiliato alla Barriera', en: 'Exiled to the Wall' },
        },
        // Stage 4 (#1752): a black brother at Castle Black, where he sits
        // in judgment of Jon. "Two Swords" (episode 31) has him on the
        // panel of five sworn brothers at Jon's hearing; in Jon IX (chapter
        // 213) he comes to Castle Black with Alliser Thorne and has Jon
        // thrown into an ice cell. His black cloak is drawn at the same
        // pair.
        {
          episode: 31,
          chapter: 213,
          value: {
            it: 'Confratello dei Guardiani della notte a Castello Nero',
            en: 'Brother of the Night’s Watch at Castle Black',
          },
        },
      ],
      log: {
        it: 'Comanda la Guardia cittadina di Approdo del Re. Con la città piena di gente venuta per il torneo, dice al Concilio ristretto che i suoi uomini non bastano. Eddard Stark gli presta venti guardie della sua casa e ordina di assumere altre cinquanta guardie cittadine.',
        en: 'He commands the City Watch of King’s Landing. With the city full of people come for the tourney, he tells the small council he has too few men. Eddard Stark lends him twenty of his own household guards and orders fifty more watchmen hired.',
      },
      status: [
        { episode: 4, chapter: 28, value: 'alive' },
        { episode: 43, chapter: 279, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 4,
          chapter: 28,
          factions: ['city-watch'],
          value: { it: 'Guardia cittadina', en: 'City Watch' },
        },
        // Stage 2 (#2027): out of the City Watch, at his role step's pin
        // ("Exiled to the Wall"): Tyrion has him arrested and shipped to the
        // Wall in "The Night Lands" (episode 12) and Tyrion II of A Clash of
        // Kings (Chapter 8, site 82). A former member, as Barristan is of the
        // Kingsguard; of the Night's Watch only from his arrival, below.
        {
          episode: 12,
          chapter: 82,
          formerFactions: ['city-watch'],
          value: {
            it: 'Ex Guardia cittadina',
            en: 'Formerly of the City Watch',
          },
        },
        // Stage 4 (#1752): a sworn brother of the Watch, as the role step
        // above.
        {
          episode: 31,
          chapter: 213,
          factions: ['nights-watch'],
          value: { it: 'Guardiani della notte', en: 'Night’s Watch' },
        },
      ],
    },
    'gendry': {
      relationships: season1Relationships.gendry,
      chronicle: season1Chronicles.gendry,
      role: [
        {
          episode: 4,
          chapter: 28,
          value: { it: 'Apprendista armaiolo', en: 'Armorer’s apprentice' },
        },
        // The show has him among Yoren's recruits in "Fire and Blood"
        // (episode 10); the books first in Arya I of A Clash of Kings
        // (chapter 75, #1465).
        {
          episode: 10,
          chapter: 75,
          value: {
            it: 'Recluta dei Guardiani della notte',
            en: 'Night’s Watch recruit',
          },
        },
        // Stage 3 (#1636): he stays with the outlaws as their smith, in
        // "Kissed by Fire" (episode 25) and Arya VII (chapter 183). The
        // books' Lord Beric also knights him there; the show does not, so
        // the shared role leaves the knighthood out.
        {
          episode: 25,
          chapter: 183,
          value: {
            it: 'Fabbro della Fratellanza senza vessilli',
            en: 'Smith of the Brotherhood Without Banners',
          },
        },
        // The show's alone, with his status: Melisandre's prisoner from "The
        // Climb" (episode 26), escaped from Dragonstone in "Mhysa" (episode
        // 30). Chapter 196 only orders both.
        {
          episode: 26,
          chapter: 196,
          source: 'episode',
          value: {
            it: 'Prigioniero di Melisandre',
            en: 'Melisandre’s prisoner',
          },
        },
        {
          episode: 30,
          chapter: 196,
          source: 'episode',
          value: {
            it: 'Fuggito da Roccia del Drago',
            en: 'Escaped from Dragonstone',
          },
        },
        // Stage 7 (#2550), the show's alone: Davos finds him at a forge in
        // King's Landing, and he joins Jon Snow's party beyond the Wall,
        // "Eastwatch" (episode 65). Chapter 344 only orders it.
        {
          episode: 65,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Fabbro unitosi a Jon Snow',
            en: 'Smith who has joined Jon Snow',
          },
        },
        // Stage 8 (#2633), the show's alone: at the feast Daenerys legitimizes him
        // as Gendry Baratheon and makes him Lord of Storm's End, "The Last of the
        // Starks" (episode 71). Chapter 344 only orders it. His affiliation
        // waits for the stage's factions child (#2659).
        {
          episode: 71,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Lord di Capo Tempesta, legittimato come Baratheon da Daenerys',
            en: 'Lord of Storm’s End, made a Baratheon by Daenerys',
          },
        },
      ],
      log: {
        it: 'Lavora nella bottega di un armaiolo di Approdo del Re. Eddard Stark va a trovarlo seguendo le tracce del precedente Primo Cavaliere e ammira un elmo che il ragazzo si è forgiato da solo. Guardandolo in viso, ci riconosce i tratti del re.',
        en: 'He works at an armorer’s forge in King’s Landing. Eddard Stark comes to see him, following the trail of the previous Hand, and admires a helm the boy made for himself. Looking at his face, he sees the king’s features in it.',
      },
      status: [
        { episode: 4, chapter: 28, value: 'alive' },
        // Taken by the Lannister soldiers after the fight at the holdfast in
        // "What Is Dead May Never Die" (episode 13), by Ser Gregor Clegane's
        // men in Arya V (chapter 93); out of Harrenhal with Arya and Hot Pie
        // in "The Prince of Winterfell" (episode 18) and Arya X (chapter 138).
        { episode: 13, chapter: 93, value: 'captured' },
        { episode: 18, chapter: 138, value: 'alive' },
        // The show's alone (#1636): the outlaws hand him to Melisandre for
        // gold in "The Climb" (episode 26), and Davos sets him free from
        // Dragonstone in "Mhysa" (episode 30). The books keep him with the
        // outlaws; chapter 196 only orders both.
        { episode: 26, chapter: 196, source: 'episode', value: 'captured' },
        { episode: 30, chapter: 196, source: 'episode', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 4,
          chapter: 28,
          value: {
            it: 'Bottega di un armaiolo, Approdo del Re',
            en: 'An armorer’s forge, King’s Landing',
          },
        },
        {
          episode: 10,
          chapter: 75,
          value: {
            it: 'Reclute dei Guardiani della notte',
            en: 'Night’s Watch recruits',
          },
        },
        // Stage 3 (#1636): with his role, "Kissed by Fire" (episode 25) and
        // Arya VII (chapter 183). The show's outlaws sell him to Melisandre
        // in "The Climb" (episode 26), the show's alone.
        {
          episode: 25,
          chapter: 183,
          value: {
            it: 'Fratellanza senza vessilli',
            en: 'Brotherhood Without Banners',
          },
        },
        {
          episode: 26,
          chapter: 196,
          source: 'episode',
          value: { it: 'Nessuna fedeltà', en: 'No allegiance' },
        },
        // Stage 8 (#2659), the show's alone: Daenerys legitimizes him as
        // Gendry Baratheon, Lord of Storm's End, and he tells Arya so, "The
        // Last of the Starks" (episode 71; Game of Thrones Wiki, Gendry).
        // Chapter 344 only orders it. The lordship is the ranks page's.
        {
          episode: 71,
          chapter: 344,
          source: 'episode',
          factions: ['house-baratheon'],
          value: { it: 'Casa Baratheon', en: 'House Baratheon' },
        },
      ],
    },
    'gregor-clegane': {
      relationships: season1Relationships['gregor-clegane'],
      chronicle: season1Chronicles['gregor-clegane'],
      role: [
        { episode: 4, chapter: 30, value: { it: 'Cavaliere', en: 'Knight' } },
        {
          episode: 6,
          chapter: 44,
          value: {
            it: 'Cavaliere privato di terre e titoli dal Primo Cavaliere',
            en: 'Knight stripped of his lands and titles by the Hand',
          },
        },
        // Show only: Tywin leaves him castellan of Harrenhal in "The Prince of
        // Winterfell" (episode 18). The books leave the castle to Amory Lorch
        // in Arya VIII (chapter 112), which only orders this step (#1465).
        {
          episode: 18,
          chapter: 112,
          source: 'episode',
          value: {
            it: 'Castellano di Harrenhal',
            en: 'Castellan of Harrenhal',
          },
        },
        // Stage 4 (#1748): the queen names him her champion when Tyrion
        // demands a trial by combat, "Mockingbird" (episode 37) and Tyrion X
        // (chapter 214). In Tyrion IX (210) Kevan only foretells it (owner
        // check).
        {
          episode: 37,
          chapter: 214,
          value: {
            it: 'Campione della regina Cersei nel processo per combattimento',
            en: 'Queen Cersei’s champion in the trial by combat',
          },
        },
      ],
      log: {
        it: 'Giostra al torneo in onore del nuovo Primo Cavaliere e uccide con la lancia un giovane cavaliere. Da ragazzi, spinse il viso del fratello minore nel fuoco per un giocattolo, e le cicatrici si vedono ancora.',
        en: 'He jousts in the tourney for the new Hand and kills a young knight with his lance. When they were boys, he pushed his younger brother’s face into a fire over a toy, and the scars still show.',
      },
      // Both media kill him, years apart: the show in "The Bells" (episode
      // 72), the books by the venom: Cersei II (233) has him dying, and
      // Cersei IV (243) sends his head to Dorne as promised. A Wiki of Ice
      // and Fire's Gregor Clegane page (read through Firecrawl, not cached)
      // cites 243 for his death (#1287, #1836).
      status: [
        { episode: 4, chapter: 30, value: 'alive' },
        // Deliberately one entry for two different deaths, one per medium,
        // so each reads its own pin; episode 72 and chapter 243 are not the
        // same moment of the story. The engine still reads the pair as an
        // anchor for the chapter table. That can only add fog: it lowers
        // `episodeAtChapter` and never opens anything early. Today Janos
        // Slynt's 43/279 entry dominates it anyway.
        { episode: 72, chapter: 243, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 4,
          chapter: 30,
          value: { it: 'Casa Clegane', en: 'House Clegane' },
        },
        // #2031, the show's alone: Qyburn presents an unnamed giant as the
        // newest Kingsguard in "Mother's Mercy" (50). "No One" (58) is the
        // first episode page that calls Gregor the Kingsguard, when he
        // beheads one of the Faith Militant at Cersei's side (Game of Thrones
        // Wiki, "No One"); 52 and 56 name him without the white cloak.
        // Chapter 344 orders it: the books' giant is Robert Strong.
        {
          episode: 58,
          chapter: 344,
          source: 'episode',
          factions: ['kingsguard'],
          value: { it: 'Guardia reale', en: 'Kingsguard' },
        },
      ],
    },
    'loras-tyrell': {
      relationships: season1Relationships['loras-tyrell'],
      chronicle: season1Chronicles['loras-tyrell'],
      role: [
        { episode: 5, chapter: 30, value: { it: 'Cavaliere', en: 'Knight' } },
        // Stage 2 (#1464): one of King Renly's guard, unhorsed by Brienne
        // in "What Is Dead May Never Die" (episode 13) and Catelyn II of A
        // Clash of Kings (chapter 96).
        {
          episode: 13,
          chapter: 96,
          value: { it: 'Guardia di re Renly', en: 'Guard of King Renly' },
        },
        // Renly is killed: "The Ghost of Harrenhal" (episode 15) and
        // Catelyn IV (chapter 107).
        {
          episode: 15,
          chapter: 107,
          value: {
            it: 'Ex guardia di re Renly',
            en: 'Former guard of King Renly',
          },
        },
        // Books only: named to Joffrey's Kingsguard at the court after the
        // battle, Sansa VIII (chapter 139). The show's "Valar Morghulis"
        // (episode 20) has him at that court but names him to no guard.
        {
          episode: 20,
          chapter: 139,
          source: 'chapter',
          value: {
            it: 'Cavaliere della Guardia reale',
            en: 'Knight of the Kingsguard',
          },
        },
      ],
      // Log lengthened for #1831 with what both media hold by episode 5 and site
      // chapter 30. Show: “The Wolf and the Lion” (GOT105) has the Knight of
      // Flowers giving Sansa a flower before his joust and winning it;
      // “Cripples, Bastards, and Broken Things” (GOT104) has Gregor killing Ser
      // Hugh in the Hand’s tourney. Books: the Ice and Fire Wiki’s Sansa II
      // (site 30): Hugh’s death at Gregor’s hands, Loras’s victory over Robar
      // Royce and the favour Sansa takes from the Knight of Flowers; the roses
      // are the 5/30 book story’s.
      log: {
        it: 'Ser Loras Tyrell è un giovane cavaliere di Casa Tyrell, detto il Cavaliere dei Fiori, molto ammirato nelle giostre. Partecipa al torneo indetto ad Approdo del Re in onore del nuovo Primo Cavaliere del Re, Eddard Stark. Davanti alla folla regala una rosa alla figlia maggiore di Eddard, Sansa, promessa sposa del principe Joffrey. Loras vince nella lizza. È lo stesso torneo in cui ser Gregor Clegane, detto la Montagna, uccide con la sua lancia il giovane cavaliere Hugh della Valle, davanti alla folla.',
        en: 'Ser Loras Tyrell is a young knight of House Tyrell, known as the Knight of Flowers, and much admired in the lists. He rides in the tourney held in King’s Landing in honour of the new Hand of the King, Eddard Stark. Before the crowd he gives a rose to Eddard’s elder daughter, Sansa, who is betrothed to Prince Joffrey. Loras wins in the lists. It is the same tourney in which Ser Gregor Clegane, called the Mountain, kills the young knight Hugh of the Vale with his lance, in front of the crowd.',
      },
      status: [
        { episode: 5, chapter: 30, value: 'alive' },
        // Stage 5 (#1842), show only: Lancel's Faith Militant drag him from
        // the practice yard to the Great Sept's cells in "Sons of the Harpy"
        // (episode 44). The books never arrest him (he leads the assault on
        // Dragonstone instead); chapter 258, Cersei VII, the chapter the
        // episode adapts for him, only orders it.
        { episode: 44, chapter: 258, source: 'episode', value: 'captured' },
        { episode: 60, chapter: 344, source: 'episode', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 5,
          chapter: 30,
          factions: ['house-tyrell'],
          value: { it: 'Casa Tyrell', en: 'House Tyrell' },
        },
        // Stage 2 correction (#2029, independent verifier): the books name
        // him to Joffrey's Kingsguard in Sansa VIII (chapter 139), as his
        // role step above; his birth house stays (owner, 2026-12-28, #2495).
        // The show never makes him a knight of the Kingsguard.
        {
          episode: 20,
          chapter: 139,
          source: 'chapter',
          factions: ['kingsguard', 'house-tyrell'],
          value: {
            it: 'Guardia reale, nato in Casa Tyrell',
            en: 'Kingsguard, born into House Tyrell',
          },
        },
      ],
    },
    'daenerys-targaryen': {
      relationships: season1Relationships['daenerys-targaryen'],
      chronicle: season1Chronicles['daenerys-targaryen'],
      role: [
        {
          episode: 1,
          chapter: 4,
          value: {
            it: 'Principessa della Casa Targaryen, in esilio',
            en: 'Princess of House Targaryen, in exile',
          },
        },
        // The show weds her in episode 1, its own gate: the step opens one
        // episode late because episodes must strictly increase.
        {
          episode: 2,
          chapter: 12,
          value: {
            it: 'Khaleesi, moglie di Drogo',
            en: 'Khaleesi, Drogo’s wife',
          },
        },
        {
          episode: 10,
          chapter: 73,
          value: {
            it: 'Khaleesi a capo del proprio khalasar',
            en: 'Khaleesi at the head of her own khalasar',
          },
        },
        // #1639: she buys the Unsullied of Astapor and turns them on their
        // masters, in "And Now His Watch Is Ended" (episode 24) and Daenerys
        // III of A Storm of Swords (chapter 171).
        {
          episode: 24,
          chapter: 171,
          value: {
            it: 'Khaleesi a capo del suo khalasar e degli Immacolati',
            en: 'Khaleesi at the head of her khalasar and the Unsullied',
          },
        },
        // #1754: Meereen taken, she stays to rule it. "First of His Name"
        // (episode 35): told that Astapor and Yunkai have fallen back into
        // slavery, she decides to stay in Meereen and rule as its queen
        // (Game of Thrones Wiki, "First of His Name"). Books: Daenerys VI
        // (site chapter 215), in the Great Pyramid after the city's fall,
        // the same news from Astapor and the same choice (A Wiki of Ice and
        // Fire, Chapter 71).
        {
          episode: 35,
          chapter: 215,
          value: {
            it: 'Regina al governo di Meereen',
            en: 'Queen ruling Meereen',
          },
        },
        // #1847: betrothed to Hizdahr zo Loraq. "Kill the Boy" (episode
        // 45): she tells him in his cell that she will marry him (Game of
        // Thrones Wiki, the episode). Books: Daenerys V of A Dance with
        // Dragons (site chapter 302), where he is "her betrothed" and she
        // resolves to marry him (A Wiki of Ice and Fire, Chapter 30), a
        // later book threshold kept (#852).
        {
          episode: 45,
          chapter: 302,
          value: {
            it: 'Regina al governo di Meereen, promessa sposa di Hizdahr zo Loraq',
            en: 'Queen ruling Meereen, betrothed to Hizdahr zo Loraq',
          },
        },
        // #1988, the books' alone: the wedding, in Daenerys VII of A Dance
        // with Dragons (site 315; A Wiki of Ice and Fire, Chapter 43). The
        // show's Hizdahr dies before one. No season-6 episode lists the
        // chapter, so 56, at the same point of the stage, orders it.
        {
          episode: 56,
          chapter: 315,
          source: 'chapter',
          value: {
            it: 'Regina al governo di Meereen, moglie di Hizdahr zo Loraq',
            en: 'Queen ruling Meereen, wife of Hizdahr zo Loraq',
          },
        },
        // #1847: Drogon comes down into the great fighting pit, and she
        // climbs on his back and flies out of Meereen: "The Dance of
        // Dragons" (episode 49) and Daenerys IX of A Dance with Dragons
        // (site chapter 324; A Wiki of Ice and Fire, Chapter 52), a later
        // book threshold kept (#852).
        {
          episode: 49,
          chapter: 324,
          value: {
            it: 'Regina di Meereen, volata via dalla città in groppa a Drogon',
            en: 'Queen of Meereen, flown out of the city on Drogon’s back',
          },
        },
        // #1988: in "Mother's Mercy" (episode 50) a khalasar surrounds her in
        // the grass where Drogon has brought her; in Daenerys X (site 343) a
        // khal finds her there with fifty of his riders (Game of Thrones
        // Wiki, the episode, which lists the chapter; A Wiki of Ice and Fire,
        // Chapter 71). The media differ on whose riders they are, so the
        // text does not say.
        {
          episode: 50,
          chapter: 343,
          value: {
            it: 'Regina di Meereen, trovata dai Dothraki nel Mare Dothraki',
            en: 'Queen of Meereen, found by the Dothraki in the Dothraki Sea',
          },
        },
        // #1955: the show alone, ordered at 344, since no Dance chapter
        // tells her Dothraki captivity or her return. "The Red Woman" (51):
        // two riders bring her to Khal Moro as a gift. "Book of the Stranger"
        // (54): she burns the khals in the temple of the dosh khaleen, and
        // the Dothraki of Vaes Dothrak bow to her. "The Winds of Winter"
        // (60): she names Tyrion her Hand and sails for Westeros with her
        // fleet (Game of Thrones Wiki, the three episodes and Moro).
        {
          episode: 51,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Regina di Meereen, prigioniera di khal Moro',
            en: 'Queen of Meereen, captive of Khal Moro',
          },
        },
        {
          episode: 54,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Regina di Meereen, alla guida dei khalasar dothraki',
            en: 'Queen of Meereen, at the head of the Dothraki khalasars',
          },
        },
        {
          episode: 60,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Regina in viaggio verso Westeros con la sua flotta',
            en: 'Queen sailing for Westeros with her fleet',
          },
        },
        // Stage 7 (#2550), the show's alone: she lands on Dragonstone,
        // "Dragonstone" (episode 61), and sets out for Winterfell with Jon
        // Snow, "The Dragon and the Wolf" (episode 67). Chapter 344 only
        // orders both.
        {
          episode: 61,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Regina sbarcata a Roccia del Drago',
            en: 'Queen landed on Dragonstone',
          },
        },
        // Stage 7 (#2550), the show's alone, as above.
        {
          episode: 67,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Regina diretta a Grande Inverno con Jon Snow',
            en: 'Queen bound for Winterfell with Jon Snow',
          },
        },
        // Stage 8 (#2633), the show's alone: she rides into Winterfell beside Jon,
        // "Winterfell" (episode 68). Chapter 344 only orders it.
        {
          episode: 68,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Regina giunta a Grande Inverno con Jon Snow',
            en: 'Queen come to Winterfell with Jon Snow',
          },
        },
        // Stage 8 (#2633), the show's alone: she sails back to Dragonstone, "The
        // Last of the Starks" (episode 71), and burns King's Landing after its
        // bells ring, "The Bells" (episode 72). Chapter 344 only orders both.
        {
          episode: 71,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Regina tornata a Roccia del Drago',
            en: 'Queen back on Dragonstone',
          },
        },
        // Stage 8 (#2633), the show's alone, as above.
        {
          episode: 72,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Regina che ha dato alle fiamme Approdo del Re',
            en: 'Queen who burned King’s Landing',
          },
        },
      ],
      // Log lengthened for #1831 with what both media hold by episode 1 and site
      // chapter 4. Show: the Pentos synopsis of season 1 episode 1 (GOT101):
      // exile with Illyrio, the father’s throne to retake, the marriage to
      // Drogo’s forty thousand for an army, the bath, Viserys looking her over,
      // Jorah as an exiled knight among the wedding guests, her refusal and the
      // threat about the men and their horses. Books: the Ice and Fire Wiki’s
      // Daenerys I page (site 4): the usurped throne, the bath by Illyrio’s
      // servants, Viserys finding her too thin, Jorah pointed out as a knight
      // who fled Robert’s punishment, her refusal and the threat about the
      // whole khalasar and their horses. “She wants to go home” came out in
      // review: that page does not say it.
      log: {
        it: 'Daenerys Targaryen e il fratello Viserys vivono in esilio a Pentos, ospiti del magistro Illyrio. Un tempo il loro padre sedeva sul Trono di Spade dei Sette Regni, e Viserys vuole riprenderselo. Per farlo gli serve un esercito, così ha promesso Daenerys in sposa a khal Drogo, un signore della guerra dothraki che guida quarantamila cavalieri. Prima di essere presentata al khal, Daenerys fa il bagno, e Viserys la squadra da capo a piedi. Ser Jorah Mormont, un cavaliere esiliato dai Sette Regni, è tra gli ospiti di Drogo a Pentos. Daenerys dice al fratello che non vuole sposare Drogo. Viserys risponde che la lascerebbe a tutti i quarantamila uomini di Drogo, e anche ai loro cavalli, pur di avere il suo esercito.',
        en: 'Daenerys Targaryen and her brother Viserys live in exile in Pentos, as guests of Magister Illyrio. Their father once sat on the Iron Throne of the Seven Kingdoms, and Viserys means to take it back. For that he needs an army, so he has arranged to marry Daenerys to Khal Drogo, a Dothraki warlord who leads forty thousand riders. Before she is presented to the khal, Daenerys is bathed, and Viserys looks her over. Ser Jorah Mormont, a knight exiled from the Seven Kingdoms, is one of Drogo’s guests in Pentos. Daenerys tells her brother that she does not want to marry Drogo. Viserys answers that he would let all forty thousand of Drogo’s men have her, and their horses too, if that is what it takes to get his army.',
      },
      status: [
        { episode: 1, chapter: 4, value: 'alive' },
        // #1955: the show alone, ordered at 344. Khal Moro's riders hold her
        // from "The Red Woman" (51) to "Book of the Stranger" (54), where she
        // walks out of the burning temple free (Game of Thrones Wiki).
        { episode: 51, chapter: 344, source: 'episode', value: 'captured' },
        { episode: 54, chapter: 344, source: 'episode', value: 'alive' },
        // Dies in "The Iron Throne" (episode 73), the show's alone.
        { episode: 73, chapter: 344, source: 'episode', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 1,
          chapter: 4,
          factions: ['house-targaryen'],
          value: { it: 'Casa Targaryen', en: 'House Targaryen' },
        },
        {
          episode: 2,
          chapter: 12,
          factions: ['house-targaryen'],
          value: {
            it: 'Casa Targaryen, khalasar di Drogo',
            en: 'House Targaryen, Drogo’s khalasar',
          },
        },
        {
          episode: 10,
          chapter: 73,
          factions: ['house-targaryen'],
          value: {
            it: 'Casa Targaryen, il suo khalasar',
            en: 'House Targaryen, her own khalasar',
          },
        },
        // #1639: the Unsullied, at the same pair as her role step.
        {
          episode: 24,
          chapter: 171,
          factions: ['house-targaryen'],
          value: {
            it: 'Casa Targaryen, il suo khalasar e gli Immacolati',
            en: 'House Targaryen, her khalasar and the Unsullied',
          },
        },
      ],
    },
    'viserys-targaryen': {
      relationships: season1Relationships['viserys-targaryen'],
      chronicle: season1Chronicles['viserys-targaryen'],
      role: {
        it: 'Pretendente in esilio al Trono di Spade',
        en: 'Exiled claimant to the Iron Throne',
      },
      log: {
        it: 'Si considera il legittimo re dei Sette Regni e vive in esilio con la sorella Daenerys. A Pentos, tramite il magistro Illyrio, combina le nozze di lei con khal Drogo. Quando la sorella si mostra riluttante, la minaccia.',
        en: 'He considers himself the rightful king of the Seven Kingdoms and lives in exile with his sister Daenerys. In Pentos, through Magister Illyrio, he arranges her marriage to Khal Drogo. When his sister holds back, he threatens her.',
      },
      status: [
        { episode: 1, chapter: 4, value: 'alive' },
        { episode: 6, chapter: 47, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 1,
          chapter: 4,
          factions: ['house-targaryen'],
          value: { it: 'Casa Targaryen', en: 'House Targaryen' },
        },
      ],
    },
    'drogo': {
      relationships: season1Relationships.drogo,
      chronicle: season1Chronicles.drogo,
      role: {
        it: 'Khal, a capo di un khalasar dothraki',
        en: 'Khal, leader of a Dothraki khalasar',
      },
      // Log lengthened for #1831 with what both media hold by episode 1 and site
      // chapter 4. Show: the Pentos synopsis of “Winter Is Coming” (GOT101): the
      // Free City of Pentos, the khalasar of forty thousand, the marriage
      // arranged for an army, Drogo riding to Illyrio’s estate to look at her,
      // her refusal and Viserys’s threat. Books: the Ice and Fire Wiki’s
      // Daenerys I page (site 4): Viserys hosted by Illyrio, a magister of the
      // Free City, the marriage alliance for the khal’s army, Illyrio leading
      // Drogo over to meet her at his manse, her refusal and the threat about
      // the forty thousand and their horses.
      log: {
        it: 'Drogo è un khal dothraki, a capo di un khalasar di quarantamila cavalieri, ed è arrivato nella Città Libera di Pentos. Con l’aiuto del magistro Illyrio, che ospita l’esule Viserys Targaryen e sua sorella, Viserys ha combinato le nozze tra Drogo e la sorella, Daenerys. In cambio Viserys si aspetta da Drogo un esercito, per riprendersi il Trono di Spade che un tempo era di suo padre. Drogo va a vedere la sposa che gli viene offerta. Lo stesso giorno Daenerys dice al fratello che non vuole sposare il khal. Viserys risponde che la lascerebbe a tutti i quarantamila uomini di Drogo, e anche ai loro cavalli, pur di avere il suo esercito.',
        en: 'Drogo is a Dothraki khal, the leader of a khalasar of forty thousand riders, and he has come to the Free City of Pentos. With the help of Magister Illyrio, who hosts the exiled Viserys Targaryen and his sister, Viserys has arranged for Drogo to marry his sister, Daenerys. In exchange, Viserys expects Drogo to give him an army, to take back the Iron Throne that once belonged to his father. Drogo comes to see the bride he is offered. On the same day, Daenerys tells her brother that she does not want to marry the khal. Viserys answers that he would let all forty thousand of Drogo’s men have her, and their horses too, if that is what it takes to get his army.',
      },
      status: [
        { episode: 1, chapter: 4, value: 'alive' },
        { episode: 10, chapter: 69, value: 'deceased' },
      ],
      affiliation: [
        { episode: 1, chapter: 4, value: { it: 'Dothraki', en: 'Dothraki' } },
      ],
    },
    'jorah-mormont': {
      relationships: season1Relationships['jorah-mormont'],
      chronicle: season1Chronicles['jorah-mormont'],
      role: [
        {
          episode: 1,
          chapter: 4,
          value: { it: 'Cavaliere in esilio', en: 'Exiled knight' },
        },
        // #1754: Daenerys banishes him from Meereen once she learns he
        // informed on her, in "The Mountain and the Viper" (episode 38;
        // Game of Thrones Wiki) and Daenerys VI (site chapter 215; A Wiki of
        // Ice and Fire, Chapter 71). Daenerys V (201) tells the books' side
        // of what he did and has her send him away from her, into the
        // sewers, without banishing him yet.
        {
          episode: 38,
          chapter: 215,
          value: {
            it: 'Cavaliere bandito da Daenerys',
            en: 'Knight banished by Daenerys',
          },
        },
        // #1848, stage 5: Tyrion and Varys's road. Every book side is A
        // Dance with Dragons (site 272 + its chapter N), a later threshold
        // kept (#852): nothing of it is told at 271.
        // He seizes Tyrion: "High Sparrow" (episode 43), on the Long Bridge
        // of Volantis, and Tyrion VII (Chapter 27, site 299), the first
        // chapter that names him as the captor; Tyrion VI (294) has the
        // seizure by an unnamed man. Tyrion's role steps at the same pair.
        {
          episode: 43,
          chapter: 299,
          value: {
            it: 'Cavaliere bandito da Daenerys, rapitore di Tyrion Lannister',
            en: 'Knight banished by Daenerys, Tyrion Lannister’s captor',
          },
        },
        // The show's alone: Malko's slavers take him and Tyrion in
        // "Unbowed, Unbent, Unbroken" (episode 46), ordered at Tyrion IX
        // (Chapter 40, site 312), as Tyrion's step is.
        {
          episode: 46,
          chapter: 312,
          source: 'episode',
          value: {
            it: 'Prigioniero di schiavisti, insieme a Tyrion Lannister',
            en: 'Captive of slavers, with Tyrion Lannister',
          },
        },
        // Sold with Tyrion to one master, Yezzan zo Qaggaz: "The Gift"
        // (episode 47) and Tyrion X (Chapter 47, site 319), as Tyrion's
        // step is.
        {
          episode: 47,
          chapter: 319,
          value: {
            it: 'Schiavo, comprato dallo stesso padrone di Tyrion Lannister',
            en: 'Slave, bought by the same master as Tyrion Lannister',
          },
        },
        // The show's alone (the books' steps, #1957, close the list).
        // Daenerys banishes him from the city again,
        // and he goes back to Yezzan of his own will to fight in the pits,
        // in "Hardhome" (episode 48; Game of Thrones Wiki, the episode,
        // Jorah Mormont and Yezzan zo Qaggaz, where Yezzan notes he is now
        // free), ordered at Tyrion XII (338), as Tyrion's step is.
        {
          episode: 48,
          chapter: 338,
          source: 'episode',
          value: {
            it: 'Cavaliere bandito di nuovo da Daenerys, tornato per scelta nelle fosse da combattimento',
            en: 'Knight banished again by Daenerys, back in the fighting pits by choice',
          },
        },
        // Last fighter standing in the melee of the great pit, before the
        // Sons of the Harpy attack, in "The Dance of Dragons" (episode 49),
        // ordered at Tyrion XI (Chapter 57, site 329), which the episode
        // page lists for the games.
        {
          episode: 49,
          chapter: 329,
          source: 'episode',
          value: {
            it: 'Cavaliere bandito da Daenerys, vincitore della mischia nella grande fossa',
            en: 'Knight banished by Daenerys, winner of the melee in the great pit',
          },
        },
        // He rides out of Meereen with Daario to find Daenerys, in
        // "Mother's Mercy" (episode 50), ordered at The Queensguard (327),
        // as #1847 orders Daario's "gone in search of Daenerys".
        {
          episode: 50,
          chapter: 327,
          source: 'episode',
          value: {
            it: 'Cavaliere bandito, partito con Daario Naharis in cerca di Daenerys',
            en: 'Banished knight, gone with Daario Naharis in search of Daenerys',
          },
        },
        // #1955: the show alone, ordered at 344: no Dance chapter tells it.
        // In "Book of the Stranger" (54) he and Daario steal into Vaes
        // Dothrak and find her there (Game of Thrones Wiki, the episode).
        {
          episode: 54,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Cavaliere bandito, ha ritrovato Daenerys a Vaes Dothrak',
            en: 'Banished knight, reunited with Daenerys in Vaes Dothrak',
          },
        },
        // #1955: the show alone, ordered at 344: no Dance chapter tells it.
        // In "The Door" (55) he shows Daenerys his greyscale and means to
        // leave her, and she commands him to find a cure and come back to
        // her (Game of Thrones Wiki, the episode and Jorah Mormont).
        {
          episode: 55,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Cavaliere mandato da Daenerys a cercare una cura per il morbo grigio',
            en: 'Knight sent by Daenerys to find a cure for his greyscale',
          },
        },
        // #1957, the books' alone, as Tyrion's steps of the same chapters:
        // taken in by the Second Sons in Tyrion XI (Chapter 57, site 329),
        // and on their register in Tyrion XII (Chapter 66, site 338), where
        // Tyrion signs below his name (the German Ice and Fire wiki's
        // synopsis; A Wiki of Ice and Fire has him armed by the company).
        {
          episode: 58,
          chapter: 329,
          source: 'chapter',
          value: {
            it: 'Schiavo in fuga, accolto dai Secondi Figli con Tyrion Lannister',
            en: 'Runaway slave, taken in by the Second Sons with Tyrion Lannister',
          },
        },
        {
          episode: 60,
          chapter: 338,
          source: 'chapter',
          value: {
            it: 'Cavaliere arruolato nei Secondi Figli, mercenari al soldo di Yunkai',
            en: 'Knight enlisted in the Second Sons, sellswords in Yunkai’s pay',
          },
        },
        // Stage 7 (#2550), the show's alone: the archmaester finds his
        // greyscale gone and lets him leave, "The Queen's Justice" (episode
        // 63), and Daenerys takes him back, "Eastwatch" (episode 65). Chapter
        // 344 only orders both.
        {
          episode: 63,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Cavaliere guarito dal morbo grigio, di ritorno da Daenerys',
            en: 'Knight cured of greyscale, going back to Daenerys',
          },
        },
        // Stage 7 (#2550), the show's alone, as above.
        {
          episode: 65,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Cavaliere di nuovo al servizio di Daenerys',
            en: 'Knight back in Daenerys’s service',
          },
        },
      ],
      log: {
        it: 'Ha lasciato i Sette Regni e vive in esilio a Essos. Conosce i Dothraki e le loro usanze. A Pentos è tra gli ospiti riuniti intorno a khal Drogo e ai Targaryen.',
        en: 'He has left the Seven Kingdoms and lives in exile in Essos. He knows the Dothraki and their customs. In Pentos he is among the guests gathered around Khal Drogo and the Targaryens.',
      },
      status: [
        { episode: 1, chapter: 4, value: 'alive' },
        // #1848: held by slavers, then as a slave: "Unbowed, Unbent,
        // Unbroken" (episode 46), where Malko's slavers take him, and Tyrion
        // X (Chapter 47, site 319), where he is sold at the auction after
        // fighting the slavers who took the ship (A Wiki of Ice and Fire,
        // Chapter 47; the capture itself is off-page).
        { episode: 46, chapter: 319, value: 'captured' },
        // The show's alone: banished from the city, he is free and goes back
        // to the pits by his own choice, "Hardhome" (episode 48), ordered at
        // Tyrion XII (338).
        { episode: 48, chapter: 338, source: 'episode', value: 'alive' },
        // #1957, the books' alone: out of his owner's camp in Tyrion XI
        // (329), as his role step says.
        { episode: 58, chapter: 329, source: 'chapter', value: 'alive' },
        // Dies at Winterfell in "The Long Night" (episode 70), the show's alone.
        { episode: 70, chapter: 344, source: 'episode', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 1,
          chapter: 4,
          value: {
            it: 'Casa Mormont, in esilio',
            en: 'House Mormont, in exile',
          },
        },
        // #1957, the books' alone: he signs the register of the Second
        // Sons in Tyrion XII (Chapter 66, site 338), ordered at 60, the
        // episode at the same point of the stage.
        {
          episode: 60,
          chapter: 338,
          source: 'chapter',
          value: { it: 'Secondi Figli', en: 'Second Sons' },
        },
      ],
    },
    'illyrio-mopatis': {
      relationships: season1Relationships['illyrio-mopatis'],
      chronicle: season1Chronicles['illyrio-mopatis'],
      role: { it: 'Magistro di Pentos', en: 'Magister of Pentos' },
      log: {
        it: 'Accoglie Viserys e Daenerys nella sua dimora a Pentos. Combina le nozze di Daenerys con khal Drogo. È presente quando Drogo vede Daenerys per la prima volta.',
        en: 'He takes Viserys and Daenerys into his manse in Pentos. He arranges Daenerys’s marriage to Khal Drogo. He is there when Drogo first sees Daenerys.',
      },
      status: [{ episode: 1, chapter: 4, value: 'alive' }],
      affiliation: [
        { episode: 1, chapter: 4, value: { it: 'Pentos', en: 'Pentos' } },
      ],
    },
    'irri': {
      relationships: season1Relationships.irri,
      chronicle: season1Chronicles.irri,
      role: { it: 'Ancella di Daenerys', en: 'Handmaiden to Daenerys' },
      log: {
        it: 'È una delle ancelle che servono Daenerys dopo le nozze con Drogo. È dothraki, come il popolo tra cui ora vive la sua khaleesi.',
        en: 'She is one of the handmaidens who serve Daenerys after her marriage to Drogo. She is Dothraki, like the people her khaleesi now lives among.',
      },
      status: [
        { episode: 2, chapter: 12, value: 'alive' },
        // Killed in Qarth in "The Old Gods and the New" (episode 16), the
        // show's alone; Daenerys III of A Clash of Kings orders it.
        { episode: 16, chapter: 114, source: 'episode', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 2,
          chapter: 12,
          value: { it: 'Khalasar di Drogo', en: 'Drogo’s khalasar' },
        },
      ],
    },
    'doreah': {
      relationships: season1Relationships.doreah,
      chronicle: season1Chronicles.doreah,
      role: { it: 'Ancella di Daenerys', en: 'Handmaiden to Daenerys' },
      log: {
        it: 'È una delle ancelle che servono Daenerys dopo le nozze con Drogo. A differenza delle altre non è dothraki. Insegna a Daenerys come dare piacere al marito.',
        en: 'She is one of the handmaidens who serve Daenerys after her marriage to Drogo. Unlike the others, she is not Dothraki. She teaches Daenerys how to please her husband.',
      },
      status: [
        { episode: 2, chapter: 12, value: 'alive' },
        // The show ends her in "Valar Morghulis" (episode 20), the book in
        // the Red Waste, in Daenerys I of A Clash of Kings: one pair.
        { episode: 20, chapter: 86, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 2,
          chapter: 12,
          value: { it: 'Khalasar di Drogo', en: 'Drogo’s khalasar' },
        },
      ],
    },
    'rakharo': {
      relationships: season1Relationships.rakharo,
      chronicle: season1Chronicles.rakharo,
      role: [
        {
          episode: 3,
          chapter: 24,
          value: { it: 'Guardia di Daenerys', en: 'Daenerys’s guard' },
        },
        // The books name him her bloodrider before the pyre (chapter 73),
        // the show when she sends him out in episode 11, so both media tell
        // it at the later episode.
        {
          episode: 11,
          chapter: 73,
          value: {
            it: 'Cavaliere di sangue di Daenerys',
            en: 'Daenerys’s bloodrider',
          },
        },
      ],
      log: {
        it: 'È uno dei guerrieri dothraki incaricati di proteggere Daenerys. Cavalca con lei mentre il khalasar di Drogo viaggia verso est, in direzione di Vaes Dothrak.',
        en: 'He is one of the Dothraki warriors charged with protecting Daenerys. He rides with her as Drogo’s khalasar travels east toward Vaes Dothrak.',
      },
      status: [
        { episode: 3, chapter: 24, value: 'alive' },
        // His head comes back on his horse in "The Night Lands" (episode 12),
        // the show's alone; the book's Rakharo lives, and its Red Waste
        // chapter the episode adapts, Daenerys I of A Clash of Kings, orders it.
        { episode: 12, chapter: 86, source: 'episode', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 3,
          chapter: 24,
          value: { it: 'Khalasar di Drogo', en: 'Drogo’s khalasar' },
        },
        {
          episode: 10,
          chapter: 73,
          value: { it: 'Khalasar di Daenerys', en: 'Daenerys’s khalasar' },
        },
      ],
    },
    'mirri-maz-duur': {
      relationships: season1Relationships['mirri-maz-duur'],
      chronicle: season1Chronicles['mirri-maz-duur'],
      role: { it: 'Sacerdotessa e guaritrice', en: 'Godswife and healer' },
      log: {
        it: 'Daenerys la sottrae ai guerrieri che attaccano la sua gente. Dice di essere una sacerdotessa e una guaritrice, e Drogo le permette di curargli una ferita. Chi è vicino al khal la chiama maegi.',
        en: 'Daenerys takes her away from the riders attacking her people. She says she is a godswife and a healer, and Drogo lets her treat his wound. The khal’s men call her a maegi.',
      },
      status: [
        { episode: 8, chapter: 62, value: 'alive' },
        // Books: Daenerys IX has her bound once she owns to the blood
        // magic's price; the show binds her only to the pyre (#1360).
        { episode: 10, chapter: 69, source: 'chapter', value: 'captured' },
        { episode: 10, chapter: 73, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 8,
          chapter: 62,
          value: { it: 'Lhazareen', en: 'Lhazareen' },
        },
      ],
    },
    'hullen': {
      relationships: season1Relationships.hullen,
      chronicle: season1Chronicles.hullen,
      role: {
        it: 'Mastro dei cavalli di Grande Inverno',
        en: 'Master of horse at Winterfell',
      },
      log: {
        it: 'Si occupa dei cavalli di Grande Inverno. Cavalca con lord Stark all’esecuzione di un disertore ed è con il gruppo che al ritorno trova i cuccioli di meta-lupo.',
        en: 'He looks after the horses of Winterfell. He rides with Lord Stark to the execution of a deserter and is with the party that finds the direwolf pups on the way back.',
      },
      status: [
        { episode: 1, chapter: 2, value: 'alive' },
        { episode: 8, chapter: 51, source: 'chapter', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 1,
          chapter: 2,
          factions: ['house-stark'],
          value: { it: 'Casa Stark', en: 'House Stark' },
        },
      ],
    },
    'jeyne-poole': {
      relationships: season1Relationships['jeyne-poole'],
      chronicle: season1Chronicles['jeyne-poole'],
      role: [
        {
          episode: 1,
          chapter: 8,
          source: 'chapter',
          value: {
            it: 'Figlia dell’intendente di Grande Inverno',
            en: 'Daughter of the steward of Winterfell',
          },
        },
        // Stage 6 (#1949), the books' alone (the show never names her after
        // season 1). Theon knows the bride brought to Ramsay Bolton as Arya
        // Stark for Jeyne at Moat Cailin in Reek II (chapter 292); Ramsay
        // weds her at Winterfell under that name in The Prince of Winterfell
        // (chapter 309); she leaps from the walls with Theon in Theon I
        // (chapter 323), and Tycho Nestoris's party brings them both to
        // Stannis Baratheon's camp in The Sacrifice (chapter 334) (A Wiki of
        // Ice and Fire, Chapters 20, 37, 51 and 62). Each episode only orders
        // its step: the first season-6 episode to list the chapter (60 for
        // 309, 51 for 323, 54 for 334) or, for Reek II, which none lists, 53,
        // at the same point of the stage.
        {
          episode: 53,
          chapter: 292,
          source: 'chapter',
          value: {
            it: 'Fatta passare per Arya Stark e promessa a Ramsay Bolton',
            en: 'Passed off as Arya Stark and promised to Ramsay Bolton',
          },
        },
        {
          episode: 60,
          chapter: 309,
          source: 'chapter',
          value: {
            it: 'Moglie di Ramsay Bolton con il nome di Arya Stark',
            en: 'Ramsay Bolton’s wife under the name of Arya Stark',
          },
        },
        {
          episode: 51,
          chapter: 323,
          source: 'chapter',
          value: {
            it: 'Saltata dalle mura di Grande Inverno con Theon Greyjoy',
            en: 'Leapt from the walls of Winterfell with Theon Greyjoy',
          },
        },
        {
          episode: 54,
          chapter: 334,
          source: 'chapter',
          value: {
            it: 'Portata con Theon Greyjoy al campo di Stannis Baratheon',
            en: 'Brought with Theon Greyjoy to Stannis Baratheon’s camp',
          },
        },
      ],
      log: {
        it: 'Cuce accanto a Sansa alla lezione di ricamo della septa Mordane e chiacchiera con lei mentre lavorano. È la sua amica più cara.',
        en: 'She sews beside Sansa at Septa Mordane’s needlework lesson and talks with her while they work. She is Sansa’s closest friend.',
      },
      status: [
        { episode: 1, chapter: 8, value: 'alive' },
        // Locked in a tower room with Sansa after the attack (#1361).
        { episode: 8, chapter: 52, source: 'chapter', value: 'captured' },
        // Stage 6 (#1949): out of Ramsay's hands in The Sacrifice (chapter
        // 334), ordered at 54 like her role.
        { episode: 54, chapter: 334, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 1,
          chapter: 8,
          factions: ['house-stark'],
          value: { it: 'Casa Stark', en: 'House Stark' },
        },
      ],
    },
    'mikken': {
      relationships: season1Relationships.mikken,
      chronicle: season1Chronicles.mikken,
      role: { it: 'Fabbro di Grande Inverno', en: 'Blacksmith of Winterfell' },
      log: {
        it: 'Lavora alla forgia di Grande Inverno. Prima di partire per la Barriera, Jon gli fa forgiare per Arya una spada sottile e leggera.',
        en: 'He works the forge at Winterfell. Before Jon leaves for the Wall, he has Mikken make a slender, light sword for Arya.',
      },
      status: [
        { episode: 2, chapter: 54, value: 'alive' },
        // Killed by an ironborn when Theon takes Winterfell (#1288). The
        // book's alone; episode 16 orders it (A Clash of Kings 46, Bran VI).
        { episode: 16, chapter: 120, source: 'chapter', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 2,
          chapter: 54,
          factions: ['house-stark'],
          value: { it: 'Casa Stark', en: 'House Stark' },
        },
      ],
    },
    'hallis-mollen': {
      relationships: season1Relationships['hallis-mollen'],
      chronicle: season1Chronicles['hallis-mollen'],
      role: {
        it: 'Capitano della guardia di Grande Inverno',
        en: 'Captain of the guard at Winterfell',
      },
      log: {
        it: 'Comanda la guardia di Grande Inverno ora che Jory è partito verso sud con lord Stark. Dopo che un uomo tenta di uccidere Bran nel suo letto, si presenta da Catelyn con Robb, Theon e ser Rodrik per riferire sulle ricerche.',
        en: 'He commands the guard at Winterfell now that Jory has gone south with Lord Stark. After a man tries to kill Bran in his bed, he comes to Catelyn with Robb, Theon and Ser Rodrik to report on the search.',
      },
      status: [{ episode: 2, chapter: 15, value: 'alive' }],
      affiliation: [
        {
          episode: 2,
          chapter: 15,
          factions: ['house-stark'],
          value: { it: 'Casa Stark', en: 'House Stark' },
        },
      ],
    },
    'mycah': {
      relationships: season1Relationships.mycah,
      chronicle: season1Chronicles.mycah,
      role: {
        it: 'Garzone di macellaio al seguito del re',
        en: 'Butcher’s boy in the king’s party',
      },
      log: {
        it: 'Viaggia verso sud con il seguito del re. Vicino al fiume si allena con Arya usando dei bastoni come spade, finché il principe Joffrey non sguaina la spada contro di lui. Arya colpisce il principe per difenderlo, e lui scappa.',
        en: 'He travels south with the king’s party. Near the river he practises swordplay with Arya, with sticks for swords, until Prince Joffrey draws his sword on him. Arya strikes the prince to defend him, and he runs off.',
      },
      status: [
        { episode: 2, chapter: 16, source: 'chapter', value: 'alive' },
        { episode: 2, chapter: 17, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 2,
          chapter: 16,
          value: { it: 'Nessuna casata', en: 'No house' },
        },
      ],
    },
    'stiv': {
      relationships: season1Relationships.stiv,
      chronicle: season1Chronicles.stiv,
      role: {
        it: 'Disertore dei Guardiani della notte',
        en: 'Deserter of the Night’s Watch',
      },
      log: {
        it: 'È tra i fuorilegge che circondano Bran nella Foresta del Lupo e cercano di prendergli il cavallo. Robb accorre in aiuto del fratello, e Theon uccide Stiv con una freccia.',
        en: 'He is among the outlaws who surround Bran in the wolfswood and try to take his horse. Robb comes to his brother’s aid, and Theon kills Stiv with an arrow.',
      },
      status: [{ episode: 6, chapter: 38, value: 'deceased' }],
      affiliation: [
        {
          episode: 6,
          chapter: 38,
          formerFactions: ['nights-watch'],
          value: {
            it: 'Disertori dei Guardiani della notte',
            en: 'Deserters of the Night’s Watch',
          },
        },
      ],
    },
    'wallen': {
      relationships: season1Relationships.wallen,
      chronicle: season1Chronicles.wallen,
      role: {
        it: 'Disertore dei Guardiani della notte',
        en: 'Deserter of the Night’s Watch',
      },
      log: {
        it: 'È tra i fuorilegge che circondano Bran nella Foresta del Lupo e cercano di prendergli il cavallo. Muore nello scontro quando Robb accorre in aiuto del fratello.',
        en: 'He is among the outlaws who surround Bran in the wolfswood and try to take his horse. He dies in the fight when Robb comes to his brother’s aid.',
      },
      status: [{ episode: 6, chapter: 38, value: 'deceased' }],
      affiliation: [
        {
          episode: 6,
          chapter: 38,
          formerFactions: ['nights-watch'],
          value: {
            it: 'Disertori dei Guardiani della notte',
            en: 'Deserters of the Night’s Watch',
          },
        },
      ],
    },
    'greatjon-umber': {
      relationships: season1Relationships['greatjon-umber'],
      chronicle: season1Chronicles['greatjon-umber'],
      role: { it: 'Lord dell’Ultimo Focolare', en: 'Lord of Last Hearth' },
      log: {
        it: 'Porta i suoi uomini nell’esercito di Robb e pretende di guidare l’avanguardia, minacciando di tornarsene a casa. Quando sguaina la spada a tavola, Vento Grigio gli stacca due dita con un morso, e lui ci ride sopra.',
        en: 'He brings his men to Robb’s host and demands to lead the vanguard, threatening to go home if he does not. When he draws his sword at the table, Grey Wind bites off two of his fingers, and he laughs it off.',
      },
      status: [
        { episode: 8, chapter: 54, value: 'alive' },
        // Dead by "Oathbreaker" (episode 53), where Smalljon says so. The
        // show's alone; the books leave him a prisoner of the Freys (#1288).
        { episode: 53, chapter: 344, source: 'episode', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 8,
          chapter: 54,
          value: {
            it: 'Casa Umber, vassalla di Casa Stark',
            en: 'House Umber, sworn to House Stark',
          },
        },
        {
          episode: 10,
          chapter: 72,
          value: {
            it: 'Casa Umber, vassalla di Robb Stark, Re del Nord',
            en: 'House Umber, sworn to Robb Stark, King in the North',
          },
        },
      ],
    },
    'smalljon-umber': {
      relationships: season1Relationships['smalljon-umber'],
      chronicle: season1Chronicles['smalljon-umber'],
      // Stage 6 (#1985), show only past the gate: he dies fighting for Ramsay
      // in "Battle of the Bastards" (episode 59) (Game of Thrones Wiki,
      // Smalljon Umber). Chapter 344 orders it. His alliance with Ramsay is
      // told in "Oathbreaker" (53), his gate, where the one opening role
      // serves both media.
      role: [
        {
          episode: 53,
          chapter: 64,
          value: {
            it: 'Figlio di Greatjon Umber',
            en: 'Son of Greatjon Umber',
          },
        },
        {
          episode: 59,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Lord dell’Ultimo Focolare, caduto combattendo per i Bolton',
            en: 'Lord of Last Hearth, fallen fighting for the Boltons',
          },
        },
      ],
      log: {
        it: 'È il figlio di Greatjon Umber e un guerriero di Casa Umber. La sua casata tiene l’Ultimo Focolare, nell’estremo nord del Nord.',
        en: 'He is Greatjon Umber’s son and a fighter of House Umber. His house holds Last Hearth, in the far north of the North.',
      },
      status: [
        { episode: 53, chapter: 64, value: 'alive' },
        // Killed by Tormund in "Battle of the Bastards" (episode 59), and at
        // the Red Wedding in Catelyn VII of A Storm of Swords (#1288).
        { episode: 59, chapter: 195, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 53,
          chapter: 64,
          value: { it: 'Casa Umber', en: 'House Umber' },
        },
      ],
    },
    'rickard-karstark': {
      relationships: season1Relationships['rickard-karstark'],
      chronicle: season1Chronicles['rickard-karstark'],
      role: { it: 'A capo di Casa Karstark', en: 'Head of House Karstark' },
      log: {
        it: 'È a capo di Casa Karstark, una casata del Nord. Marcia nell’esercito di Robb con i suoi uomini.',
        en: 'He is the head of House Karstark, a house of the North. He marches in Robb’s host with his men.',
      },
      status: [
        { episode: 17, chapter: 54, value: 'alive' },
        // Beheaded by Robb in "Kissed by Fire" (episode 25) and in Catelyn
        // III of A Storm of Swords (#1288).
        { episode: 25, chapter: 164, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 17,
          chapter: 54,
          value: {
            it: 'Casa Karstark, vassalla di Casa Stark',
            en: 'House Karstark, sworn to House Stark',
          },
        },
        {
          episode: 17,
          chapter: 72,
          source: 'chapter',
          value: {
            it: 'Casa Karstark, vassalla di Robb Stark, Re del Nord',
            en: 'House Karstark, sworn to Robb Stark, King in the North',
          },
        },
      ],
    },
    'roose-bolton': {
      relationships: season1Relationships['roose-bolton'],
      chronicle: season1Chronicles['roose-bolton'],
      role: [
        {
          episode: 14,
          chapter: 54,
          value: { it: 'Capo di Casa Bolton', en: 'Head of House Bolton' },
        },
        {
          episode: 14,
          chapter: 56,
          source: 'chapter',
          value: {
            it: 'Comandante della fanteria del Nord',
            en: 'Commander of the northern foot',
          },
        },
        // Vargo Hoat hands him Harrenhal and he takes his seat there, in Arya
        // IX (chapter 121, #1465). The show keeps him in Robb's camp until
        // Robb takes the castle and leaves him in command of it, in "Dark
        // Wings, Dark Words" (episode 22), so the step is shared from there
        // (#1637).
        {
          episode: 22,
          chapter: 121,
          value: {
            it: 'Comandante degli uomini del Nord a Harrenhal',
            en: 'Commander of the northmen at Harrenhal',
          },
        },
        // The crown names him Warden of the North for his part at the Red
        // Wedding: he says so to Lord Walder in "Mhysa" (episode 30), and
        // Lord Tywin tells Tyrion in Tyrion VI of A Storm of Swords
        // (chapter 197, #1635).
        {
          episode: 30,
          chapter: 197,
          value: { it: 'Protettore del Nord', en: 'Warden of the North' },
        },
      ],
      log: {
        it: 'È a capo di Casa Bolton. Parla poco e a voce bassa, e ha portato i suoi uomini nell’esercito di Robb.',
        en: 'He is the head of House Bolton. He speaks little and softly, and he has brought his men to Robb’s host.',
      },
      status: [
        { episode: 14, chapter: 54, value: 'alive' },
        // Killed by Ramsay in "Home" (episode 52). The show's alone; in the
        // books he is alive (#1288).
        { episode: 52, chapter: 344, source: 'episode', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 14,
          chapter: 54,
          factions: ['house-bolton'],
          value: {
            it: 'Casa Bolton, vassalla di Casa Stark',
            en: 'House Bolton, sworn to House Stark',
          },
        },
        // He kills Robb Stark at the Red Wedding with the Lannisters'
        // regards, in "The Rains of Castamere" (episode 29) and Catelyn VII
        // (chapter 195, #1635).
        {
          episode: 29,
          chapter: 195,
          factions: ['house-bolton'],
          value: {
            it: 'Casa Bolton, alleata di Casa Lannister',
            en: 'House Bolton, allied with House Lannister',
          },
        },
      ],
    },
    'galbart-glover': {
      relationships: season1Relationships['galbart-glover'],
      chronicle: season1Chronicles['galbart-glover'],
      role: { it: 'Capo di Casa Glover', en: 'Head of House Glover' },
      log: {
        it: 'È a capo di Casa Glover. Risponde alla chiamata alle armi di Robb insieme agli altri signori del Nord e siede al suo consiglio di guerra.',
        en: 'He is the head of House Glover. He answers Robb’s call to arms with the other northern lords and sits at his war council.',
      },
      status: [
        { episode: 8, chapter: 56, value: 'alive' },
        // Robett speaks of him as gone in "The Broken Man" (episode 57), and
        // never says he is dead. The show's alone (owner, #1288).
        {
          episode: 57,
          chapter: 344,
          source: 'episode',
          value: 'presumed-dead',
        },
      ],
      affiliation: [
        {
          episode: 8,
          chapter: 56,
          value: {
            it: 'Casa Glover, vassalla di Casa Stark',
            en: 'House Glover, sworn to House Stark',
          },
        },
        {
          episode: 10,
          chapter: 72,
          value: {
            it: 'Casa Glover, vassalla di Robb Stark, Re del Nord',
            en: 'House Glover, sworn to Robb Stark, King in the North',
          },
        },
      ],
    },
    'robett-glover': {
      relationships: season1Relationships['robett-glover'],
      chronicle: season1Chronicles['robett-glover'],
      role: [
        {
          episode: 57,
          chapter: 54,
          value: { it: 'Membro di Casa Glover', en: 'Member of House Glover' },
        },
        // Stage 6 (#1949), books only: at White Harbor he takes Davos
        // Seaworth from the Wolf's Den to Lord Wyman Manderly in secret and
        // tells him what the Boltons have done, in Davos IV (chapter 301) (A
        // Wiki of Ice and Fire, Chapter 29). "The Winds of Winter" (60), the
        // first episode to list the chapter, orders it.
        {
          episode: 60,
          chapter: 301,
          source: 'chapter',
          value: {
            it: 'Membro di Casa Glover, in segreto con lord Wyman Manderly a Porto Bianco',
            en: 'Member of House Glover, in Lord Wyman Manderly’s secret counsels at White Harbor',
          },
        },
        // Stage 6 (#1985), show only: master of Deepwood Motte since his
        // brother's death, he refuses Jon his men in "The Broken Man" (57),
        // his gate, then asks Jon's pardon and hails him in "The Winds of
        // Winter" (60) (Game of Thrones Wiki, Robett Glover and the episode's
        // synopsis). Chapter 344 orders it.
        {
          episode: 60,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Signore di Deepwood Motte, fedele a Jon Snow, Re del Nord',
            en: 'Master of Deepwood Motte, sworn to Jon Snow, King in the North',
          },
        },
        // Stage 8 (#2633), the show's alone: Sansa tells Jon that Lord Glover will
        // stay at Deepwood Motte rather than join the muster, in protest at Jon
        // bending the knee, "Winterfell" (episode 68). Chapter 344 only orders it.
        {
          episode: 68,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Signore di Deepwood Motte, rimasto fuori dall’adunata di Grande Inverno',
            en: 'Master of Deepwood Motte, who held back from the muster at Winterfell',
          },
        },
      ],
      log: {
        it: 'Appartiene a Casa Glover, una casata del Nord.',
        en: 'He belongs to House Glover, a house of the North.',
      },
      status: [{ episode: 57, chapter: 54, value: 'alive' }],
      affiliation: [
        {
          episode: 57,
          chapter: 54,
          value: { it: 'Casa Glover', en: 'House Glover' },
        },
      ],
    },
    'maege-mormont': {
      relationships: season1Relationships['maege-mormont'],
      chronicle: season1Chronicles['maege-mormont'],
      role: { it: 'Lady dell’Isola dell’Orso', en: 'Lady of Bear Island' },
      log: {
        it: 'Governa Casa Mormont dall’Isola dell’Orso. Risponde alla chiamata alle armi di Robb e si unisce al suo esercito con la sua gente.',
        en: 'She rules House Mormont from Bear Island. She answers Robb’s call to arms and joins his host with her people.',
      },
      status: [
        { episode: 8, chapter: 54, value: 'alive' },
        // Lyanna says she died fighting for Robb in "The Broken Man"
        // (episode 57). The show's alone (#1288).
        { episode: 57, chapter: 344, source: 'episode', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 8,
          chapter: 54,
          value: {
            it: 'Casa Mormont, vassalla di Casa Stark',
            en: 'House Mormont, sworn to House Stark',
          },
        },
        {
          episode: 10,
          chapter: 72,
          value: {
            it: 'Casa Mormont, vassalla di Robb Stark, Re del Nord',
            en: 'House Mormont, sworn to Robb Stark, King in the North',
          },
        },
      ],
    },
    'dacey-mormont': {
      relationships: season1Relationships['dacey-mormont'],
      chronicle: season1Chronicles['dacey-mormont'],
      role: {
        it: 'Erede dell’Isola dell’Orso, nella guardia di Robb Stark',
        en: 'Heir to Bear Island, in Robb Stark’s guard',
      },
      log: {
        it: 'È la figlia maggiore di lady Maege ed erede dell’Isola dell’Orso. Cavalca nella guardia personale di Robb durante la battaglia nel Bosco dei Sussurri.',
        en: 'She is Lady Maege’s eldest daughter and the heir to Bear Island. She rides in Robb’s personal guard in the battle in the Whispering Wood.',
      },
      status: [
        { episode: 9, chapter: 64, value: 'alive' },
        // Killed by Ryman Frey at the Red Wedding, in Catelyn VII of A Storm
        // of Swords (#1288).
        { episode: 29, chapter: 195, source: 'chapter', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 9,
          chapter: 64,
          value: { it: 'Casa Mormont', en: 'House Mormont' },
        },
      ],
    },
    'wendel-manderly': {
      relationships: season1Relationships['wendel-manderly'],
      chronicle: season1Chronicles['wendel-manderly'],
      role: { it: 'Cavaliere di Porto Bianco', en: 'Knight of White Harbor' },
      log: {
        it: 'È figlio del lord di Porto Bianco ed è cavaliere. Combatte per Robb insieme agli uomini di Casa Manderly.',
        en: 'He is a son of the lord of White Harbor and a knight. He fights for Robb with the men of House Manderly.',
      },
      status: [
        { episode: 29, chapter: 56, source: 'chapter', value: 'alive' },
        // Killed at the Red Wedding, a quarrel through the mouth, in Catelyn
        // VII of A Storm of Swords (chapter 195). The record is the books'
        // alone (#1628); episode 29, where the show kills him unnamed, orders
        // it.
        { episode: 29, chapter: 195, source: 'chapter', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 29,
          chapter: 56,
          value: {
            it: 'Casa Manderly, nell’esercito di Robb Stark',
            en: 'House Manderly, in Robb Stark’s host',
          },
        },
      ],
    },
    'marillion': {
      relationships: season1Relationships.marillion,
      chronicle: season1Chronicles.marillion,
      role: [
        { episode: 4, chapter: 29, value: { it: 'Cantastorie', en: 'Singer' } },
        // Stage 4 (#1749), the books' alone: Petyr calls the guards and
        // names him Lysa's killer in Sansa VII (chapter 224). The show's
        // Marillion lost his tongue in King's Landing in "Fire and Blood"
        // (episode 10) and has no part in season 4; episode 37, where Lysa
        // dies, only orders it.
        {
          episode: 37,
          chapter: 224,
          source: 'chapter',
          value: {
            it: 'Cantastorie accusato della morte di lady Lysa',
            en: 'Singer accused of Lady Lysa’s death',
          },
        },
        // Stage 5 (#1846), the books' alone: in Sansa I of A Feast for Crows
        // (chapter 236) he confesses to Lady Lysa's murder before Lord
        // Nestor Royce and is confined to a sky cell (A Wiki of Ice and
        // Fire, Chapter 10 and Marillion). Episode 41 only orders it.
        {
          episode: 41,
          chapter: 236,
          source: 'chapter',
          value: {
            it: 'Cantastorie che ha confessato la morte di lady Lysa',
            en: 'Singer who confessed to Lady Lysa’s death',
          },
        },
      ],
      log: {
        it: 'Canta alla locanda e cerca di ingraziarsi Catelyn. Quando lei fa prigioniero Tyrion, segue il suo gruppo sperando di ricavarne una canzone.',
        en: 'He sings at the inn and tries to win Catelyn’s favour. When she takes Tyrion prisoner, he follows her party in the hope of making a song of it.',
      },
      status: [
        { episode: 4, chapter: 29, value: 'alive' },
        // Stage 5 (#1846), the books' alone: held in a sky cell from Sansa I
        // (chapter 236); in Alayne I (chapter 249) Sansa tells Lord Robert,
        // on Petyr's word, that the singer is dead, gone out of the sky
        // cell (A Wiki of Ice and Fire, Chapter 23 and Marillion). Episodes
        // 41 and 43 only order them.
        { episode: 41, chapter: 236, source: 'chapter', value: 'imprisoned' },
        { episode: 43, chapter: 249, source: 'chapter', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 4,
          chapter: 29,
          value: { it: 'Nessuna casata', en: 'No house' },
        },
      ],
    },
    'willis-wode': {
      relationships: season1Relationships['willis-wode'],
      chronicle: season1Chronicles['willis-wode'],
      role: {
        it: 'Cavaliere al servizio di Casa Whent',
        en: 'Knight sworn to House Whent',
      },
      log: {
        it: 'Si trova alla locanda quando Catelyn chiede agli uomini presenti di aiutarla a catturare Tyrion. Sguaina la spada per lei e parte con il suo gruppo.',
        en: 'He is at the inn when Catelyn calls on the men there to help her seize Tyrion. He draws his sword for her and rides with her party.',
      },
      status: [
        { episode: 4, chapter: 29, value: 'alive' },
        { episode: 5, chapter: 35, source: 'episode', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 4,
          chapter: 29,
          value: { it: 'Casa Whent', en: 'House Whent' },
        },
      ],
    },
    'donnel-waynwood': {
      relationships: season1Relationships['donnel-waynwood'],
      chronicle: season1Chronicles['donnel-waynwood'],
      role: {
        it: 'Cavaliere alla Porta Insanguinata',
        en: 'Knight at the Bloody Gate',
      },
      log: {
        it: 'Presta servizio alla Porta Insanguinata, dove la strada entra nella Valle. Lady Lysa ha proibito di mandare uomini contro i clan.',
        en: 'He serves at the Bloody Gate, where the road enters the Vale. Lady Lysa has forbidden sending men out against the clans.',
      },
      status: [{ episode: 35, chapter: 35, source: 'chapter', value: 'alive' }],
      affiliation: [
        {
          episode: 35,
          chapter: 35,
          source: 'chapter',
          value: { it: 'Casa Waynwood', en: 'House Waynwood' },
        },
      ],
    },
    'nestor-royce': {
      relationships: season1Relationships['nestor-royce'],
      chronicle: season1Chronicles['nestor-royce'],
      role: [
        {
          episode: 5,
          chapter: 35,
          value: {
            it: 'Alto attendente della Valle',
            en: 'High Steward of the Vale',
          },
        },
        // Stage 5 (#1846): in Sansa I of A Feast for Crows (chapter 236)
        // Petyr Baelish grants him and his heirs the Gates of the Moon, which
        // he held as castellan (A Wiki of Ice and Fire, Chapter 10). Episode
        // 41 only orders it.
        {
          episode: 41,
          chapter: 236,
          source: 'chapter',
          value: {
            it: 'Alto attendente della Valle e lord delle Porte della Luna',
            en: 'High Steward of the Vale and Lord of the Gates of the Moon',
          },
        },
      ],
      log: {
        it: 'Tiene per lady Lysa le Porte della Luna, il castello ai piedi della montagna. È lui ad accogliere Catelyn quando arriva con il suo prigioniero.',
        en: 'He holds the Gates of the Moon, the castle at the foot of the mountain, for Lady Lysa. He receives Catelyn there when she arrives with her prisoner.',
      },
      status: [{ episode: 5, chapter: 35, value: 'alive' }],
      affiliation: [
        {
          episode: 5,
          chapter: 35,
          value: { it: 'Casa Royce', en: 'House Royce' },
        },
      ],
    },
    'mya-stone': {
      relationships: season1Relationships['mya-stone'],
      chronicle: season1Chronicles['mya-stone'],
      role: {
        it: 'Guida sul sentiero per il Nido dell’Aquila',
        en: 'Guide on the path to the Eyrie',
      },
      log: {
        it: 'Porta le provviste al Nido dell’Aquila con i suoi muli e conosce ogni passo del sentiero. Guida Catelyn su per la montagna di notte.',
        en: 'She takes supplies up to the Eyrie with her mules and knows every step of the path. She leads Catelyn up the mountain by night.',
      },
      status: [{ episode: 5, chapter: 35, value: 'alive' }],
      affiliation: [
        {
          episode: 5,
          chapter: 35,
          value: {
            it: 'Servitù del Nido dell’Aquila',
            en: 'Household of the Eyrie',
          },
        },
      ],
    },
    'vardis-egen': {
      relationships: season1Relationships['vardis-egen'],
      chronicle: season1Chronicles['vardis-egen'],
      role: {
        it: 'Capitano della guardia del Nido dell’Aquila',
        en: 'Captain of the guard at the Eyrie',
      },
      log: {
        it: 'Comanda la guardia di Casa Arryn al Nido dell’Aquila ed è al servizio di lady Lysa.',
        en: 'He commands House Arryn’s guard at the Eyrie and serves Lady Lysa.',
      },
      status: [
        { episode: 6, chapter: 35, source: 'chapter', value: 'alive' },
        { episode: 6, chapter: 41, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 6,
          chapter: 35,
          factions: ['house-arryn'],
          value: { it: 'Casa Arryn', en: 'House Arryn' },
        },
      ],
    },
    'mord': {
      relationships: season1Relationships.mord,
      chronicle: season1Chronicles.mord,
      role: {
        it: 'Carceriere delle celle del cielo',
        en: 'Gaoler of the sky cells',
      },
      log: {
        it: 'Sorveglia Tyrion in una cella aperta sul vuoto e lo tratta con brutalità. Tyrion gli promette dell’oro se porterà un messaggio a lady Lysa: è pronto a confessare.',
        en: 'He guards Tyrion in a cell open to the drop and treats him roughly. Tyrion promises him gold to carry a message to Lady Lysa: he is ready to confess.',
      },
      status: [{ episode: 6, chapter: 39, value: 'alive' }],
      affiliation: [
        {
          episode: 6,
          chapter: 39,
          factions: ['house-arryn'],
          value: { it: 'Casa Arryn', en: 'House Arryn' },
        },
      ],
    },
    'lyn-corbray': {
      relationships: season1Relationships['lyn-corbray'],
      chronicle: season1Chronicles['lyn-corbray'],
      role: [
        {
          episode: 6,
          chapter: 39,
          value: { it: 'Cavaliere della Valle', en: 'Knight of the Vale' },
        },
        // Stage 5 (#1846): he has taken up with the Lords Declarant, and
        // draws his sword at their parley with Petyr Baelish, in Alayne I of
        // A Feast for Crows (chapter 249; A Wiki of Ice and Fire, Chapter
        // 23). Episode 43 only orders it.
        {
          episode: 43,
          chapter: 249,
          source: 'chapter',
          value: {
            it: 'Cavaliere della Valle, schierato con i lord dichiaranti',
            en: 'Knight of the Vale, sided with the Lords Declarant',
          },
        },
      ],
      log: {
        it: 'Assiste all’udienza in cui Tyrion chiede un processo per combattimento. È tra i cavalieri che si offrono di battersi come campioni di lady Lysa.',
        en: 'He attends the hearing at which Tyrion demands a trial by combat. He is among the knights who offer to fight as Lady Lysa’s champion.',
      },
      status: [{ episode: 6, chapter: 39, value: 'alive' }],
      affiliation: [
        {
          episode: 6,
          chapter: 39,
          value: { it: 'Casa Corbray', en: 'House Corbray' },
        },
      ],
    },
    'anya-waynwood': {
      relationships: season1Relationships['anya-waynwood'],
      chronicle: season1Chronicles['anya-waynwood'],
      role: [
        {
          episode: 38,
          chapter: 39,
          value: { it: 'Lady di Ironoaks', en: 'Lady of Ironoaks' },
        },
        // Stage 5 (#1846), the books' alone: she comes up to the Eyrie with
        // the Lords Declarant in Alayne I of A Feast for Crows (chapter 249;
        // A Wiki of Ice and Fire, Chapter 23). Episode 43 only orders it.
        {
          episode: 43,
          chapter: 249,
          source: 'chapter',
          value: {
            it: 'Lady di Ironoaks, una dei lord dichiaranti',
            en: 'Lady of Ironoaks, one of the Lords Declarant',
          },
        },
      ],
      log: {
        it: 'Guida Casa Waynwood da Ironoaks. Siede tra i signori della Valle al Nido dell’Aquila.',
        en: 'She heads House Waynwood from Ironoaks. She sits among the lords of the Vale at the Eyrie.',
      },
      status: [{ episode: 38, chapter: 39, value: 'alive' }],
      affiliation: [
        {
          episode: 38,
          chapter: 39,
          value: { it: 'Casa Waynwood', en: 'House Waynwood' },
        },
      ],
    },
    'shagga': {
      relationships: season1Relationships.shagga,
      chronicle: season1Chronicles.shagga,
      role: {
        it: 'Guerriero dei Corvi di Pietra',
        en: 'Warrior of the Stone Crows',
      },
      log: {
        it: 'Il suo clan circonda Tyrion e Bronn sulla strada tra le montagne. Tyrion lo convince a risparmiarli promettendo armi e ricchezze, e il clan accetta di seguirlo.',
        en: 'His clan surrounds Tyrion and Bronn on the road through the mountains. Tyrion talks him out of killing them with promises of weapons and wealth, and the clan agrees to follow him.',
      },
      status: [{ episode: 8, chapter: 43, value: 'alive' }],
      affiliation: [
        {
          episode: 8,
          chapter: 43,
          value: { it: 'Corvi di Pietra', en: 'Stone Crows' },
        },
      ],
    },
    'timett': {
      relationships: season1Relationships.timett,
      chronicle: season1Chronicles.timett,
      role: {
        it: 'Capo degli Uomini Bruciati',
        en: 'Leader of the Burned Men',
      },
      log: {
        it: 'Guida gli Uomini Bruciati, che insieme ai Corvi di Pietra di Shagga seguono Tyrion. Accompagna Tyrion all’esercito di suo padre, lord Tywin.',
        en: 'He leads the Burned Men, who follow Tyrion along with Shagga’s Stone Crows. He goes with Tyrion to the army of his father, Lord Tywin.',
      },
      status: [{ episode: 8, chapter: 57, value: 'alive' }],
      affiliation: [
        {
          episode: 8,
          chapter: 57,
          value: {
            it: 'Uomini Bruciati, alleati di Tyrion',
            en: 'Burned Men, allied to Tyrion',
          },
        },
      ],
    },
    'chella': {
      relationships: season1Relationships.chella,
      chronicle: season1Chronicles.chella,
      role: { it: 'Capo delle Orecchie Nere', en: 'Leader of the Black Ears' },
      log: {
        it: 'Guida le Orecchie Nere, che con gli altri clan delle montagne seguono Tyrion. Lo accompagna all’esercito di suo padre, lord Tywin.',
        en: 'She leads the Black Ears, who follow Tyrion with the other mountain clans. She goes with him to the army of his father, Lord Tywin.',
      },
      status: [{ episode: 8, chapter: 57, value: 'alive' }],
      affiliation: [
        {
          episode: 8,
          chapter: 57,
          value: {
            it: 'Orecchie Nere, alleate di Tyrion',
            en: 'Black Ears, allied to Tyrion',
          },
        },
      ],
    },
    'meryn-trant': {
      relationships: season1Relationships['meryn-trant'],
      chronicle: season1Chronicles['meryn-trant'],
      role: [
        {
          episode: 8,
          chapter: 30,
          value: {
            it: 'Cavaliere della Guardia reale',
            en: 'Knight of the Kingsguard',
          },
        },
        // Stage 5 (#1844), the show's alone: Cersei sends him with Mace
        // Tyrell to the Iron Bank in "Sons of the Harpy" (episode 44). The
        // episode page lists A Dance with Dragons' epilogue (chapter 344),
        // which only orders it. #1987, checked against stage 6: no Dance
        // chapter sends him. In the epilogue Ser Kevan only suggests that
        // Harys Swyft go to Braavos, and Meryn sits at Kevan's council in
        // King's Landing (A Wiki of Ice and Fire, Epilogue).
        {
          episode: 44,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Cavaliere della Guardia reale, di scorta a Mace Tyrell a Braavos',
            en: 'Knight of the Kingsguard, escorting Mace Tyrell to Braavos',
          },
        },
      ],
      log: {
        it: 'Porta il mantello bianco della Guardia reale, i cavalieri giurati a proteggere il re. Presta servizio alla corte di Approdo del Re.',
        en: 'He wears the white cloak of the Kingsguard, the knights sworn to protect the king. He serves at the court in King’s Landing.',
      },
      status: [
        { episode: 8, chapter: 30, value: 'alive' },
        // Arya kills him in Braavos in "Mother's Mercy" (episode 50). The
        // show's alone: in the books he is alive, so chapter 344 only orders
        // it. #1987: alive through the books' last chapter too, at Kevan's
        // council in the epilogue; episodes 49 and 50 list only a Winds of
        // Winter sample chapter for his scenes.
        { episode: 50, chapter: 344, source: 'episode', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 8,
          chapter: 30,
          factions: ['kingsguard'],
          value: { it: 'Guardia reale', en: 'Kingsguard' },
        },
      ],
    },
    'boros-blount': {
      relationships: season1Relationships['boros-blount'],
      chronicle: season1Chronicles['boros-blount'],
      role: [
        {
          episode: 19,
          chapter: 34,
          value: {
            it: 'Cavaliere della Guardia reale',
            en: 'Knight of the Kingsguard',
          },
        },
        // The books' alone (#1634): the queen strips him of his white cloak
        // for yielding Tommen, and gives it to Osmund Kettleblack, in Tyrion
        // XI (chapter 123); Varys tells Tyrion he has been restored to the
        // Kingsguard in Tyrion II of A Storm of Swords (chapter 156). The
        // show never dismisses him, so episodes 19 and 21 only order them.
        {
          episode: 19,
          chapter: 123,
          source: 'chapter',
          value: {
            it: 'Espulso dalla Guardia reale',
            en: 'Dismissed from the Kingsguard',
          },
        },
        {
          episode: 21,
          chapter: 156,
          source: 'chapter',
          value: {
            it: 'Cavaliere della Guardia reale',
            en: 'Knight of the Kingsguard',
          },
        },
        // Stage 8 (#2660), the show's alone: King Bran's Kingsguard is
        // Brienne and Podrick, "The Iron Throne" (episode 73), so he is no
        // longer of it. The episode does not name him, so no death is filed.
        // Chapter 344 only orders it.
        {
          episode: 73,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Ex cavaliere della Guardia reale',
            en: 'Former knight of the Kingsguard',
          },
        },
      ],
      log: {
        it: 'Fa parte della Guardia reale e veste il mantello bianco dei suoi confratelli. Presta servizio nella Fortezza Rossa, accanto al re.',
        en: 'He belongs to the Kingsguard and wears the white cloak of his sworn brothers. He serves in the Red Keep, at the king’s side.',
      },
      status: [
        { episode: 19, chapter: 34, value: 'alive' },
        // Held at Rosby for treason, the books' alone (#2083): Tyrion XI
        // (chapter 123). His release is not told; Tyrion II (chapter 156) is
        // the first chapter where he is free. Episodes 19 and 21 only order
        // them.
        { episode: 19, chapter: 123, source: 'chapter', value: 'imprisoned' },
        { episode: 21, chapter: 156, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 19,
          chapter: 34,
          factions: ['kingsguard'],
          value: { it: 'Guardia reale', en: 'Kingsguard' },
        },
        // Out of the Kingsguard and back, the books' alone, as his role.
        {
          episode: 19,
          chapter: 123,
          source: 'chapter',
          value: { it: 'Casa Blount', en: 'House Blount' },
        },
        {
          episode: 21,
          chapter: 156,
          source: 'chapter',
          factions: ['kingsguard'],
          value: { it: 'Guardia reale', en: 'Kingsguard' },
        },
        // Stage 8 (#2660), the show's alone: see his role.
        {
          episode: 73,
          chapter: 344,
          source: 'episode',
          formerFactions: ['kingsguard'],
          value: { it: 'Ex Guardia reale', en: 'Formerly of the Kingsguard' },
        },
      ],
    },
    'mandon-moore': {
      relationships: season1Relationships['mandon-moore'],
      chronicle: season1Chronicles['mandon-moore'],
      role: {
        it: 'Cavaliere della Guardia reale',
        en: 'Knight of the Kingsguard',
      },
      log: {
        it: 'Veste il mantello bianco della Guardia reale. Sorveglia la famiglia reale nella Fortezza Rossa.',
        en: 'He wears the white cloak of the Kingsguard. He stands guard over the royal family in the Red Keep.',
      },
      status: [
        { episode: 19, chapter: 52, source: 'chapter', value: 'alive' },
        // Killed in the battle: Podrick spears him in "Blackwater" (episode
        // 19), his threshold, and A Clash of Kings 67, Tyrion XV (chapter
        // 141), confirms the book's drowning in the Blackwater.
        { episode: 19, chapter: 141, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 19,
          chapter: 52,
          factions: ['kingsguard'],
          value: { it: 'Guardia reale', en: 'Kingsguard' },
        },
      ],
    },
    'arys-oakheart': {
      relationships: season1Relationships['arys-oakheart'],
      chronicle: season1Chronicles['arys-oakheart'],
      role: [
        {
          episode: 8,
          chapter: 58,
          value: {
            it: 'Cavaliere della Guardia reale',
            en: 'Knight of the Kingsguard',
          },
        },
        // Stage 5 (#1843): Princess Myrcella's sworn shield at Sunspear, The
        // Soiled Knight of A Feast for Crows (site chapter 239). Episode 42,
        // which adapts it, only orders it.
        {
          episode: 42,
          chapter: 239,
          source: 'chapter',
          value: {
            it: 'Scudo giurato della principessa Myrcella a Dorne',
            en: 'Princess Myrcella’s sworn shield in Dorne',
          },
        },
      ],
      log: {
        it: 'È uno dei cavalieri della Guardia reale. È presente nella sala del trono quando Barristan Selmy viene congedato dalla Guardia reale.',
        en: 'He is one of the knights of the Kingsguard. He is in the throne room when Barristan Selmy is dismissed from the Kingsguard.',
      },
      status: [
        { episode: 8, chapter: 58, value: 'alive' },
        // Killed on the Greenblood, told in The Queenmaker of A Feast for
        // Crows (chapter 247). The book's alone; episode 8 orders it.
        { episode: 8, chapter: 247, source: 'chapter', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 8,
          chapter: 58,
          factions: ['kingsguard'],
          value: { it: 'Guardia reale', en: 'Kingsguard' },
        },
      ],
    },
    'lancel-lannister': {
      relationships: season1Relationships['lancel-lannister'],
      chronicle: season1Chronicles['lancel-lannister'],
      role: [
        {
          episode: 3,
          chapter: 31,
          value: { it: 'Scudiero di re Robert', en: 'Squire to King Robert' },
        },
        // Knighted after the king's death, he carries the queen's orders:
        // Tyrion asks when he was knighted in "Garden of Bones" (episode
        // 14) and in Tyrion VII (chapter 103).
        {
          episode: 14,
          chapter: 103,
          value: {
            it: 'Cavaliere al servizio della regina',
            en: 'Knight in the queen’s service',
          },
        },
        // Stage 5 (#1842): at Lord Tywin's wake he begs Cersei's
        // forgiveness and speaks of his new faith: "The Wars To Come"
        // (episode 41) and Cersei II of A Feast for Crows (site chapter 233).
        {
          episode: 41,
          chapter: 233,
          value: {
            it: 'Penitente, devoto alla Fede',
            en: 'Penitent, devoted to the Faith',
          },
        },
        // He serves the Faith in arms: the show's Faith Militant, the star
        // carved on his brow, in "Sons of the Harpy" (episode 44); the
        // books' Warrior's Sons, whose vows he means to take in Jaime IV
        // (256) and is in King's Landing for by Cersei VIII (site chapter
        // 262), the later pin (A Wiki of Ice and Fire, High Sparrow, cites
        // both).
        {
          episode: 44,
          chapter: 262,
          value: {
            it: 'Votato al Credo Militante',
            en: 'Sworn to the Faith Militant',
          },
        },
      ],
      log: {
        it: 'È uno degli scudieri di re Robert Baratheon e lo serve da vicino. Il re lo tratta con poca pazienza.',
        en: 'He is one of King Robert Baratheon’s squires and waits on him closely. The king has little patience with him.',
      },
      status: [
        { episode: 3, chapter: 31, value: 'alive' },
        // Dies under the Great Sept in "The Winds of Winter" (episode 60).
        // The show's alone: in the books he is alive, so chapter 344 only
        // orders it.
        { episode: 60, chapter: 344, source: 'episode', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 3,
          chapter: 31,
          factions: ['house-lannister'],
          value: { it: 'Casa Lannister', en: 'House Lannister' },
        },
        // Stage 5 (#1842): with his role step above, 44 / 262. His birth
        // house stays (owner, 2026-12-28, #2495; #2030).
        {
          episode: 44,
          chapter: 262,
          factions: ['faith-militant', 'house-lannister'],
          value: {
            it: 'Credo Militante, nato in Casa Lannister',
            en: 'Faith Militant, born into House Lannister',
          },
        },
      ],
    },
    'dontos-hollard': {
      relationships: season1Relationships['dontos-hollard'],
      chronicle: season1Chronicles['dontos-hollard'],
      role: [
        { episode: 11, chapter: 58, value: { it: 'Cavaliere', en: 'Knight' } },
        // Joffrey makes him his fool at the name-day tourney, in Sansa I of
        // A Clash of Kings (chapter 76). The show tells it at his gate, but a
        // timeline takes one entry per episode, so the show's fool waits one
        // episode, late rather than early.
        {
          episode: 12,
          chapter: 76,
          value: {
            it: 'Cavaliere e giullare di corte',
            en: 'Knight and court fool',
          },
        },
      ],
      log: {
        it: 'È un cavaliere alla corte di re Joffrey, dove si presenta ubriaco.',
        en: 'He is a knight at King Joffrey’s court, where he turns up drunk.',
      },
      status: [
        { episode: 11, chapter: 58, value: 'alive' },
        // Littlefinger's men kill him in "Breaker of Chains" (episode 33)
        // and in Sansa V of A Storm of Swords (chapter 205).
        { episode: 33, chapter: 205, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 11,
          chapter: 58,
          value: { it: 'Corte reale', en: 'Royal court' },
        },
      ],
    },
    'hugh-of-the-vale': {
      relationships: season1Relationships['hugh-of-the-vale'],
      chronicle: season1Chronicles['hugh-of-the-vale'],
      role: {
        it: 'Cavaliere, ex scudiero di Jon Arryn',
        en: 'Knight, Jon Arryn’s former squire',
      },
      log: {
        it: 'Era lo scudiero di Jon Arryn, e ora è cavaliere. Nel torneo del Primo Cavaliere affronta Gregor Clegane, che lo uccide con la lancia.',
        en: 'He was Jon Arryn’s squire and is now a knight. In the Hand’s tourney he rides against Gregor Clegane, who kills him with his lance.',
      },
      status: [{ episode: 4, chapter: 30, value: 'deceased' }],
      affiliation: [
        {
          episode: 4,
          chapter: 30,
          value: { it: 'Corte reale', en: 'Royal court' },
        },
      ],
    },
    'tobho-mott': {
      relationships: season1Relationships['tobho-mott'],
      chronicle: season1Chronicles['tobho-mott'],
      role: { it: 'Mastro armaiolo', en: 'Master armorer' },
      log: {
        it: 'Ha la sua bottega in una via di fabbri di Approdo del Re. Eddard Stark va da lui per vedere il ragazzo che Jon Arryn era venuto a cercare, il suo apprendista Gendry.',
        en: 'He keeps his shop on a street of smiths in King’s Landing. Eddard Stark comes to see the boy Jon Arryn had come looking for, his apprentice Gendry.',
      },
      status: [{ episode: 4, chapter: 28, value: 'alive' }],
      affiliation: [
        {
          episode: 4,
          chapter: 28,
          value: {
            it: 'Popolo di Approdo del Re',
            en: 'Smallfolk of King’s Landing',
          },
        },
      ],
    },
    'mhaegen': {
      relationships: season1Relationships.mhaegen,
      chronicle: season1Chronicles.mhaegen,
      role: { it: 'Prostituta', en: 'Prostitute' },
      log: {
        it: 'Lavora in uno dei bordelli di Ditocorto. Mostra a Eddard Stark la sua bambina, figlia di re Robert.',
        en: 'She works in one of Littlefinger’s brothels. She shows Eddard Stark her baby daughter, King Robert’s child.',
      },
      status: [{ episode: 5, chapter: 36, value: 'alive' }],
      affiliation: [
        {
          episode: 5,
          chapter: 36,
          value: { it: 'Bordello di Ditocorto', en: 'Littlefinger’s brothel' },
        },
      ],
    },
    'vayon-poole': {
      relationships: season1Relationships['vayon-poole'],
      chronicle: season1Chronicles['vayon-poole'],
      role: { it: 'Intendente di Casa Stark', en: 'Steward of House Stark' },
      log: {
        it: 'Gestisce la casa di Eddard Stark. Lo segue a sud quando diventa Primo Cavaliere del Re.',
        en: 'He runs Eddard Stark’s household. He follows him south when he becomes Hand of the King.',
      },
      status: [
        { episode: 8, chapter: 17, source: 'chapter', value: 'alive' },
        // Killed in the purge of Eddard's household: on screen in "The Pointy
        // End" (episode 8), his threshold, and told in Sansa IV (chapter 52).
        { episode: 8, chapter: 52, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 8,
          chapter: 17,
          factions: ['house-stark'],
          value: { it: 'Casa Stark', en: 'House Stark' },
        },
      ],
    },
    'tomard': {
      relationships: season1Relationships.tomard,
      chronicle: season1Chronicles.tomard,
      role: { it: 'Guardia di Casa Stark', en: 'Guard of House Stark' },
      log: {
        it: 'È uno degli uomini della guardia di Eddard Stark ad Approdo del Re.',
        en: 'He is one of the men of Eddard Stark’s guard in King’s Landing.',
      },
      status: [
        { episode: 7, chapter: 23, value: 'alive' },
        { episode: 7, chapter: 50, source: 'chapter', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 7,
          chapter: 23,
          factions: ['house-stark'],
          value: { it: 'Casa Stark', en: 'House Stark' },
        },
      ],
    },
    'harwin': {
      relationships: season1Relationships.harwin,
      chronicle: season1Chronicles.harwin,
      role: [
        {
          episode: 1,
          chapter: 2,
          value: { it: 'Guardia di Casa Stark', en: 'Guard of House Stark' },
        },
        // The books' alone (#1990), at the pin of his affiliation (#1636).
        {
          episode: 22,
          chapter: 161,
          source: 'chapter',
          value: {
            it: 'Fuorilegge della Fratellanza senza vessilli',
            en: 'Outlaw of the Brotherhood Without Banners',
          },
        },
      ],
      log: {
        it: 'Cavalca con il seguito di Eddard Stark all’esecuzione del disertore. Quando i ragazzi trovano i cuccioli di meta-lupo, dice che non si possono tenere.',
        en: 'He rides with Eddard Stark’s party to the deserter’s execution. When the boys find the direwolf pups, he says they cannot be kept.',
      },
      status: [{ episode: 1, chapter: 2, value: 'alive' }],
      affiliation: [
        {
          episode: 1,
          chapter: 2,
          factions: ['house-stark'],
          value: { it: 'Casa Stark', en: 'House Stark' },
        },
        // Eddard XI, the dispatch that sends Alyn's twenty (#1355, #1361).
        {
          episode: 6,
          chapter: 44,
          source: 'chapter',
          factions: ['house-stark'],
          value: {
            it: 'Casa Stark, uomini di Beric Dondarrion',
            en: 'House Stark, Beric Dondarrion’s company',
          },
        },
        // The books' alone (#1636): in Arya III (chapter 161) he tells Arya
        // he now serves a brotherhood loyal to Lord Beric. The show's Harwin
        // is not in season 3; episode 22 only orders it.
        {
          episode: 22,
          chapter: 161,
          source: 'chapter',
          value: {
            it: 'Fratellanza senza vessilli',
            en: 'Brotherhood Without Banners',
          },
        },
      ],
    },
    'alyn': {
      relationships: season1Relationships.alyn,
      chronicle: season1Chronicles.alyn,
      role: [
        {
          episode: 1,
          chapter: 13,
          value: { it: 'Guardia di Casa Stark', en: 'Guard of House Stark' },
        },
        // Eddard XI: Eddard sends twenty of his men with Lord Beric, under
        // Alyn. Fat Tom, not Alyn, commands the Hand's guard after (#1355).
        {
          episode: 6,
          chapter: 44,
          source: 'chapter',
          value: {
            it: 'A capo di venti uomini di Eddard',
            en: 'Leader of twenty of Eddard’s men',
          },
        },
      ],
      log: {
        it: 'È una delle guardie di Eddard Stark sulla strada del Re. Una mattina lo sveglia perché il re vuole cavalcare con lui.',
        en: 'He is one of Eddard Stark’s guards on the kingsroad. One morning he wakes him because the king wants to ride with him.',
      },
      status: [
        { episode: 1, chapter: 13, value: 'alive' },
        // Dead by Arya VI of A Storm of Swords (chapter 178), where Tom of
        // Sevenstreams names him among the dead laid at the Hound's feet (A
        // Wiki of Ice and Fire, Alyn, #1628). Whether he fell at the
        // Mummer's Ford or later, the book does not say.
        { episode: 21, chapter: 178, source: 'chapter', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 1,
          chapter: 13,
          factions: ['house-stark'],
          value: { it: 'Casa Stark', en: 'House Stark' },
        },
        {
          episode: 6,
          chapter: 44,
          source: 'chapter',
          factions: ['house-stark'],
          value: {
            it: 'Casa Stark, uomini di Beric Dondarrion',
            en: 'House Stark, Beric Dondarrion’s company',
          },
        },
      ],
    },
    'beric-dondarrion': {
      relationships: season1Relationships['beric-dondarrion'],
      chronicle: season1Chronicles['beric-dondarrion'],
      role: [
        {
          episode: 6,
          chapter: 28,
          value: { it: 'Lord di Blackhaven', en: 'Lord of Blackhaven' },
        },
        {
          episode: 6,
          chapter: 44,
          source: 'chapter',
          value: {
            it: 'A capo degli uomini mandati contro Gregor Clegane',
            en: 'Leader of the riders sent against Gregor Clegane',
          },
        },
        // Stage 3 (#1636): the outlaws who fight on in King Robert's name
        // answer to him. The show brings him before the Hound as the leader
        // of the Brotherhood Without Banners in "And Now His Watch Is Ended"
        // (episode 24); in Arya III (chapter 161) Harwin tells Arya that he
        // serves a brotherhood loyal to Lord Beric.
        {
          episode: 24,
          chapter: 161,
          value: {
            it: 'Capo della Fratellanza senza vessilli',
            en: 'Leader of the Brotherhood Without Banners',
          },
        },
      ],
      log: {
        it: 'È un lord delle Terre della Tempesta. Si trova ad Approdo del Re, alla corte del re.',
        en: 'He is a lord of the stormlands. He is in King’s Landing, at the king’s court.',
      },
      status: [
        { episode: 6, chapter: 28, value: 'alive' },
        // Dies for Arya in "The Long Night" (episode 70); in Brienne VIII of
        // A Feast for Crows (chapter 268) he has given his last life to
        // Catelyn.
        { episode: 70, chapter: 268, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 6,
          chapter: 28,
          value: { it: 'Casa Dondarrion', en: 'House Dondarrion' },
        },
        // With his role, 24 / 161 (#1636).
        {
          episode: 24,
          chapter: 161,
          value: {
            it: 'Fratellanza senza vessilli',
            en: 'Brotherhood Without Banners',
          },
        },
      ],
    },
    'thoros-of-myr': {
      relationships: season1Relationships['thoros-of-myr'],
      chronicle: season1Chronicles['thoros-of-myr'],
      role: { it: 'Prete rosso', en: 'Red priest' },
      log: {
        it: 'È un prete rosso, arrivato nei Sette Regni da Myr, una delle città libere.',
        en: 'He is a red priest, come to the Seven Kingdoms from Myr, one of the free cities.',
      },
      status: [
        { episode: 22, chapter: 30, value: 'alive' },
        // Dies of the cold in "Beyond the Wall" (episode 66). The show's
        // alone: in the books he is alive, so chapter 344 only orders it.
        { episode: 66, chapter: 344, source: 'episode', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 22,
          chapter: 30,
          value: { it: 'Preti rossi', en: 'Red priests' },
        },
        {
          episode: 22,
          chapter: 44,
          source: 'chapter',
          value: {
            it: 'Uomini di Beric Dondarrion',
            en: 'Beric Dondarrion’s company',
          },
        },
        // Stage 3 (#1636): the show meets him leading a band of the
        // Brotherhood Without Banners at his gate, "Dark Wings, Dark Words"
        // (episode 22), which already holds his first affiliation, so the
        // step takes "Walk of Punishment" (episode 23), where he leads them
        // on from the inn. The books: Arya III (161) has him only in
        // Harwin's tale; Arya IV (chapter 166) is the first to tie him to
        // the band, which seeks him with Lord Beric.
        {
          episode: 23,
          chapter: 166,
          value: {
            it: 'Fratellanza senza vessilli',
            en: 'Brotherhood Without Banners',
          },
        },
      ],
    },
    'balon-swann': {
      relationships: season1Relationships['balon-swann'],
      chronicle: season1Chronicles['balon-swann'],
      role: [
        { episode: 4, chapter: 30, value: { it: 'Cavaliere', en: 'Knight' } },
        // The queen names him to the Kingsguard in Preston Greenfield's
        // place: Tyrion XI (chapter 123). Episode 18 only orders it.
        {
          episode: 18,
          chapter: 123,
          source: 'chapter',
          value: {
            it: 'Cavaliere della Guardia reale',
            en: 'Knight of the Kingsguard',
          },
        },
        // Stage 5 (#1843): the queen's council sends him to Dorne with Ser
        // Gregor's head, Cersei IV of A Feast for Crows (site chapter 243).
        // Episode 42, which adapts it, only orders it.
        {
          episode: 42,
          chapter: 243,
          source: 'chapter',
          value: {
            it: 'Cavaliere della Guardia reale mandato a Dorne',
            en: 'Knight of the Kingsguard sent to Dorne',
          },
        },
        // Stage 6 (#1961), the books' alone: he brings the skull to Sunspear
        // and feasts with Prince Doran in The Watcher (site chapter 310); in
        // the epilogue (344) he is hunting Darkstar (A Wiki of Ice and Fire,
        // Chapter 38 and Balon Swann). "The Red Woman" (episode 51) lists
        // the first and "The Winds of Winter" (episode 60) the second; they
        // only order them.
        {
          episode: 51,
          chapter: 310,
          source: 'chapter',
          value: {
            it: 'Cavaliere della Guardia reale, ospite del principe Doran a Lancia del Sole',
            en: 'Knight of the Kingsguard, Prince Doran’s guest at Sunspear',
          },
        },
        {
          episode: 60,
          chapter: 344,
          source: 'chapter',
          value: {
            it: 'Cavaliere della Guardia reale, a caccia di Gerold Dayne a Dorne',
            en: 'Knight of the Kingsguard, hunting Gerold Dayne in Dorne',
          },
        },
      ],
      log: {
        it: 'È un cavaliere di Casa Swann, nelle Terre della Tempesta. Partecipa alla giostra nel torneo del Primo Cavaliere ad Approdo del Re.',
        en: 'He is a knight of House Swann, in the stormlands. He rides in the joust at the Hand’s tourney in King’s Landing.',
      },
      status: [{ episode: 4, chapter: 30, value: 'alive' }],
      affiliation: [
        {
          episode: 4,
          chapter: 30,
          value: { it: 'Casa Swann', en: 'House Swann' },
        },
        {
          episode: 18,
          chapter: 123,
          source: 'chapter',
          factions: ['kingsguard'],
          value: { it: 'Guardia reale', en: 'Kingsguard' },
        },
      ],
    },
    'robar-royce': {
      relationships: season1Relationships['robar-royce'],
      chronicle: season1Chronicles['robar-royce'],
      role: [
        {
          episode: 4,
          chapter: 30,
          source: 'chapter',
          value: { it: 'Cavaliere', en: 'Knight' },
        },
        // Books only (#2388): Catelyn III of A Clash of Kings (chapter 105),
        // where he is one of Renly's Rainbow Guard and escorts Catelyn to the
        // sept (A Wiki of Ice and Fire, Chapter 31 and Robar Royce). He is
        // at the feast of Catelyn II (96), but its synopsis does not say he
        // belongs to the guard. Episode 14 only orders it. No "former guard"
        // step at Renly's death (107), unlike Loras and Brienne: Robar dies
        // the same night, told in Tyrion VIII (110).
        {
          episode: 14,
          chapter: 105,
          source: 'chapter',
          value: {
            it: 'Cavaliere della Guardia Arcobaleno di Renly',
            en: 'Knight of Renly’s Rainbow Guard',
          },
        },
      ],
      log: {
        it: 'È uno dei figli del lord di Runestone, nella Valle di Arryn. Giostra nel torneo del Primo Cavaliere ad Approdo del Re.',
        en: 'He is one of the sons of the lord of Runestone, in the Vale of Arryn. He rides in the Hand’s tourney in King’s Landing.',
      },
      status: [
        { episode: 4, chapter: 30, value: 'alive' },
        // Loras kills him at Storm's End, told in Tyrion VIII of A Clash of
        // Kings (chapter 110). The book's alone; episode 15 orders it.
        { episode: 15, chapter: 110, source: 'chapter', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 4,
          chapter: 30,
          value: { it: 'Casa Royce', en: 'House Royce' },
        },
      ],
    },
    'yohn-royce': {
      relationships: season1Relationships['yohn-royce'],
      chronicle: season1Chronicles['yohn-royce'],
      role: [
        {
          episode: 38,
          chapter: 30,
          value: { it: 'Lord di Runestone', en: 'Lord of Runestone' },
        },
        // Stage 5 (#1846), the books' alone: he leads the Lords Declarant up
        // to the Eyrie to remove Petyr Baelish and foster Lord Robert at
        // Runestone, in Alayne I of A Feast for Crows (chapter 249; A Wiki of
        // Ice and Fire, Chapter 23). No season-5 episode lists the chapter;
        // episode 43 only orders it. His show part, taking Robin as his ward
        // ("The Wars To Come", 41), is told on Robin's role.
        {
          episode: 43,
          chapter: 249,
          source: 'chapter',
          value: {
            it: 'Lord di Runestone, uno dei lord dichiaranti',
            en: 'Lord of Runestone, one of the Lords Declarant',
          },
        },
      ],
      log: {
        it: 'È il capo di Casa Royce. È uno dei grandi lord della Valle di Arryn, vassalli di Casa Arryn.',
        en: 'He heads House Royce. He is one of the great lords of the Vale, sworn to House Arryn.',
      },
      status: [{ episode: 38, chapter: 30, value: 'alive' }],
      affiliation: [
        {
          episode: 38,
          chapter: 30,
          value: { it: 'Casa Royce', en: 'House Royce' },
        },
      ],
    },
    'jason-mallister': {
      relationships: season1Relationships['jason-mallister'],
      chronicle: season1Chronicles['jason-mallister'],
      role: { it: 'Capo di Casa Mallister', en: 'Head of House Mallister' },
      log: {
        it: 'Passa con i suoi uomini davanti alla locanda all’incrocio, diretto al torneo del Primo Cavaliere. Catelyn Stark lo vede passare.',
        en: 'He rides past the inn at the crossroads with his men, on his way to the Hand’s tourney. Catelyn Stark sees him go by.',
      },
      status: [{ episode: 4, chapter: 29, value: 'alive' }],
      affiliation: [
        {
          episode: 4,
          chapter: 29,
          value: { it: 'Casa Mallister', en: 'House Mallister' },
        },
      ],
    },
    'masha-heddle': {
      relationships: season1Relationships['masha-heddle'],
      chronicle: season1Chronicles['masha-heddle'],
      role: { it: 'Locandiera', en: 'Innkeeper' },
      log: {
        it: 'Gestisce la locanda all’incrocio, sulla strada del Re. Sotto il suo tetto Catelyn Stark fa arrestare Tyrion Lannister.',
        en: 'She runs the inn at the crossroads, on the kingsroad. Under her roof Catelyn Stark has Tyrion Lannister seized.',
      },
      status: [
        { episode: 4, chapter: 29, value: 'alive' },
        { episode: 8, chapter: 57, source: 'chapter', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 4,
          chapter: 29,
          value: {
            it: 'Popolo delle Terre dei Fiumi',
            en: 'Smallfolk of the riverlands',
          },
        },
      ],
    },
    'kevan-lannister': {
      relationships: season1Relationships['kevan-lannister'],
      chronicle: season1Chronicles['kevan-lannister'],
      role: [
        {
          episode: 8,
          chapter: 57,
          value: {
            it: 'Fratello e capitano di lord Tywin',
            en: 'Lord Tywin’s brother and captain',
          },
        },
        // Stage 5 (#1842): he refuses the queen's offer and leaves court.
        // The show's "The House of Black and White" (episode 42) has him
        // turn down her council and go to Casterly Rock; the books have him
        // refuse to be Hand unless she leaves the city, in Cersei II (233),
        // and ride west with Lord Tywin's body in Jaime II (site chapter
        // 242), the pin.
        {
          episode: 42,
          chapter: 242,
          value: {
            it: 'Fratello di lord Tywin, lontano dalla corte',
            en: 'Lord Tywin’s brother, gone from court',
          },
        },
        // Show only: Pycelle summons him back as Hand and he has arrived by
        // "Hardhome" (episode 48). The books bring him back in A Dance with
        // Dragons as Lord Regent, not Hand; Cersei I there (site chapter
        // 326), the chapter the episode adapts for him, only orders it.
        {
          episode: 48,
          chapter: 326,
          source: 'episode',
          value: { it: 'Primo Cavaliere del re', en: 'Hand of the King' },
        },
        // Stage 6 (#1983), the books' own: he is back in King's Landing as
        // Lord Regent, visits Cersei in her cell and tells her Mace Tyrell is
        // Hand, in Cersei I of A Dance with Dragons (site chapter 326; A
        // Wiki of Ice and Fire, Chapter 54 and Epilogue; Ice and Fire Wiki,
        // Kevan Lannister). Episode 48, which adapts the chapter for him,
        // only orders it.
        {
          episode: 48,
          chapter: 326,
          source: 'chapter',
          value: {
            it: 'Lord reggente per re Tommen',
            en: 'Lord Regent for King Tommen',
          },
        },
      ],
      log: {
        it: 'Combatte al fianco del fratello Tywin nell’esercito Lannister. È con lui quando Tyrion raggiunge l’esercito con i clan delle montagne.',
        en: 'He fights beside his brother Tywin in the Lannister army. He is with him when Tyrion reaches the army with the mountain clans.',
      },
      status: [
        { episode: 8, chapter: 57, value: 'alive' },
        { episode: 60, chapter: 344, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 8,
          chapter: 57,
          factions: ['house-lannister'],
          value: { it: 'Casa Lannister', en: 'House Lannister' },
        },
      ],
    },
    'addam-marbrand': {
      relationships: season1Relationships['addam-marbrand'],
      chronicle: season1Chronicles['addam-marbrand'],
      role: [
        {
          episode: 10,
          chapter: 63,
          value: {
            it: 'Cavaliere, comandante degli esploratori',
            en: 'Knight, commander of outriders',
          },
        },
        // The books' alone (#1634): Bronn tells Tyrion that Ser Addam has
        // the City Watch in Jacelyn Bywater's place, in Tyrion I of A Storm
        // of Swords (chapter 148). The show never gives him the Watch, so
        // episode 21 only orders it.
        {
          episode: 21,
          chapter: 148,
          source: 'chapter',
          value: {
            it: 'Comandante della Guardia cittadina',
            en: 'Commander of the City Watch',
          },
        },
        // Stage 5 (#1849), the books' alone: Jaime takes him from Cersei to
        // ride with him to Riverrun, in Jaime III of A Feast for Crows
        // (chapter 253; A Wiki of Ice and Fire, Chapter 27). "The House of
        // Black and White" (42), which lists the chapter, only orders it.
        {
          episode: 42,
          chapter: 253,
          source: 'chapter',
          value: {
            it: 'Cavaliere al seguito di Jaime Lannister nelle Terre dei Fiumi',
            en: 'Knight riding with Jaime Lannister in the riverlands',
          },
        },
      ],
      log: {
        it: 'Serve nell’esercito di Tywin Lannister, dove guida gli esploratori a cavallo. È tra i comandanti che lord Tywin ascolta in consiglio.',
        en: 'He serves in Tywin Lannister’s army, where he leads the outriders. He is among the captains Lord Tywin hears in council.',
      },
      status: [{ episode: 10, chapter: 63, value: 'alive' }],
      affiliation: [
        {
          episode: 10,
          chapter: 63,
          value: { it: 'Casa Marbrand', en: 'House Marbrand' },
        },
      ],
    },
    'podrick-payne': {
      relationships: season1Relationships['podrick-payne'],
      chronicle: season1Chronicles['podrick-payne'],
      role: [
        {
          episode: 19,
          chapter: 63,
          value: {
            it: 'Scudiero di Tyrion Lannister',
            en: 'Squire to Tyrion Lannister',
          },
        },
        // Stage 4 (#1751): Jaime sends him with Brienne as her squire in
        // "Oathkeeper" (episode 34). The books have him find her on the road
        // to Maidenpool and ask to ride with her in Brienne II of A Feast for
        // Crows (chapter 235), past the stage (#852). The text says only what
        // both media tell.
        {
          episode: 34,
          chapter: 235,
          value: {
            it: 'In viaggio con Brienne di Tarth',
            en: 'Travelling with Brienne of Tarth',
          },
        },
        // Stage 8 (#2633), the show's alone: he comes back to Winterfell with
        // Brienne, in the background of "Winterfell" (episode 68; Game of
        // Thrones Wiki, the episode's notes). Chapter 344 only orders it.
        {
          episode: 68,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'A Grande Inverno con Brienne di Tarth',
            en: 'At Winterfell with Brienne of Tarth',
          },
        },
        // Stage 8 (#2633), the show's alone: now a knight, he leaves the small
        // council with King Bran, "The Iron Throne" (episode 73). Chapter 344
        // only orders it.
        {
          episode: 73,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Cavaliere al servizio di re Bran',
            en: 'Knight in King Bran’s service',
          },
        },
      ],
      // Log lengthened for #1831 with what both media hold by episode 19 and
      // site chapter 63, which tell different battles, so the story keeps only
      // what both show. Show: the Podrick Payne page, season 2 (GOT209):
      // Tyrion’s squire, dressing him in his armour before the Battle of the
      // Blackwater. Books: A Wiki of Ice and Fire, Chapter 62 (Tyrion VIII, site
      // 63): his new squire Podrick Payne helping him into ill-fitting armour
      // before the battle on the Green Fork. What Podrick does in the battle on
      // screen is past the book gate.
      log: {
        it: 'Podrick Payne è un ragazzo timido e di poche parole, che fa da scudiero a Tyrion Lannister. Tyrion è il figlio di lord Tywin Lannister, e i Lannister sono in guerra con gli Stark. Prima di una battaglia Podrick aiuta Tyrion a indossare l’armatura, e Tyrion va a combattere.',
        en: 'Podrick Payne is a shy boy of few words, who serves Tyrion Lannister as his squire. Tyrion is the son of Lord Tywin Lannister, and the Lannisters are at war with the Starks. Before a battle Podrick helps Tyrion into his armour, and Tyrion goes out to fight.',
      },
      status: [
        { episode: 19, chapter: 63, value: 'alive' },
        // Stage 5 (#1849), the books' alone: the outlaws take him with
        // Brienne and Hyle Hunt and their leader sentences them to hang, in
        // Brienne VIII of A Feast for Crows (chapter 268); the chapter ends
        // with the nooses tightening (A Wiki of Ice and Fire, Chapter 42).
        // "No One" (58), which lists the chapter, only orders it.
        { episode: 58, chapter: 268, source: 'chapter', value: 'captured' },
      ],
      affiliation: [
        {
          episode: 19,
          chapter: 63,
          value: {
            it: 'Casa Payne, al servizio di Casa Lannister',
            en: 'House Payne, in House Lannister’s service',
          },
        },
        // Stage 8 (#2659), the show's alone: after Bran is chosen king,
        // Podrick is knighted and made a member of the Kingsguard, "The Iron
        // Throne" (episode 73; Game of Thrones Wiki, Podrick Payne). Chapter
        // 344 only orders it. House Payne is no faction.
        {
          episode: 73,
          chapter: 344,
          source: 'episode',
          factions: ['kingsguard'],
          value: { it: 'Guardia reale', en: 'Kingsguard' },
        },
      ],
    },
    'stevron-frey': {
      relationships: season1Relationships['stevron-frey'],
      chronicle: season1Chronicles['stevron-frey'],
      role: { it: 'Erede delle Torri Gemelle', en: 'Heir to the Twins' },
      log: {
        it: 'È accanto al padre alle Torri Gemelle quando Catelyn Stark viene a trattare il passaggio del fiume per l’esercito di Robb.',
        en: 'He is at his father’s side at the Twins when Catelyn Stark comes to bargain for Robb’s army to cross the river.',
      },
      status: [
        { episode: 9, chapter: 60, value: 'alive' },
        { episode: 14, chapter: 109, source: 'chapter', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 9,
          chapter: 60,
          factions: ['house-frey'],
          value: { it: 'Casa Frey', en: 'House Frey' },
        },
      ],
    },
    'edmure-tully': {
      relationships: season1Relationships['edmure-tully'],
      chronicle: season1Chronicles['edmure-tully'],
      role: [
        {
          episode: 23,
          chapter: 72,
          value: {
            it: 'Figlio di lord Hoster Tully',
            en: 'Son of Lord Hoster Tully',
          },
        },
        // Lord after his father's death: the books' Hoster dies in Catelyn
        // IV (chapter 179), and Edmure is lord at his funeral. The show's
        // Hoster is dead when Edmure's record opens at episode 23, so a
        // second step there cannot be told apart; the step takes "The
        // Climb" (episode 26), where Edmure calls himself Lord Walder's
        // liege lord (owner check: Robb calls him lord of Riverrun in
        // episode 22, synopsis only) (#1635).
        {
          episode: 26,
          chapter: 179,
          value: { it: 'Lord di Delta delle Acque', en: 'Lord of Riverrun' },
        },
        // Stage 5 (#1849): no longer lord once the Freys hold him. Lord
        // Walder calls himself lord of Riverrun in "Mhysa" (episode 30), and
        // Tywin gives Riverrun to Emmon Frey in Tyrion VI of A Storm of
        // Swords (chapter 197), the pins of his capture (#1635).
        {
          episode: 30,
          chapter: 197,
          value: {
            it: 'Figlio di lord Hoster Tully, prigioniero dei Frey',
            en: 'Son of Lord Hoster Tully, a prisoner of the Freys',
          },
        },
        // The books' alone: Jaime VI of A Feast for Crows (chapter 264),
        // Jaime has him cut loose in the Frey camp, sends Ryman Frey back to
        // the Twins and keeps Edmure in his own pavilion (A Wiki of Ice and
        // Fire, Chapter 38). "No One" (58), which lists the chapter, only
        // orders it. The show's own step is at 270 below.
        {
          episode: 58,
          chapter: 264,
          source: 'chapter',
          value: {
            it: 'Figlio di lord Hoster Tully, prigioniero di Jaime Lannister',
            en: 'Son of Lord Hoster Tully, Jaime Lannister’s prisoner',
          },
        },
        // The books' alone: Jaime VII of A Feast for Crows (chapter 270),
        // Riverrun yields and he is escorted west to Casterly Rock as a
        // noble prisoner (A Wiki of Ice and Fire, Chapter 44). "No One"
        // (58), which lists the chapter, only orders it.
        {
          episode: 58,
          chapter: 270,
          source: 'chapter',
          value: {
            it: 'Figlio di lord Hoster Tully, mandato prigioniero a Castel Granito',
            en: 'Son of Lord Hoster Tully, sent as a prisoner to Casterly Rock',
          },
        },
        // The show's alone (#1990): Jaime lets him into Riverrun, and he
        // orders the garrison to yield, in "No One" (58). Jaime VII (270),
        // where the books' castle yields, only orders it.
        {
          episode: 58,
          chapter: 270,
          source: 'episode',
          value: {
            it: 'Figlio di lord Hoster Tully, ha ceduto Delta delle Acque ai Lannister',
            en: 'Son of Lord Hoster Tully, who has yielded Riverrun to the Lannisters',
          },
        },
        // The show's alone (#1990): Walder Frey says he is back in a cell,
        // in "The Winds of Winter" (60; Game of Thrones Wiki, Edmure Tully).
        // No chapter tells it, so 344 orders it.
        {
          episode: 60,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Figlio di lord Hoster Tully, di nuovo in cella presso i Frey',
            en: 'Son of Lord Hoster Tully, back in a cell of the Freys',
          },
        },
        // Stage 8 (#2633), the show's alone, with his status: he sits with the
        // lords who choose a king in the Dragonpit, "The Iron Throne" (episode
        // 73). Chapter 344 only orders both.
        {
          episode: 73,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Figlio di lord Hoster Tully, tra i lord riuniti nella Fossa del Drago',
            en: 'Son of Lord Hoster Tully, among the lords in the Dragonpit',
          },
        },
      ],
      log: {
        it: 'È il figlio di Hoster Tully e il fratello di Catelyn Stark e Lysa Arryn. Si trova a Delta delle Acque, il seggio della sua famiglia, insieme a Robb Stark e ai suoi alleati.',
        en: 'He is Hoster Tully’s son and the brother of Catelyn Stark and Lysa Arryn. He is at Riverrun, his family’s seat, together with Robb Stark and his allies.',
      },
      status: [
        { episode: 23, chapter: 72, value: 'alive' },
        // The Freys hold him after his wedding: Lord Walder says he spent
        // his wedding night in a dungeon, in "Mhysa" (episode 30), and Lord
        // Tywin tells Tyrion that Lord Frey keeps him hostage, in Tyrion VI
        // of A Storm of Swords (chapter 197, #1635).
        { episode: 30, chapter: 197, value: 'captured' },
        // Stage 8 (#2633), the show's alone: see his role.
        { episode: 73, chapter: 344, source: 'episode', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 23,
          chapter: 72,
          factions: ['house-tully'],
          value: { it: 'Casa Tully', en: 'House Tully' },
        },
      ],
    },
    'hoster-tully': {
      relationships: season1Relationships['hoster-tully'],
      chronicle: season1Chronicles['hoster-tully'],
      role: { it: 'Lord di Delta delle Acque', en: 'Lord of Riverrun' },
      log: {
        it: 'È il padre di Catelyn Stark, Lysa Arryn ed Edmure Tully. La sua casata, i Tully, governa le Terre dei Fiumi da Delta delle Acque.',
        en: 'He is the father of Catelyn Stark, Lysa Arryn and Edmure Tully. His house, the Tullys, rules the riverlands from Riverrun.',
      },
      status: [
        { episode: 23, chapter: 72, source: 'chapter', value: 'alive' },
        // Dead on screen when his record opens; the book's death is Catelyn IV
        // of A Storm of Swords (#1242).
        { episode: 23, chapter: 179, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 23,
          chapter: 72,
          factions: ['house-tully'],
          value: { it: 'Casa Tully', en: 'House Tully' },
        },
      ],
    },
    'brynden-tully': {
      relationships: season1Relationships['brynden-tully'],
      chronicle: season1Chronicles['brynden-tully'],
      role: [
        {
          episode: 23,
          chapter: 35,
          value: { it: 'Cavaliere di Casa Tully', en: 'Knight of House Tully' },
        },
        // Stage 6 (#1959), the show's alone: Petyr Baelish tells Sansa that he
        // has retaken Riverrun, in "The Door" (episode 55; Game of Thrones
        // Wiki, the episode). In the books he never lost it, and the chapter
        // the episode lists for the talk, Sansa I of A Feast for Crows (236),
        // tells only of the siege, so 344 orders it.
        {
          episode: 55,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Cavaliere di Casa Tully, ha ripreso Delta delle Acque',
            en: 'Knight of House Tully, who has retaken Riverrun',
          },
        },
        // Stage 5 (#1849): he holds Riverrun against the Lannister and Frey
        // siege, in Jaime V of A Feast for Crows (chapter 259) and "The
        // Broken Man" (episode 57), which lists the chapter; the show's
        // threshold is later than the stage and kept (#852) (A Wiki of Ice
        // and Fire, Chapter 33; Game of Thrones Wiki, Brynden Tully).
        {
          episode: 57,
          chapter: 259,
          value: {
            it: 'Cavaliere di Casa Tully, asserragliato a Delta delle Acque sotto assedio',
            en: 'Knight of House Tully, holding Riverrun against a siege',
          },
        },
        // Stage 6 (#1959), the show's alone, with his status: he stays behind
        // to fight when the castle yields, in "No One" (episode 58; Game of
        // Thrones Wiki, the episode). Jaime VI (264) orders it, as his status.
        {
          episode: 58,
          chapter: 264,
          source: 'episode',
          value: {
            it: 'Cavaliere di Casa Tully, caduto alla resa di Delta delle Acque',
            en: 'Knight of House Tully, fallen at Riverrun’s surrender',
          },
        },
        // The books' alone: Jaime VII (chapter 270), he slips out of
        // Riverrun as it yields and is not found (Chapter 44). "No One"
        // (58), which lists the chapter, only orders it.
        {
          episode: 58,
          chapter: 270,
          source: 'chapter',
          value: {
            it: 'Cavaliere di Casa Tully, fuggito da Delta delle Acque',
            en: 'Knight of House Tully, escaped from Riverrun',
          },
        },
      ],
      log: {
        it: 'È il fratello del padre di Catelyn Stark e un cavaliere di Casa Tully. Lo chiamano il Pesce Nero.',
        en: 'He is the brother of Catelyn Stark’s father and a knight of House Tully. He is known as the Blackfish.',
      },
      status: [
        { episode: 23, chapter: 35, value: 'alive' },
        { episode: 58, chapter: 264, source: 'episode', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 23,
          chapter: 35,
          factions: ['house-tully'],
          value: { it: 'Casa Tully', en: 'House Tully' },
        },
        {
          episode: 23,
          chapter: 56,
          source: 'chapter',
          factions: ['house-tully'],
          value: {
            it: 'Casa Tully, esercito di Robb Stark',
            en: 'House Tully, Robb Stark’s host',
          },
        },
        // Stage 5 (#1849), the books' alone: Robb's host ends with the Red
        // Wedding, in Catelyn VII of A Storm of Swords (chapter 195), while
        // he holds Riverrun; episode 29 only orders it.
        {
          episode: 29,
          chapter: 195,
          source: 'chapter',
          factions: ['house-tully'],
          value: { it: 'Casa Tully', en: 'House Tully' },
        },
      ],
    },
    'hot-pie': {
      relationships: season1Relationships['hot-pie'],
      chronicle: season1Chronicles['hot-pie'],
      role: [
        {
          episode: 10,
          chapter: 75,
          value: {
            it: 'Garzone di fornaio, recluta dei Guardiani della notte',
            en: 'Baker’s boy, Night’s Watch recruit',
          },
        },
        // Stage 3 (#1636): he stays behind to bake at the inn where the
        // outlaws take him, in "Walk of Punishment" (episode 23); Arya III
        // (chapter 161) tells that he stayed with Sharna at her inn.
        {
          episode: 23,
          chapter: 161,
          value: { it: 'Fornaio in una locanda', en: 'Baker at an inn' },
        },
      ],
      log: {
        it: 'Viaggia verso la Barriera con le reclute che Yoren porta ai Guardiani della notte. Lui e un’altra recluta prendono di mira Arya, che viaggia travestita da ragazzo.',
        en: 'He travels to the Wall with the recruits Yoren is taking to the Night’s Watch. He and another recruit pick on Arya, who is travelling disguised as a boy.',
      },
      status: [
        { episode: 10, chapter: 75, value: 'alive' },
        // Taken with Arya and Gendry in "What Is Dead May Never Die"
        // (episode 13) and Arya V (chapter 93); out of Harrenhal with them in
        // "The Prince of Winterfell" (episode 18) and Arya X (chapter 138).
        { episode: 13, chapter: 93, value: 'captured' },
        { episode: 18, chapter: 138, value: 'alive' },
      ],
      affiliation: [
        {
          episode: 10,
          chapter: 75,
          value: { it: 'Reclute di Yoren', en: 'Yoren’s recruits' },
        },
        // With his role: the show's inn is the one at the crossroads, the
        // books' the Inn of the Kneeling Man, so the shared text names
        // neither.
        {
          episode: 23,
          chapter: 161,
          value: {
            it: 'Una locanda nelle Terre dei Fiumi',
            en: 'An inn in the riverlands',
          },
        },
      ],
    },
    'lommy': {
      relationships: season1Relationships.lommy,
      chronicle: season1Chronicles.lommy,
      role: {
        it: 'Apprendista tintore, recluta dei Guardiani della notte',
        en: 'Dyer’s apprentice, Night’s Watch recruit',
      },
      log: {
        it: 'Viaggia verso la Barriera con le reclute di Yoren. Lui e Frittella prendono in giro Arya, che si fa passare per un ragazzo.',
        en: 'He travels to the Wall with Yoren’s recruits. He and Hot Pie mock Arya, who is passing as a boy.',
      },
      status: [
        { episode: 31, chapter: 75, source: 'chapter', value: 'alive' },
        // Polliver kills him in "What Is Dead May Never Die" (episode 13),
        // before the show names him, so the show record opens dead at its
        // gate, episode 31; Raff kills him in Arya V of A Clash of Kings
        // (chapter 93).
        { episode: 31, chapter: 93, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 31,
          chapter: 75,
          value: { it: 'Reclute di Yoren', en: 'Yoren’s recruits' },
        },
      ],
    },
    'jaqen-hghar': {
      relationships: season1Relationships['jaqen-hghar'],
      chronicle: season1Chronicles['jaqen-hghar'],
      role: [
        {
          episode: 12,
          chapter: 79,
          value: {
            it: 'Prigioniero, recluta dei Guardiani della notte',
            en: 'Prisoner, Night’s Watch recruit',
          },
        },
        // Stage 5 (#1844), the show's alone: he turns Arya away from the
        // temple's door, then takes her in, wearing Jaqen's face, in "The
        // House of Black and White" (episode 42). The books' priest there
        // is another man, who does not know the name; Arya I (chapter 232),
        // which the episode adapts, only orders it.
        {
          episode: 42,
          chapter: 232,
          source: 'episode',
          value: {
            it: 'Al servizio di un tempio di Braavos',
            en: 'Serving a temple in Braavos',
          },
        },
      ],
      log: {
        it: 'Viaggia verso nord in catene con altri due prigionieri, destinati ai Guardiani della notte. Parla di sé come di “un uomo”.',
        en: 'He travels north in chains with two other prisoners, bound for the Night’s Watch. He speaks of himself as “a man”.',
      },
      status: [{ episode: 12, chapter: 79, value: 'alive' }],
      affiliation: [
        {
          episode: 12,
          chapter: 79,
          value: { it: 'Reclute di Yoren', en: 'Yoren’s recruits' },
        },
        // At Harrenhal among the Lannister men-at-arms in "The Ghost of
        // Harrenhal" (episode 15); with Ser Amory Lorch's men when they ride
        // in, in Arya VII (chapter 104, #1465).
        {
          episode: 15,
          chapter: 104,
          value: { it: 'Uomini d’arme Lannister', en: 'Lannister men-at-arms' },
        },
        // Stage 5 (#1844), the show's alone: in "High Sparrow" (episode 43)
        // he tells Arya, who asks to be taught to be a Faceless Man, that
        // all men must serve, "Faceless Men most of all" (Game of Thrones
        // Wiki, Jaqen H'ghar, quoted). Arya II (chapter 248), which the
        // episode adapts, only orders it.
        {
          episode: 43,
          chapter: 248,
          source: 'episode',
          value: { it: 'Uomini senza volto', en: 'Faceless Men' },
        },
      ],
    },
    'rorge': {
      relationships: season1Relationships.rorge,
      chronicle: season1Chronicles.rorge,
      role: {
        it: 'Prigioniero, recluta dei Guardiani della notte',
        en: 'Prisoner, Night’s Watch recruit',
      },
      log: {
        it: 'Viaggia verso nord in catene con altri due prigionieri, destinati ai Guardiani della notte. Minaccia Arya dalla gabbia.',
        en: 'He travels north in chains with two other prisoners, bound for the Night’s Watch. He threatens Arya from the cage.',
      },
      status: [
        { episode: 12, chapter: 79, value: 'alive' },
        // Brienne kills him in Brienne VII of A Feast for Crows (chapter
        // 263). The record is the book's alone, so episode 37 only orders it.
        { episode: 37, chapter: 263, source: 'chapter', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 12,
          chapter: 79,
          value: { it: 'Reclute di Yoren', en: 'Yoren’s recruits' },
        },
        // With Jaqen H'ghar among Ser Amory Lorch's men when they ride into
        // Harrenhal, in Arya VII (chapter 104), and still one of them in Arya
        // VIII (chapter 112). Episode 15 only orders it (#1465).
        {
          episode: 15,
          chapter: 104,
          source: 'chapter',
          value: {
            it: 'Uomini di ser Amory Lorch',
            en: 'Ser Amory Lorch’s men',
          },
        },
        // Among the Brave Companions who take Jaime and Brienne on the
        // Duskendale road, where he strikes Jaime, in Jaime III of A Storm
        // of Swords (chapter 165). Episode 22 only orders it (#1637).
        {
          episode: 22,
          chapter: 165,
          source: 'chapter',
          value: { it: 'Bravi Camerati', en: 'Brave Companions' },
        },
      ],
    },
    'biter': {
      relationships: season1Relationships.biter,
      chronicle: season1Chronicles.biter,
      role: {
        it: 'Prigioniero, recluta dei Guardiani della notte',
        en: 'Prisoner, Night’s Watch recruit',
      },
      log: {
        it: 'Viaggia verso nord in catene con altri due prigionieri, destinati ai Guardiani della notte. Non parla, e sibila contro chi si avvicina alla gabbia.',
        en: 'He travels north in chains with two other prisoners, bound for the Night’s Watch. He does not speak, and hisses at anyone who comes near the cage.',
      },
      status: [
        { episode: 12, chapter: 79, value: 'alive' },
        // Gendry kills him, told in Brienne VIII of A Feast for Crows
        // (chapter 268). The record is the book's alone, so episode 37 only
        // orders it.
        { episode: 37, chapter: 268, source: 'chapter', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 12,
          chapter: 79,
          value: { it: 'Reclute di Yoren', en: 'Yoren’s recruits' },
        },
        // With Jaqen H'ghar among Ser Amory Lorch's men when they ride into
        // Harrenhal, in Arya VII (chapter 104), and still one of them in Arya
        // VIII (chapter 112). Episode 15 only orders it (#1465).
        {
          episode: 15,
          chapter: 104,
          source: 'chapter',
          value: {
            it: 'Uomini di ser Amory Lorch',
            en: 'Ser Amory Lorch’s men',
          },
        },
      ],
    },
    'will': {
      relationships: season1Relationships.will,
      chronicle: season1Chronicles.will,
      role: {
        it: 'Ranger dei Guardiani della notte',
        en: 'Ranger of the Night’s Watch',
      },
      log: {
        it: 'Segue le tracce dei bruti con ser Waymar Royce e Gared. Va avanti da solo e riferisce di un accampamento di uomini morti, ma quando i tre ci arrivano i corpi sono spariti.',
        en: 'He follows the trail of the wildlings with Ser Waymar Royce and Gared. He scouts ahead and reports a camp of dead men, but when the three reach it the bodies are gone.',
      },
      status: [{ episode: 1, chapter: 1, value: 'deceased' }],
      affiliation: [
        {
          episode: 1,
          chapter: 1,
          factions: ['nights-watch'],
          value: { it: 'Guardiani della notte', en: 'Night’s Watch' },
        },
      ],
    },
    'gared': {
      relationships: season1Relationships.gared,
      chronicle: season1Chronicles.gared,
      role: {
        it: 'Ranger dei Guardiani della notte',
        en: 'Ranger of the Night’s Watch',
      },
      log: {
        it: 'Segue le tracce dei bruti con ser Waymar Royce e Will. Consiglia di tornare indietro, ma ser Waymar non lo ascolta.',
        en: 'He follows the trail of the wildlings with Ser Waymar Royce and Will. He advises turning back, and Ser Waymar overrules him.',
      },
      status: [
        { episode: 1, chapter: 1, source: 'chapter', value: 'alive' },
        { episode: 1, chapter: 2, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 1,
          chapter: 1,
          factions: ['nights-watch'],
          value: { it: 'Guardiani della notte', en: 'Night’s Watch' },
        },
      ],
    },
    'waymar-royce': {
      relationships: season1Relationships['waymar-royce'],
      chronicle: season1Chronicles['waymar-royce'],
      role: {
        it: 'Ranger dei Guardiani della notte',
        en: 'Ranger of the Night’s Watch',
      },
      log: {
        it: 'Guida Will e Gared sulle tracce dei bruti. Rifiuta di tornare indietro e muore nella foresta.',
        en: 'He leads Will and Gared on the trail of the wildlings. He refuses to turn back, and he dies in the forest.',
      },
      status: [{ episode: 1, chapter: 1, value: 'deceased' }],
      affiliation: [
        {
          episode: 1,
          chapter: 1,
          factions: ['nights-watch'],
          value: { it: 'Guardiani della notte', en: 'Night’s Watch' },
        },
      ],
    },
    'grenn': {
      relationships: season1Relationships.grenn,
      chronicle: season1Chronicles.grenn,
      role: [
        {
          episode: 3,
          chapter: 20,
          value: {
            it: 'Recluta dei Guardiani della notte',
            en: 'Recruit of the Night’s Watch',
          },
        },
        {
          episode: 7,
          chapter: 49,
          value: {
            it: 'Confratello giurato dei Guardiani della notte, ranger',
            en: 'Sworn brother of the Night’s Watch, ranger',
          },
        },
      ],
      log: {
        it: 'Si addestra a Castello Nero, dove Jon Snow lo batte nel cortile. Con altre reclute affronta Jon nell’armeria.',
        en: 'He trains at Castle Black, where Jon Snow beats him in the yard. He and other recruits confront Jon in the armory.',
      },
      status: [
        { episode: 3, chapter: 20, value: 'alive' },
        { episode: 39, chapter: 199, source: 'episode', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 3,
          chapter: 20,
          factions: ['nights-watch'],
          value: { it: 'Guardiani della notte', en: 'Night’s Watch' },
        },
      ],
    },
    'pypar': {
      relationships: season1Relationships.pypar,
      chronicle: season1Chronicles.pypar,
      role: [
        {
          episode: 3,
          chapter: 20,
          value: {
            it: 'Recluta dei Guardiani della notte',
            en: 'Recruit of the Night’s Watch',
          },
        },
        {
          episode: 7,
          chapter: 49,
          value: {
            it: 'Confratello giurato dei Guardiani della notte',
            en: 'Sworn brother of the Night’s Watch',
          },
        },
      ],
      log: {
        it: 'Si addestra a Castello Nero con Jon Snow.',
        en: 'He trains at Castle Black with Jon Snow.',
      },
      status: [
        { episode: 3, chapter: 20, value: 'alive' },
        { episode: 39, chapter: 199, source: 'episode', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 3,
          chapter: 20,
          factions: ['nights-watch'],
          value: { it: 'Guardiani della notte', en: 'Night’s Watch' },
        },
      ],
    },
    'rast': {
      relationships: season1Relationships.rast,
      chronicle: season1Chronicles.rast,
      role: [
        {
          episode: 3,
          chapter: 27,
          value: {
            it: 'Recluta dei Guardiani della notte',
            en: 'Recruit of the Night’s Watch',
          },
        },
        {
          episode: 7,
          chapter: 49,
          source: 'episode',
          value: {
            it: 'Confratello giurato dei Guardiani della notte, ranger',
            en: 'Sworn brother of the Night’s Watch, ranger',
          },
        },
        // The show's alone: at Craster's Keep he stabs the Lord Commander in
        // the back when Karl Tanner kills Craster, in "And Now His Watch Is
        // Ended" (episode 24). The books' Rast is not at the keep; chapter
        // 177, where their mutiny is, only orders it (#1638).
        {
          episode: 24,
          chapter: 177,
          source: 'episode',
          value: {
            it: 'Ammutinato alla Fortezza di Craster',
            en: 'Mutineer at Craster’s Keep',
          },
        },
      ],
      log: {
        it: 'Si addestra a Castello Nero, dove combatte contro Jon Snow nel cortile.',
        en: 'He trains at Castle Black, where he fights Jon Snow in the yard.',
      },
      status: [
        { episode: 3, chapter: 27, value: 'alive' },
        { episode: 35, chapter: 199, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 3,
          chapter: 27,
          factions: ['nights-watch'],
          value: { it: 'Guardiani della notte', en: 'Night’s Watch' },
        },
        // Mutiny ends his membership (owner, 2026-12-28, #2028), at his role
        // step: he stabs the Lord Commander at Craster's Keep in "And Now His
        // Watch Is Ended" (episode 24). The books' Rast is not at the keep;
        // chapter 177 only orders it.
        mutineer({ episode: 24, chapter: 177 }, 'episode'),
      ],
    },
    'dareon': {
      relationships: season1Relationships.dareon,
      chronicle: season1Chronicles.dareon,
      role: [
        {
          episode: 7,
          chapter: 20,
          value: {
            it: 'Recluta dei Guardiani della notte',
            en: 'Recruit of the Night’s Watch',
          },
        },
        {
          episode: 8,
          chapter: 49,
          value: {
            it: 'Confratello giurato dei Guardiani della notte, attendente',
            en: 'Sworn brother of the Night’s Watch, steward',
          },
        },
        // Stage 5 (#1845), the books' alone: aboard the Blackbird with Sam,
        // Gilly and Aemon, bound for Braavos and a recruiter's post in the
        // south (Samwell II of A Feast for Crows, chapter 241). Episode 43,
        // the first whose "In the books" lists Samwell II, only orders it.
        {
          episode: 43,
          chapter: 241,
          source: 'chapter',
          value: {
            it: 'Confratello giurato dei Guardiani della notte, in viaggio per mare con Samwell Tarly',
            en: 'Sworn brother of the Night’s Watch, at sea with Samwell Tarly',
          },
        },
        // In Braavos he leaves Sam and the others for the brothels and tells
        // Sam he wants nothing more to do with the black (Samwell III,
        // chapter 252). Episode 42, which adapts Samwell III for Arya's
        // bravos, only orders it. His death in Cat of the Canals (260) was
        // filed before.
        {
          episode: 42,
          chapter: 252,
          source: 'chapter',
          value: {
            it: 'Disertore dei Guardiani della notte, a Braavos',
            en: 'Deserter from the Night’s Watch, in Braavos',
          },
        },
      ],
      log: {
        it: 'Fa parte dello stesso gruppo di reclute di Jon Snow a Castello Nero.',
        en: 'He is in the same group of recruits as Jon Snow at Castle Black.',
      },
      status: [
        { episode: 7, chapter: 20, value: 'alive' },
        { episode: 41, chapter: 260, source: 'chapter', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 7,
          chapter: 20,
          factions: ['nights-watch'],
          value: { it: 'Guardiani della notte', en: 'Night’s Watch' },
        },
        // Stage 5 (#1845), the books' alone: he forsakes the black in
        // Braavos (Samwell III, chapter 252), ordered as his role step is.
        {
          episode: 42,
          chapter: 252,
          source: 'chapter',
          value: { it: 'Nessuna fedeltà', en: 'No allegiance' },
        },
      ],
    },
    'halder': {
      relationships: season1Relationships.halder,
      chronicle: season1Chronicles.halder,
      role: [
        {
          episode: 7,
          chapter: 20,
          value: {
            it: 'Recluta dei Guardiani della notte',
            en: 'Recruit of the Night’s Watch',
          },
        },
        {
          episode: 8,
          chapter: 49,
          value: {
            it: 'Confratello giurato dei Guardiani della notte, costruttore',
            en: 'Sworn brother of the Night’s Watch, builder',
          },
        },
      ],
      log: {
        it: 'Fa parte dello stesso gruppo di reclute di Jon Snow a Castello Nero.',
        en: 'He is in the same group of recruits as Jon Snow at Castle Black.',
      },
      status: [{ episode: 7, chapter: 20, value: 'alive' }],
      affiliation: [
        {
          episode: 7,
          chapter: 20,
          factions: ['nights-watch'],
          value: { it: 'Guardiani della notte', en: 'Night’s Watch' },
        },
      ],
    },
    'todder': {
      relationships: season1Relationships.todder,
      chronicle: season1Chronicles.todder,
      role: [
        {
          episode: 30,
          chapter: 20,
          value: {
            it: 'Membro dei Guardiani della notte',
            en: 'Member of the Night’s Watch',
          },
        },
        {
          episode: 31,
          chapter: 49,
          value: {
            it: 'Confratello giurato dei Guardiani della notte',
            en: 'Sworn brother of the Night’s Watch',
          },
        },
      ],
      log: {
        it: 'È a Castello Nero con Jon Snow.',
        en: 'He is at Castle Black with Jon Snow.',
      },
      status: [{ episode: 30, chapter: 20, value: 'alive' }],
      affiliation: [
        {
          episode: 30,
          chapter: 20,
          factions: ['nights-watch'],
          value: { it: 'Guardiani della notte', en: 'Night’s Watch' },
        },
      ],
    },
    'othell-yarwyck': {
      relationships: season1Relationships['othell-yarwyck'],
      chronicle: season1Chronicles['othell-yarwyck'],
      role: {
        it: 'Primo Costruttore dei Guardiani della notte',
        en: 'First Builder of the Night’s Watch',
      },
      log: {
        it: 'Comanda i costruttori, che tengono in piedi la Barriera e i suoi castelli.',
        en: 'He commands the builders, who maintain the Wall and its castles.',
      },
      status: [
        { episode: 37, chapter: 49, value: 'alive' },
        // #1984, the show's alone: held in the ice cells from "Home"
        // (episode 52) until the hanging, as Alliser Thorne is: captured,
        // held without a sentence, and ordered at 341 (#1973).
        { episode: 52, chapter: 341, source: 'episode', value: 'captured' },
        { episode: 53, chapter: 344, source: 'episode', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 37,
          chapter: 49,
          factions: ['nights-watch'],
          value: { it: 'Guardiani della notte', en: 'Night’s Watch' },
        },
      ],
    },
    'bowen-marsh': {
      relationships: season1Relationships['bowen-marsh'],
      chronicle: season1Chronicles['bowen-marsh'],
      // #2514: the gate's text holds what both media tell there. The books
      // give his office at once, at the Lord Commander's table in Tyrion III
      // (site chapter 22). The show's 41 has him silent in the background;
      // "Kill the Boy" (episode 45) seats him among the command officers,
      // with his first lines, as the ranks body does. Chapter 22 only orders
      // the show's step.
      role: [
        {
          episode: 41,
          chapter: 22,
          value: {
            it: 'Confratello dei Guardiani della notte',
            en: 'Brother of the Night’s Watch',
          },
        },
        {
          episode: 41,
          chapter: 22,
          source: 'chapter',
          value: {
            it: 'Capo degli attendenti dei Guardiani della notte',
            en: 'Head of the stewards of the Night’s Watch',
          },
        },
        {
          episode: 45,
          chapter: 22,
          source: 'episode',
          value: {
            it: 'Capo degli attendenti dei Guardiani della notte',
            en: 'Head of the stewards of the Night’s Watch',
          },
        },
        // #1984: he stabs Jon in the mutiny in "Mother's Mercy" (episode 50)
        // and in Jon XIII of A Dance with Dragons (site chapter 341), the
        // pair of his drawing stage. Who leads it differs (Alliser Thorne in
        // the show), so the shared text says only that he is among them.
        {
          episode: 50,
          chapter: 341,
          value: {
            it: 'Capo degli attendenti dei Guardiani della notte, tra gli ammutinati contro Jon Snow',
            en: 'Head of the stewards of the Night’s Watch, among the mutineers against Jon Snow',
          },
        },
      ],
      log: {
        it: 'Serve nei Guardiani della notte a Castello Nero.',
        en: 'He serves in the Night’s Watch at Castle Black.',
      },
      status: [
        { episode: 41, chapter: 22, value: 'alive' },
        // #1984, the show's alone: held in the ice cells from "Home"
        // (episode 52) until the hanging, as Alliser Thorne is: captured,
        // held without a sentence, and ordered at 341 (#1973).
        { episode: 52, chapter: 341, source: 'episode', value: 'captured' },
        { episode: 53, chapter: 344, source: 'episode', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 41,
          chapter: 22,
          factions: ['nights-watch'],
          value: { it: 'Guardiani della notte', en: 'Night’s Watch' },
        },
      ],
    },
    'jaremy-rykker': {
      relationships: season1Relationships['jaremy-rykker'],
      chronicle: season1Chronicles['jaremy-rykker'],
      role: {
        it: 'Ufficiale dei ranger dei Guardiani della notte',
        en: 'Officer of the rangers of the Night’s Watch',
      },
      log: {
        it: 'È un cavaliere e uno degli ufficiali dei ranger a Castello Nero.',
        en: 'He is a knight and one of the officers of the rangers at Castle Black.',
      },
      status: [
        { episode: 7, chapter: 22, value: 'alive' },
        { episode: 8, chapter: 61, source: 'chapter', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 7,
          chapter: 22,
          factions: ['nights-watch'],
          value: { it: 'Guardiani della notte', en: 'Night’s Watch' },
        },
      ],
    },
    'othor': {
      relationships: season1Relationships.othor,
      chronicle: season1Chronicles.othor,
      role: {
        it: 'Ranger dei Guardiani della notte',
        en: 'Ranger of the Night’s Watch',
      },
      log: {
        it: 'Il suo corpo viene trovato nella Foresta Stregata insieme a quello di Jafer Flowers.',
        en: 'His body is found in the Haunted Forest together with Jafer Flowers’.',
      },
      status: [{ episode: 8, chapter: 53, value: 'deceased' }],
      affiliation: [
        {
          episode: 8,
          chapter: 53,
          factions: ['nights-watch'],
          value: { it: 'Guardiani della notte', en: 'Night’s Watch' },
        },
      ],
    },
    'jafer-flowers': {
      relationships: season1Relationships['jafer-flowers'],
      chronicle: season1Chronicles['jafer-flowers'],
      role: {
        it: 'Ranger dei Guardiani della notte',
        en: 'Ranger of the Night’s Watch',
      },
      log: {
        it: 'Il suo corpo viene trovato nella Foresta Stregata insieme a quello di Othor.',
        en: 'His body is found in the Haunted Forest together with Othor’s.',
      },
      status: [{ episode: 8, chapter: 53, value: 'deceased' }],
      affiliation: [
        {
          episode: 8,
          chapter: 53,
          factions: ['nights-watch'],
          value: { it: 'Guardiani della notte', en: 'Night’s Watch' },
        },
      ],
    },
    'donal-noye': {
      relationships: season1Relationships['donal-noye'],
      chronicle: season1Chronicles['donal-noye'],
      role: { it: 'Armaiolo di Castello Nero', en: 'Armorer of Castle Black' },
      log: {
        it: 'Ferma le reclute che vogliono picchiare Jon Snow nell’armeria. Poi spiega a Jon che lui è stato addestrato e loro no.',
        en: 'He stops the recruits who mean to beat Jon Snow in the armory. Then he tells Jon that he has had training and they have not.',
      },
      // He dies holding the gate against Mag the Mighty in Jon VIII (site
      // chapter 208); episode 39, where the show gives the gate to Grenn,
      // orders it.
      status: [
        { episode: 3, chapter: 20, value: 'alive' },
        { episode: 39, chapter: 208, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 3,
          chapter: 20,
          factions: ['nights-watch'],
          value: { it: 'Guardiani della notte', en: 'Night’s Watch' },
        },
      ],
    },
    'chett': {
      relationships: season1Relationships.chett,
      chronicle: season1Chronicles.chett,
      role: [
        {
          episode: 5,
          chapter: 42,
          value: {
            it: 'Attendente di maestro Aemon',
            en: 'Steward to Maester Aemon',
          },
        },
        {
          episode: 7,
          chapter: 49,
          value: {
            it: 'Addetto ai canili di Castello Nero',
            en: 'Kennel hand at Castle Black',
          },
        },
        // The books' alone: on the ranging beyond the Wall he leads a plot
        // to kill the Lord Commander and desert, in the prologue of A Storm
        // of Swords (chapter 144). The show has no such plot; episode 21
        // only orders it (#1638).
        {
          episode: 21,
          chapter: 144,
          source: 'chapter',
          value: {
            it: 'Addetto ai canili nella spedizione oltre la Barriera, a capo di un complotto per disertare',
            en: 'Kennel hand on the ranging beyond the Wall, leading a plot to desert',
          },
        },
      ],
      log: {
        it: 'Si occupa di maestro Aemon e dei corvi a Castello Nero. Dice a Jon Snow che il lavoro degli attendenti non è adatto ai vigliacchi.',
        en: 'He looks after Maester Aemon and the ravens at Castle Black. He tells Jon Snow that a steward’s work is not fit for cowards.',
      },
      // He dies at the Fist of the First Men. Samwell III (site chapter 190)
      // tells it, when Sam meets him among the dead (A Wiki of Ice and Fire,
      // Chett, #1628). Episode 28, where the show reaches that scene, orders
      // it.
      status: [
        { episode: 5, chapter: 42, value: 'alive' },
        { episode: 28, chapter: 190, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 5,
          chapter: 42,
          factions: ['nights-watch'],
          value: { it: 'Guardiani della notte', en: 'Night’s Watch' },
        },
      ],
    },
    'qotho': {
      relationships: season1Relationships.qotho,
      chronicle: season1Chronicles.qotho,
      role: { it: 'Cavaliere di sangue di Drogo', en: 'Drogo’s bloodrider' },
      log: {
        it: 'È uno dei cavalieri di sangue di khal Drogo, i guerrieri che cavalcano al suo fianco.',
        en: 'He is one of Khal Drogo’s bloodriders, the warriors who ride at his side.',
      },
      status: [
        { episode: 6, chapter: 12, value: 'alive' },
        { episode: 9, chapter: 65, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 6,
          chapter: 12,
          value: { it: 'Khalasar di Drogo', en: 'Drogo’s khalasar' },
        },
      ],
    },
    'cohollo': {
      relationships: season1Relationships.cohollo,
      chronicle: season1Chronicles.cohollo,
      role: { it: 'Cavaliere di sangue di Drogo', en: 'Drogo’s bloodrider' },
      log: {
        it: 'È uno dei cavalieri di sangue di khal Drogo, i guerrieri che cavalcano al suo fianco.',
        en: 'He is one of Khal Drogo’s bloodriders, the warriors who ride at his side.',
      },
      status: [
        { episode: 4, chapter: 37, value: 'alive' },
        { episode: 9, chapter: 65, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 4,
          chapter: 37,
          value: { it: 'Khalasar di Drogo', en: 'Drogo’s khalasar' },
        },
      ],
    },
    'haggo': {
      relationships: season1Relationships.haggo,
      chronicle: season1Chronicles.haggo,
      role: { it: 'Cavaliere di sangue di Drogo', en: 'Drogo’s bloodrider' },
      log: {
        it: 'È uno dei cavalieri di sangue di khal Drogo, i guerrieri che cavalcano al suo fianco. Mago va a lamentarsi da lui quando la khaleesi gli toglie una prigioniera.',
        en: 'He is one of Khal Drogo’s bloodriders, the warriors who ride at his side. Mago comes to him to complain when the khaleesi takes a captive from Mago.',
      },
      status: [
        { episode: 8, chapter: 62, value: 'alive' },
        { episode: 9, chapter: 65, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 8,
          chapter: 62,
          value: { it: 'Khalasar di Drogo', en: 'Drogo’s khalasar' },
        },
      ],
    },
    'jhiqui': {
      relationships: season1Relationships.jhiqui,
      chronicle: season1Chronicles.jhiqui,
      role: { it: 'Ancella di Daenerys', en: 'Handmaiden to Daenerys' },
      log: {
        it: 'È una delle ancelle che servono Daenerys dopo le nozze con Drogo. È dothraki, come il popolo tra cui ora vive la sua khaleesi.',
        en: 'She is one of the handmaidens who serve Daenerys after her marriage to Drogo. She is Dothraki, like the people her khaleesi now lives among.',
      },
      status: [{ episode: 2, chapter: 12, value: 'alive' }],
      affiliation: [
        {
          episode: 2,
          chapter: 12,
          value: { it: 'Khalasar di Drogo', en: 'Drogo’s khalasar' },
        },
      ],
    },
    // His opening step and the show’s gate share episode 11, so the bloodrider step takes the next one, as Dareon’s does. The show makes him a bloodrider at episode 11 (#1468), so the step is both media’s: one episode late in the show, never early.
    'aggo': {
      relationships: season1Relationships.aggo,
      chronicle: season1Chronicles.aggo,
      role: [
        {
          episode: 11,
          chapter: 62,
          value: { it: 'Guardia di Daenerys', en: 'Daenerys’s guard' },
        },
        {
          episode: 12,
          chapter: 73,
          value: {
            it: 'Cavaliere di sangue di Daenerys',
            en: 'Daenerys’s bloodrider',
          },
        },
      ],
      log: {
        it: 'È uno dei guerrieri dothraki incaricati di proteggere Daenerys.',
        en: 'He is one of the Dothraki warriors charged with protecting Daenerys.',
      },
      status: [{ episode: 11, chapter: 62, value: 'alive' }],
      affiliation: [
        {
          episode: 11,
          chapter: 62,
          source: 'chapter',
          value: { it: 'Khalasar di Drogo', en: 'Drogo’s khalasar' },
        },
        {
          episode: 11,
          chapter: 73,
          value: { it: 'Khalasar di Daenerys', en: 'Daenerys’s khalasar' },
        },
      ],
    },
    'jhogo': {
      relationships: season1Relationships.jhogo,
      chronicle: season1Chronicles.jhogo,
      role: [
        {
          episode: 3,
          chapter: 24,
          value: { it: 'Guardia di Daenerys', en: 'Daenerys’s guard' },
        },
        {
          episode: 10,
          chapter: 73,
          value: {
            it: 'Cavaliere di sangue di Daenerys',
            en: 'Daenerys’s bloodrider',
          },
        },
        // #1955: the books alone. In Daenerys VIII (Chapter 50, site 322) he
        // is one of the seven hostages she gives the Yunkai'i for the peace;
        // The Queensguard (327) calls them prisoners, and he is still held
        // in The Kingbreaker (339) (A Wiki of Ice and Fire, Chapters 50, 55
        // and 67). "Book of the Stranger" (54), which lists Chapter 50,
        // only orders it and his status.
        {
          episode: 54,
          chapter: 322,
          source: 'chapter',
          value: {
            it: 'Cavaliere di sangue di Daenerys, ostaggio degli Yunkai’i',
            en: 'Daenerys’s bloodrider, a hostage of the Yunkai’i',
          },
        },
      ],
      log: {
        it: 'È uno dei guerrieri dothraki incaricati di proteggere Daenerys. Quando Viserys la minaccia, gli getta la frusta al collo e lo trascina a terra.',
        en: 'He is one of the Dothraki warriors charged with protecting Daenerys. When Viserys threatens her, his whip catches Viserys around the neck and pulls him to the ground.',
      },
      status: [
        { episode: 3, chapter: 24, value: 'alive' },
        // #1955: the books alone, as his role step.
        { episode: 54, chapter: 322, source: 'chapter', value: 'captured' },
      ],
      affiliation: [
        {
          episode: 3,
          chapter: 24,
          value: { it: 'Khalasar di Drogo', en: 'Drogo’s khalasar' },
        },
        {
          episode: 10,
          chapter: 73,
          value: { it: 'Khalasar di Daenerys', en: 'Daenerys’s khalasar' },
        },
      ],
    },
    'quaro': {
      relationships: season1Relationships.quaro,
      chronicle: season1Chronicles.quaro,
      role: { it: 'Guardia di Daenerys', en: 'Daenerys’s guard' },
      log: {
        it: 'È uno dei guerrieri dothraki incaricati di proteggere Daenerys. La accompagna nella città lhazareen messa a sacco dal khalasar.',
        en: 'He is one of the Dothraki warriors charged with protecting Daenerys. He rides with her through the Lhazareen town the khalasar has sacked.',
      },
      status: [
        { episode: 8, chapter: 62, value: 'alive' },
        { episode: 9, chapter: 65, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 8,
          chapter: 62,
          value: { it: 'Khalasar di Drogo', en: 'Drogo’s khalasar' },
        },
      ],
    },
    // The show kills him at his gate and the book keeps him alive, the reverse of Gared. Chapter 63 only orders the death.
    'mago': {
      relationships: season1Relationships.mago,
      chronicle: season1Chronicles.mago,
      role: [
        {
          episode: 8,
          chapter: 62,
          value: {
            it: 'Guerriero del khalasar di Drogo',
            en: 'Rider of Drogo’s khalasar',
          },
        },
        {
          episode: 10,
          chapter: 69,
          source: 'chapter',
          value: {
            it: 'Cavaliere di sangue di Jhaqo',
            en: 'Jhaqo’s bloodrider',
          },
        },
      ],
      log: {
        it: 'Cavalca nel khalasar di Drogo. Protesta quando Daenerys gli toglie una prigioniera lhazareen.',
        en: 'He rides in Drogo’s khalasar. He objects when Daenerys takes a Lhazareen captive away from him.',
      },
      status: [
        { episode: 8, chapter: 62, source: 'chapter', value: 'alive' },
        { episode: 8, chapter: 63, source: 'episode', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 8,
          chapter: 62,
          value: { it: 'Khalasar di Drogo', en: 'Drogo’s khalasar' },
        },
        {
          episode: 10,
          chapter: 69,
          source: 'chapter',
          value: { it: 'Khalasar di Jhaqo', en: 'Jhaqo’s khalasar' },
        },
      ],
    },
    'eroeh': {
      relationships: season1Relationships.eroeh,
      chronicle: season1Chronicles.eroeh,
      role: { it: 'Ragazza lhazareen', en: 'Lhazareen girl' },
      log: {
        it: 'Daenerys la sottrae a Mago durante l’attacco alla sua città. Quando il khalasar si divide, Mago se la riprende, la violenta e la consegna al suo nuovo khal, i cui cavalieri di sangue la uccidono.',
        en: 'Daenerys takes her from Mago during the attack on her town. When the khalasar breaks apart, Mago seizes her again, rapes her and gives her to his new khal, whose bloodriders kill her.',
      },
      status: [{ episode: 10, chapter: 69, value: 'deceased' }],
      affiliation: [
        {
          episode: 10,
          chapter: 69,
          value: { it: 'Lhazareen', en: 'Lhazareen' },
        },
      ],
    },
  },
}

/**
 * The log entry of every season-1 place, by the place's id, in its own words
 * (`../placeWords`). `filedHere` names the characters first met there; one
 * the two media meet at different places is filed only where no reader who
 * can open the place is told wrong (#2082, #2391). Yoren has none: the books
 * meet him on the road north of Winterfell, and roads are not filed; the show
 * first lists him at Castle Black.
 */
export const SEASON_1_PLACES: Record<
  string,
  PlaceDossier<ThronesVocabulary>
> = {
  'haunted-forest': {
    form: 'forest',
    region: 'beyond-the-wall',
    landmark: {
      it: 'Alti alberi sentinella sulla neve fresca',
      en: 'Tall sentinel trees over fresh snow',
    },
    log: {
      it: 'Tre ranger dei Guardiani della Notte seguono le tracce di un gruppo di bruti tra gli alberi. I bruti che trovano giacciono morti nella neve, e quando i ranger tornano a guardare i corpi sono spariti.',
      en: 'Three rangers of the Night’s Watch track a band of wildlings through the trees. The wildlings they find lie dead in the snow, and when the rangers come back to look, the bodies are gone.',
    },
    filedHere: [
      'wun-weg-wun-dar-wun',
      'leathers',
      'will',
      'gared',
      'waymar-royce',
      'jafer-flowers',
    ],
  },
  'winterfell': {
    form: 'castle',
    region: 'the-north',
    landmark: {
      it: 'Il mastio grigio con lo stendardo del meta-lupo di Casa Stark',
      en: 'The grey keep hung with the direwolf banner of House Stark',
    },
    log: {
      it: 'Grande Inverno è il castello di Casa Stark, che ha per simbolo il meta-lupo. Da qui lord Eddard Stark governa il Nord, e qui cresce i figli legittimi insieme al figlio bastardo, Jon Snow, e al pupillo, Theon Greyjoy. Quando viene catturato un disertore dei Guardiani della notte, Eddard parte da Grande Inverno con i figli per decapitarlo di persona, perché chi pronuncia la sentenza deve anche brandire la spada. Sulla via del ritorno al castello il gruppo trova una meta-lupa morta con i suoi cuccioli, ed Eddard permette ai figli di portarli a casa, a patto che li allevino da sé. Jon trova un sesto cucciolo, bianco, e lo tiene per sé.',
      en: 'Winterfell is the castle of House Stark, whose sigil is the direwolf. Lord Eddard Stark rules the North from here, and here he raises his trueborn children together with his bastard son, Jon Snow, and his ward, Theon Greyjoy. When a deserter from the Night’s Watch is caught, Eddard rides out from Winterfell with his sons to behead the man himself, because the man who passes the sentence should swing the sword. On the way back to the castle the party finds a dead direwolf and her pups, and Eddard lets his children take the pups home, as long as they raise them themselves. Jon finds a sixth pup, a white one, and keeps it.',
    },
    filedHere: [
      'eddard-stark',
      'catelyn-stark',
      'robb-stark',
      'sansa-stark',
      'arya-stark',
      'bran-stark',
      'rickon-stark',
      'jon-snow',
      'benjen-stark',
      'grey-wind',
      'lady-direwolf',
      'nymeria',
      'summer-direwolf',
      'shaggydog',
      'ghost-direwolf',
      'theon-greyjoy',
      'luwin',
      'rodrik-cassel',
      'old-nan',
      'hodor',
      'mordane',
      'jory-cassel',
      'cersei-lannister',
      'jaime-lannister',
      'tyrion-lannister',
      'joffrey-baratheon',
      'myrcella-baratheon',
      'tommen-baratheon',
      'robert-baratheon',
      'sandor-clegane',
      'wolkan',
      'harald-karstark',
      'hullen',
      'harwin',
      'jeyne-poole',
      'hallis-mollen',
      'mikken',
      'greatjon-umber',
      'maege-mormont',
      'donella-hornwood',
      'big-walder-frey',
      'little-walder-frey',
      'wyman-manderly',
      'farlen',
      'black-lorren',
    ],
    // Stage 6 (#1985), the show's alone: taken back from the Boltons in
    // "Battle of the Bastards" (episode 59; Game of Thrones Wiki). No chapter
    // tells it, so chapter 344 orders it.
    visits: [
      {
        episode: 59,
        chapter: 344,
        source: 'episode',
        value: {
          it: 'L’esercito di Jon Snow e i cavalieri della Valle sconfiggono Ramsay Bolton davanti alle mura e gli tolgono il castello. Gli stendardi degli Stark tornano a Grande Inverno.',
          en: 'Jon Snow’s host and the knights of the Vale defeat Ramsay Bolton outside the walls and take the castle from him. The Stark banners return to Winterfell.',
        },
      },
    ],
  },
  'pentos': {
    form: 'city',
    region: 'essos',
    landmark: {
      it: 'La villa del magistro sopra il mare',
      en: 'The magister’s manse above the sea',
    },
    log: {
      it: 'Due esuli di Westeros vivono qui, ospiti di un ricco magistro. Il magistro ha combinato le nozze della sorella con un signore della guerra dothraki, che in cambio darà un esercito al fratello.',
      en: 'Two exiles from Westeros live here as guests of a rich magister. He has arranged for the sister to marry a Dothraki warlord, whose horde is to win the brother an army.',
    },
    filedHere: [
      'daenerys-targaryen',
      'viserys-targaryen',
      'drogo',
      'jorah-mormont',
      'illyrio-mopatis',
      'cohollo',
      'haggo',
      'qotho',
    ],
  },
  'kings-landing': {
    form: 'city',
    region: 'the-crownlands',
    landmark: {
      it: 'La città sulle sue colline sopra la baia',
      en: 'The city on its hills above the bay',
    },
    log: {
      it: 'Le campane della città suonano per la morte del Primo Cavaliere del Re. Qui risiede la corte, e da qui si governa il regno.',
      en: 'The bells of the city ring for the death of the Hand of the King. The king’s court sits here, and the realm is governed from here.',
    },
    filedHere: [
      'gregor-clegane',
      'loras-tyrell',
      'oberyn-martell',
      'ellaria-sand',
      'oswell-kettleblack',
      'lothor-brune',
      'high-sparrow',
      'lancel-lannister',
      'hugh-of-the-vale',
      'balon-swann',
      'robar-royce',
      'beric-dondarrion',
      'mhaegen',
      'arys-oakheart',
      'hot-pie',
      'lommy',
      'jaqen-hghar',
      'rorge',
      'biter',
      'daisy',
      'alayaya',
      'anguy',
    ],
  },
  'the-wall': {
    form: 'fortress',
    region: 'the-north',
    landmark: {
      it: 'Una parete di ghiaccio bianco e azzurro che riempie metà del cielo',
      en: 'A cliff of blue-white ice filling half the sky',
    },
    log: {
      it: 'I Guardiani della Notte sorvegliano questo muro di ghiaccio contro ciò che sta a nord, e i loro ranger escono a cavallo oltre la Barriera. Chi prende il nero giura di servire sulla Barriera per il resto della vita.',
      en: 'The Night’s Watch guards this wall of ice against what lies to the north, and its rangers ride out beyond it. A man who takes the black swears to serve on the Wall for the rest of his life.',
    },
    filedHere: [],
    // The stage's attack (#1743): "The Watchers on the Wall" (episode 39)
    // and Jon VIII (site chapter 208), Mance's host at the gate; the giant
    // in the tunnel is Mag the Mighty in both, killed with the brothers
    // holding it (Grenn's six in the show, Donal Noye in the books). The
    // books' sealed tunnel is the drawing stage at 217.
    visits: [
      {
        episode: 39,
        chapter: 208,
        value: {
          it: 'L’esercito di Mance Rayder, con dei giganti, attacca la Barriera da nord. Un gigante si apre la strada nel tunnel sotto il ghiaccio e muore lì, combattendo contro i confratelli che lo tengono.',
          en: 'Mance Rayder’s host, giants among it, attacks the Wall from the north. A giant forces his way into the tunnel under the ice and dies there, fighting the brothers who hold it.',
        },
      },
    ],
  },
  'winter-town': {
    form: 'town',
    region: 'the-north',
    landmark: {
      it: 'Case di legno lungo la strada sotto il castello',
      en: 'Timber houses along the road below the castle',
    },
    log: {
      it: 'Gran parte delle sue case resta vuota d’estate e si riempie quando la gente delle campagne arriva per l’inverno. Chi preferisce non dormire al castello trova qui un letto.',
      en: 'Most of its houses stand empty in summer and fill when the smallfolk come in from the countryside for the winter. Visitors who would rather not sleep in the castle find a bed here.',
    },
    filedHere: ['ros'],
  },
  'inn-at-the-crossroads': {
    form: 'inn',
    region: 'the-riverlands',
    landmark: {
      it: 'Una grande locanda di pietra a lato della strada',
      en: 'A large stone inn beside the road',
    },
    log: {
      it: 'Il corteo del re si ferma qui nel viaggio verso sud. Sulla riva del fiume, una lite tra il principe Joffrey e Arya Stark finisce con il metalupo di lei che gli morde il braccio.',
      en: 'The king’s party stops here on its way south. On the riverbank nearby, a quarrel between Prince Joffrey and Arya Stark ends with her direwolf biting his arm.',
    },
    filedHere: [
      'ilyn-payne',
      'bronn',
      'mycah',
      'marillion',
      'willis-wode',
      'masha-heddle',
    ],
  },
  'darry': {
    form: 'castle',
    region: 'the-riverlands',
    landmark: {
      it: 'Un piccolo mastio sopra i campi lungo il fiume',
      en: 'A modest keep above the river fields',
    },
    log: {
      it: 'Il corteo del re si ferma qui mentre si cerca Arya Stark. Nella sala delle udienze il re ascolta la lite tra suo figlio e la ragazza, e pronuncia il suo giudizio.',
      en: 'The king’s party stays here while the search for Arya Stark goes on. In the audience chamber the king hears the quarrel between his son and her, and gives his judgment.',
    },
    filedHere: ['vayon-poole'],
  },
  'castle-black': {
    form: 'castle',
    region: 'the-north',
    landmark: {
      it: 'Edifici di legno e pietra raccolti sotto il ghiaccio',
      en: 'Timber and stone buildings huddled under the ice',
    },
    log: {
      it: 'Da qui si comandano i Guardiani della Notte, e qui arrivano da tutto il regno le reclute da addestrare. Molti sono ladri e condannati che hanno scelto il nero invece della pena.',
      en: 'The Night’s Watch is commanded from here, and recruits from all over the realm are brought here to be trained. Many of them are thieves and convicts who chose the black over their punishment.',
    },
    filedHere: [
      'jeor-mormont',
      'aemon',
      'samwell-tarly',
      'alliser-thorne',
      'cotter-pyke',
      'denys-mallister',
      'olly',
      'alys-karstark',
      'sigorn',
      'patrek-of-kings-mountain',
      'gerrick-kingsblood',
      'grenn',
      'pypar',
      'donal-noye',
      'rast',
      'jaremy-rykker',
      'bowen-marsh',
      'dareon',
      'halder',
      'todder',
      'chett',
      'othell-yarwyck',
      'othor',
      'thoren-smallwood',
    ],
    // The stage's attack (#1743): "The Watchers on the Wall" (episode 39)
    // and Jon VII (site chapter 199), the raiders who climbed the Wall
    // attack from the south. The books' burned stair is the drawing stage.
    visits: [
      {
        episode: 39,
        chapter: 199,
        value: {
          it: 'I predoni bruti che hanno scalato la Barriera attaccano il castello da sud. I confratelli rimasti a difenderlo li respingono, e molti muoiono da entrambe le parti.',
          en: 'The wildling raiders who climbed the Wall attack the castle from the south. The brothers left to hold it beat them back, and many die on both sides.',
        },
      },
    ],
  },
  'dothraki-sea': {
    form: 'plain',
    region: 'essos',
    landmark: {
      it: 'Erba alta fino all’orizzonte sotto un cielo aperto',
      en: 'Tall grass to the horizon under a wide sky',
    },
    log: {
      it: 'Il khalasar attraversa queste pianure diretto a est e la notte si accampa nelle tende. L’erba cresce tanto alta da nascondere un uomo a cavallo.',
      en: 'The khalasar crosses these plains on its way east and camps in tents at night. The grass grows tall enough to hide a rider.',
    },
    filedHere: [
      'rakharo',
      'moro',
      'jhogo',
      'quaro',
      'drogon',
      'rhaegal',
      'viserion',
    ],
  },
  'red-keep': {
    form: 'castle',
    region: 'the-crownlands',
    landmark: {
      it: 'Il Trono di Spade in fondo alla sala del trono',
      en: 'The Iron Throne at the end of the throne room',
    },
    log: {
      it: 'Il nuovo Primo Cavaliere del Re viene convocato al concilio ristretto appena arrivato. Lì scopre quanto la Corona sia indebitata.',
      en: 'The new Hand of the King is called to the small council as soon as he arrives. There he learns how deep in debt the crown is.',
    },
    filedHere: [
      'syrio-forel',
      'petyr-baelish',
      'varys',
      'pycelle',
      'janos-slynt',
      'olenna-tyrell',
      'megga-tyrell',
      'alla-tyrell',
      'elinor-tyrell',
      'taena-merryweather',
      'gyles-rosby',
      'aurane-waters',
      'osney-kettleblack',
      'orton-merryweather',
      'falyse-stokeworth',
      'blue-bard',
      'robert-strong',
      'dontos-hollard',
      'jacelyn-bywater',
      'lollys-stokeworth',
      'osmund-kettleblack',
      'garlan-tyrell',
      'mace-tyrell',
      'mandon-moore',
    ],
  },
  'vaes-dothrak': {
    form: 'city',
    region: 'essos',
    landmark: {
      it: 'La porta formata da due enormi cavalli impennati',
      en: 'The gate of two giant rearing horses',
    },
    log: {
      it: 'La città non ha mura. Il khalasar entra da una porta formata da due enormi cavalli impennati e si accampa tra i suoi palazzi.',
      en: 'The city has no walls. The khalasar rides in under a gate made of two giant rearing horses and camps among its halls.',
    },
    filedHere: [],
  },
  'the-eyrie': {
    form: 'castle',
    region: 'the-vale',
    landmark: {
      it: 'Torri bianche su una vetta sopra le nuvole',
      en: 'White towers on a mountain peak above the clouds',
    },
    log: {
      it: 'Nessun esercito l’ha mai presa. Da qui la signora del castello governa la Valle in nome del figlio ancora bambino.',
      en: 'No army has ever taken it. The lady of the castle rules the Vale from here in the name of her young son.',
    },
    filedHere: [
      'lysa-arryn',
      'robin-arryn',
      'vardis-egen',
      'mord',
      'lyn-corbray',
      'anya-waynwood',
    ],
  },
  'wolfswood': {
    form: 'forest',
    region: 'the-north',
    landmark: {
      it: 'Pini scuri al margine della foresta',
      en: 'Dark pines at the edge of the forest',
    },
    log: {
      it: 'Bran Stark viene a cavalcare qui per la prima volta dopo la caduta, su una sella fatta apposta per lui. Tra gli alberi lo fermano dei fuorilegge che cercano di prendergli il cavallo.',
      en: 'Bran Stark rides out here for the first time since his fall, in a saddle made for him. Outlaws hiding among the trees stop him and try to take his horse.',
    },
    filedHere: ['osha', 'stiv', 'wallen'],
  },
  'kingswood': {
    form: 'forest',
    region: 'the-crownlands',
    landmark: {
      it: 'Un fitto bosco reale al di là del fiume rispetto alla città',
      en: 'Dense royal woods across the river from the city',
    },
    log: {
      it: 'Il re viene qui a caccia con il fratello e il Lord Comandante della Guardia Reale, e continua a bere mentre cavalcano.',
      en: 'The king rides here to hunt with his brother and the Lord Commander of the Kingsguard, and keeps drinking as they ride.',
    },
    filedHere: [],
  },
  'lannister-camp': {
    form: 'camp',
    region: 'the-riverlands',
    landmark: {
      it: 'Una grande tenda con il leone dei Lannister al centro dell’accampamento',
      en: 'A great tent with the Lannister lion at the heart of the camp',
    },
    log: {
      it: 'L’esercito di lord Tywin pianta le tende nelle terre dei fiumi, con la sua al centro dell’accampamento. Mercenari e gente al seguito dell’esercito vanno dietro alle truppe.',
      en: 'Lord Tywin’s army pitches its tents in the riverlands, with his own at the heart of the camp. Sellswords and camp followers trail behind the host.',
    },
    filedHere: [
      'tywin-lannister',
      'shae',
      'harys-swyft',
      'kevan-lannister',
      'timett',
      'chella',
      'addam-marbrand',
    ],
  },
  'lhazar': {
    form: 'town',
    region: 'essos',
    landmark: {
      it: 'Basse case di fango attorno al tempio del villaggio',
      en: 'Low mud houses around a village temple',
    },
    log: {
      it: 'Il khalasar saccheggia un villaggio della zona per prendere schiavi da vendere. Daenerys ordina ai guerrieri di smettere di violentare le prigioniere e le prende sotto la sua protezione.',
      en: 'The khalasar raids a village here for slaves to sell. Daenerys orders the warriors to stop raping the captive women and claims the women as her own.',
    },
    filedHere: ['mirri-maz-duur', 'eroeh'],
  },
  'the-twins': {
    form: 'castle',
    region: 'the-riverlands',
    landmark: {
      it: 'Due torri identiche unite da un ponte sul fiume',
      en: 'Two identical towers joined by a bridge over the river',
    },
    log: {
      it: 'Il ponte è l’unico passaggio sul fiume per molte leghe, e il suo signore fa pagare chiunque lo voglia usare. Un esercito diretto a sud deve trattare con lui per passare.',
      en: 'The bridge is the only crossing of the river for many leagues, and its lord makes everyone pay to use it. An army marching south must bargain with him to get across.',
    },
    filedHere: ['walder-frey', 'ryman-frey', 'aegon-frey', 'stevron-frey'],
  },
  'great-sept-of-baelor': {
    form: 'sept',
    region: 'the-crownlands',
    landmark: {
      it: 'La scalinata di marmo e la statua di Baelor davanti al tempio',
      en: 'The marble steps and the statue of Baelor before the sept',
    },
    log: {
      it: 'La folla riempie la piazza davanti al tempio quando un prigioniero viene portato a confessare sulla scalinata. Nella piazza si trova la statua di re Baelor.',
      en: 'A crowd fills the plaza before the sept when a prisoner is brought out to confess on its steps. A statue of King Baelor stands in the plaza.',
    },
    filedHere: ['balman-byrch', 'unella'],
    // Stage 6 (#1983). Cersei's walk of atonement starts here: "Mother's
    // Mercy" (episode 50) and Cersei II of A Dance with Dragons (site
    // chapter 337, Chapter 65), the pair of her release step. The sept
    // burns in "The Winds of Winter" (episode 60; Game of Thrones Wiki,
    // the episode and Great Sept of Baelor), the show's alone: the books
    // leave it standing, so chapter 344 orders it, as its drawing stage.
    visits: [
      {
        episode: 50,
        chapter: 337,
        value: {
          it: 'Cersei parte dal tempio per la camminata dell’espiazione verso la Fortezza Rossa, nuda davanti alla folla.',
          en: 'Cersei sets out from the sept on her walk of atonement to the Red Keep, naked before the crowd.',
        },
      },
      {
        episode: 60,
        chapter: 344,
        source: 'episode',
        value: {
          it: 'Durante un processo, l’altofuoco nascosto sotto il tempio esplode e lo distrugge con tutti quelli che sono dentro.',
          en: 'During a trial, wildfire hidden beneath the sept explodes and destroys it with everyone inside.',
        },
      },
    ],
  },
  'riverrun': {
    form: 'castle',
    region: 'the-riverlands',
    landmark: {
      it: 'Un castello che sorge dall’acqua alla confluenza di due fiumi',
      en: 'A castle rising from the water where two rivers meet',
    },
    log: {
      it: 'Quando i fiumi sono in piena, il castello si trova su un’isola. Le barche entrano da una porta d’acqua sotto le mura.',
      en: 'When the rivers run high, the castle stands on an island. Boats come in through a water gate under the walls.',
    },
    filedHere: [
      'jeyne-westerling',
      'rolph-spicer',
      'raynald-westerling',
      'willem-lannister',
      'martyn-lannister',
      'genna-lannister',
      'emmon-frey',
      'daven-lannister',
      'lothar-frey',
      'walder-rivers',
      'edmure-tully',
      'hoster-tully',
      'cleos-frey',
    ],
    // Stage 6's check (#1990), each told by both media. The siege: "The
    // Broken Man" (57) and Jaime V of A Feast for Crows (site chapter 259; A
    // Wiki of Ice and Fire, Chapter 33). The surrender: "No One" (58) and
    // Jaime VII (270; Chapter 44), the pins of the place's drawing stage.
    visits: [
      {
        episode: 57,
        chapter: 259,
        value: {
          it: 'I Frey assediano il castello, che Brynden Tully tiene contro di loro. Jaime Lannister arriva per mettere fine all’assedio.',
          en: 'The Freys besiege the castle, which Brynden Tully holds against them. Jaime Lannister arrives to bring the siege to an end.',
        },
      },
      {
        episode: 58,
        chapter: 270,
        value: {
          it: 'Edmure Tully viene rimandato nel castello e lo cede. Delta delle Acque passa ai Lannister e ai Frey senza una battaglia.',
          en: 'Edmure Tully is sent back into the castle and yields it. Riverrun passes to the Lannisters and the Freys without a battle.',
        },
      },
    ],
  },
  'moles-town': {
    form: 'town',
    region: 'the-north',
    landmark: {
      it: 'Un gruppo di capanne lungo la strada, nella neve',
      en: 'A cluster of huts by the road in the snow',
    },
    log: {
      it: 'Il villaggio ha un bordello che gli uomini dei Guardiani della Notte frequentano nonostante i voti. La strada che scende a sud dal Castello Nero lo attraversa.',
      en: 'The village keeps a brothel that men of the Night’s Watch visit despite their vows. The road south from Castle Black runs through it.',
    },
    filedHere: [],
    // The stage's raid (#1743): "The Mountain and the Viper" (episode 38)
    // and Jon VII (site chapter 199), as the drawing stage. The show's
    // raiders kill everyone they find; the books' set the emptied village
    // alight.
    visits: [
      {
        episode: 38,
        chapter: 199,
        value: {
          it: 'I predoni bruti che hanno scalato la Barriera piombano sul villaggio mentre marciano sul Castello Nero, e lo lasciano in rovina.',
          en: 'The wildling raiders who climbed the Wall fall on the village on their way to Castle Black and leave it in ruins.',
        },
      },
    ],
  },
  'bloody-gate': {
    form: 'fortress',
    region: 'the-vale',
    landmark: {
      it: 'Due torri unite da un ponte sopra uno stretto passo',
      en: 'Two towers bridged across a narrow pass',
    },
    log: {
      it: 'La strada per la Valle ci passa sotto, in una gola così stretta che pochi uomini bastano a difenderla.',
      en: 'The road into the Vale passes beneath it, through a pass so narrow that a few men can hold it.',
    },
    filedHere: ['donnel-waynwood'],
  },
  'moat-cailin': {
    form: 'fortress',
    region: 'the-north',
    landmark: {
      it: 'Tre torri storte che emergono dalla palude',
      en: 'Three crooked towers rising from the swamp',
    },
    log: {
      it: 'Delle antiche fortificazioni restano in piedi solo poche torri, ma chi le tiene controlla la strada rialzata attraverso le paludi. Un esercito che sale da sud non può passare finché sono tenute contro di lui.',
      en: 'Only a few towers of the old fortress still stand, but whoever holds them commands the causeway through the swamps. An army coming up from the south cannot pass while they are held against it.',
    },
    filedHere: ['wendel-manderly'],
    // Stage 6 (#1985), the books' first sight of it taken: Reek II of A Dance
    // with Dragons (site chapter 292; A Wiki of Ice and Fire, Chapter 20).
    // The show tells the same surrender in "The Mountain and the Viper"
    // (episode 38), the place's own show gate, where no later visit can sit;
    // episode 53, at the same point of the stage, only orders this one.
    visits: [
      {
        episode: 53,
        chapter: 292,
        source: 'chapter',
        value: {
          it: 'Ramsay Bolton manda Theon Greyjoy a promettere agli uomini di ferro della guarnigione che avranno salva la vita. Gli uomini di ferro si arrendono, e Ramsay li fa uccidere lo stesso.',
          en: 'Ramsay Bolton sends Theon Greyjoy in to promise the ironborn garrison their lives. The ironborn surrender, and Ramsay has them killed all the same.',
        },
      },
    ],
  },
  'bear-island': {
    form: 'island',
    region: 'the-north',
    landmark: {
      it: 'Un’isola boscosa nel mare freddo',
      en: 'A wooded island in the cold sea',
    },
    log: {
      it: 'È la terra della Casa Mormont, nel mare a ovest del Nord. Il suo lord risponde agli Stark di Grande Inverno.',
      en: 'It is the land of House Mormont, in the sea west of the North. Its lord answers to the Starks of Winterfell.',
    },
    filedHere: ['lyanna-mormont'],
    // Stage 6 (#1985), the show's alone: "The Broken Man" (episode 57; Game of
    // Thrones Wiki). No chapter goes there, so chapter 344 orders it.
    visits: [
      {
        episode: 57,
        chapter: 344,
        source: 'episode',
        value: {
          it: 'Jon Snow, Sansa Stark e Davos Seaworth chiedono alla giovane lady Lyanna Mormont di combattere con loro contro i Bolton. Lei promette sessantadue uomini.',
          en: 'Jon Snow, Sansa Stark and Davos Seaworth ask young Lady Lyanna Mormont to fight with them against the Boltons. She promises sixty-two men.',
        },
      },
    ],
  },
  'eastwatch': {
    form: 'castle',
    region: 'the-north',
    landmark: {
      it: 'Un castello sulla costa grigia e battuta dal vento',
      en: 'A castle on a grey, windswept shore',
    },
    log: {
      it: 'È uno dei pochi castelli che i Guardiani della notte tengono ancora. Sta all’estremità orientale della loro linea, dove la terra incontra il mare.',
      en: 'It is one of the few castles the Night’s Watch still holds. It stands at the eastern end of their line, where the land meets the sea.',
    },
    filedHere: [],
    // #2551: the first visit, the show's alone, "Eastwatch" (episode 65;
    // Game of Thrones Wiki, the episode's "At Eastwatch-by-the-Sea"). No
    // chapter goes there, so 344 orders it. Its fall in episode 67 is a
    // drawing stage in `../art/places.ts`; two visits cannot share chapter
    // 344, so the first visit is the one told.
    visits: [
      {
        episode: 65,
        chapter: 344,
        source: 'episode',
        value: {
          it: 'Jon Snow sbarca qui con un piccolo gruppo e trova Tormund e il popolo libero a presidiare il castello. Con tre prigionieri liberati dalle sue celle, partono oltre la Barriera per catturare uno dei morti.',
          en: 'Jon Snow lands here with a small party and finds Tormund and the free folk manning the castle. With three prisoners freed from its cells, they set out beyond the Wall to capture one of the dead.',
        },
      },
    ],
  },
  'pyke': {
    form: 'castle',
    region: 'the-iron-islands',
    landmark: {
      it: 'Torri su scogli in mezzo al mare',
      en: 'Towers on rocks in the open sea',
    },
    log: {
      it: 'È la sede della Casa Greyjoy. Quando i Greyjoy si ribellarono, l’esercito del re lo assediò e ne prese le mura.',
      en: 'It is the seat of House Greyjoy. When the Greyjoys rebelled, the king’s army besieged it and took its walls.',
    },
    // Season 2 visits it (#1469): "The Night Lands" and Theon I (site
    // chapter 85), Theon comes home.
    filedHere: ['balon-greyjoy', 'victarion-greyjoy'],
    visits: [
      {
        episode: 12,
        chapter: 85,
        value: {
          it: 'Theon Greyjoy torna a casa dopo anni di lontananza, e suo padre lo accoglie con freddezza.',
          en: 'Theon Greyjoy comes home after years away, and his father receives him coldly.',
        },
      },
    ],
  },
  'white-harbor': {
    form: 'city',
    region: 'the-north',
    landmark: {
      it: 'Mura bianche sopra un porto',
      en: 'White walls above a harbour',
    },
    log: {
      it: 'È la città portuale del Nord, alla foce di un fiume. Chi dal Nord vuole andare a sud per mare cerca una nave qui.',
      en: 'It is the North’s port city, at the mouth of a river. Anyone in the North who wants to go south by sea looks for a ship here.',
    },
    filedHere: ['wylla-manderly'],
    // Stage 6 (#1985), the books' alone: Davos II of A Dance with Dragons
    // (site chapter 287; A Wiki of Ice and Fire, Chapter 15). No season-6
    // episode lists it; 53, at the same point of the stage, orders it.
    visits: [
      {
        episode: 53,
        chapter: 287,
        source: 'chapter',
        value: {
          it: 'Davos Seaworth sbarca in città per portare lord Wyman Manderly dalla parte di Stannis Baratheon, e scopre che i Frey sono arrivati prima di lui.',
          en: 'Davos Seaworth lands in the city to win Lord Wyman Manderly over to Stannis Baratheon, and learns that the Freys have got there before him.',
        },
      },
    ],
  },
  'the-neck': {
    form: 'marsh',
    region: 'the-north',
    landmark: {
      it: 'Paludi e canneti tra due mari',
      en: 'Bogs and reeds between two seas',
    },
    log: {
      it: 'È una striscia stretta di paludi tra il Nord e il sud. Un esercito diretto a sud o a nord deve attraversarla.',
      en: 'It is a narrow strip of bogs between the North and the south. An army bound south or north has to cross it.',
    },
    filedHere: [],
  },
  'casterly-rock': {
    form: 'castle',
    region: 'the-westerlands',
    landmark: {
      it: 'Un castello scavato in una rupe sul mare',
      en: 'A castle cut into a rock above the sea',
    },
    log: {
      it: 'È la sede di Casa Lannister, nell’ovest del regno.',
      en: 'It is the seat of House Lannister, in the west of the realm.',
    },
    filedHere: [],
    // #2551: the first visit, the show's alone, "The Queen's Justice"
    // (episode 63; Game of Thrones Wiki, the episode's "At Casterly Rock").
    // No chapter goes there, so 344 orders it.
    visits: [
      {
        episode: 63,
        chapter: 344,
        source: 'episode',
        value: {
          it: 'Gli Immacolati entrano da un tunnel delle fogne e prendono il castello, ma trovano solo una piccola guarnigione: il grosso dell’esercito dei Lannister è altrove.',
          en: 'The Unsullied get in through a tunnel in the sewers and take the castle, but find only a small garrison: the main Lannister army is elsewhere.',
        },
      },
    ],
  },
  'lannisport': {
    form: 'city',
    region: 'the-westerlands',
    landmark: {
      it: 'Torri e navi ai piedi di una rupe',
      en: 'Towers and ships at the foot of a rock',
    },
    log: {
      it: 'È la grande città portuale dell’ovest, sotto il castello dei Lannister.',
      en: 'It is the great port city of the west, below the Lannisters’ castle.',
    },
    filedHere: [],
  },
  'harrenhal': {
    form: 'castle',
    region: 'the-riverlands',
    landmark: {
      it: 'Un castello di cinque grandi torri',
      en: 'A castle of five great towers',
    },
    log: {
      it: 'È la sede di Casa Whent, nelle Terre dei Fiumi. I suoi cavalieri portano il pipistrello nero del suo stemma.',
      en: 'It is the seat of House Whent, in the Riverlands. Its knights wear the black bat of its arms.',
    },
    // Season 2 visits it (#1469): "Garden of Bones" and Arya VI (site
    // chapter 100), the captives brought to the castle.
    filedHere: [
      'tickler',
      'chiswyck',
      'weese',
      'vargo-hoat',
      'qyburn',
      'steelshanks-walton',
    ],
    visits: [
      {
        episode: 14,
        chapter: 100,
        value: {
          it: 'Soldati Lannister portano nel castello mezzo in rovina i prigionieri presi nelle Terre dei Fiumi, tra cui Arya, Gendry e Frittella. Ogni giorno uno dei prigionieri viene torturato per avere informazioni.',
          en: 'Lannister soldiers bring captives from the Riverlands to the half-ruined castle, Arya, Gendry and Hot Pie among them. Every day one of the prisoners is tortured for information.',
        },
      },
      // Taken (#1630): Robb's host finds the castle abandoned in "Valar
      // Dohaeris" and leaves Roose Bolton in command in "Dark Wings, Dark
      // Words"; in Arya IX (A Clash of Kings, site chapter 121) the freed
      // northmen and the Brave Companions take it, and Roose arrives to hold
      // it.
      {
        episode: 22,
        chapter: 121,
        value: {
          it: 'Il castello passa agli uomini del Nord, e Roose Bolton lo tiene in nome di Robb Stark.',
          en: 'The castle passes to the northmen, and Roose Bolton holds it in Robb Stark’s name.',
        },
      },
    ],
  },
  'the-fingers': {
    form: 'peninsula',
    region: 'the-vale',
    landmark: {
      it: 'Lingue di terra rocciosa nel mare',
      en: 'Tongues of rocky land in the sea',
    },
    log: {
      it: 'È una striscia di terra sulla costa della Valle.',
      en: 'It is a stretch of land on the coast of the Vale.',
    },
    filedHere: [],
    // The books' first visit (#1743): Sansa VI (site chapter 212), at
    // Petyr's tower on the Fingers. The show's Sansa goes straight to the
    // Eyrie; episode 35, where she reaches the Vale, only orders it.
    visits: [
      {
        episode: 35,
        chapter: 212,
        source: 'chapter',
        value: {
          it: 'Petyr Baelish porta qui Sansa Stark, nella sua piccola torre, dopo la fuga da Approdo del Re. Lysa Arryn li raggiunge e sposa Petyr.',
          en: 'Petyr Baelish brings Sansa Stark to his small tower here after her flight from King’s Landing. Lysa Arryn joins them and marries Petyr.',
        },
      },
    ],
  },
  'the-trident': {
    form: 'river',
    region: 'the-riverlands',
    landmark: {
      it: 'Tre fiumi che si uniscono in uno',
      en: 'Three rivers that join into one',
    },
    log: {
      it: 'È il grande fiume delle Terre dei Fiumi, formato da tre rami.',
      en: 'It is the great river of the Riverlands, fed by three forks.',
    },
    filedHere: [],
  },
  'tumblestone': {
    form: 'river',
    region: 'the-riverlands',
    landmark: {
      it: 'Un fiume che scorre tra le pietre',
      en: 'A river running over stones',
    },
    log: {
      it: 'È uno dei fiumi delle Terre dei Fiumi.',
      en: 'It is one of the rivers of the Riverlands.',
    },
    filedHere: [],
  },
  'golden-tooth': {
    form: 'castle',
    region: 'the-westerlands',
    landmark: {
      it: 'Un castello in cima a un passo di montagna',
      en: 'A castle at the top of a mountain pass',
    },
    log: {
      it: 'Sorveglia un passo di montagna tra le Terre dei Fiumi e l’ovest.',
      en: 'It guards a mountain pass between the Riverlands and the west.',
    },
    filedHere: [],
  },
  'red-fork': {
    form: 'river',
    region: 'the-riverlands',
    landmark: {
      it: 'Un fiume che si snoda tra le colline',
      en: 'A river winding through hills',
    },
    log: {
      it: 'È uno dei tre rami del Tridente, nelle Terre dei Fiumi.',
      en: 'It is one of the three forks of the Trident, in the Riverlands.',
    },
    filedHere: [],
  },
  'gods-eye': {
    form: 'lake',
    region: 'the-riverlands',
    landmark: {
      it: 'Un ampio lago tra le colline',
      en: 'A wide lake among hills',
    },
    log: {
      it: 'È un grande lago nelle Terre dei Fiumi.',
      en: 'It is a great lake in the Riverlands.',
    },
    filedHere: ['polliver', 'amory-lorch'],
    // Both media visit it (#1469, #2391): Yoren's band in a holdfast by the
    // lake, episode 13 (the Game of Thrones Wiki's Gods Eye page) and Arya IV
    // (site chapter 88).
    visits: [
      {
        episode: 13,
        chapter: 88,
        value: {
          it: 'Il gruppo di reclute per i Guardiani della Notte guidato da Yoren si ripara in un fortino vicino al lago. Lì vengono attaccati da soldati Lannister.',
          en: 'Yoren’s band of recruits for the Night’s Watch shelters in a holdfast by the lake. Lannister soldiers attack them there.',
        },
      },
    ],
  },
  'asshai': {
    form: 'city',
    region: 'essos',
    landmark: { it: 'Torri scure all’ombra', en: 'Dark towers in shadow' },
    log: {
      it: 'È una città lontana, all’estremo oriente del mondo conosciuto. Da oltre le sue terre vengono uova di drago.',
      en: 'It is a far city, at the eastern edge of the known world. Dragon eggs come from beyond it.',
    },
    filedHere: [],
  },
  'valyria': {
    form: 'ruin',
    region: 'essos',
    landmark: { it: 'Colonne antiche', en: 'Old columns' },
    log: {
      it: 'È una terra antica di Essos, di cui si parla come di un tempo passato.',
      en: 'It is an old land of Essos, spoken of as a thing of the past.',
    },
    filedHere: [],
    // #1838: the first visit, the show's alone, "Kill the Boy" (episode
    // 45). The books' Tyrion never sails through the ruins; Tyrion V of A
    // Dance with Dragons (site chapter 290), the stone men on the Rhoyne,
    // which the episode adapts, only orders it. #1989: in Tyrion VIII (305)
    // the books' ship only passes in sight of the coast, so no visit of
    // theirs is filed.
    visits: [
      {
        episode: 45,
        chapter: 290,
        source: 'episode',
        value: {
          it: 'Jorah Mormont attraversa in barca le rovine con Tyrion Lannister prigioniero. Gli uomini di pietra, malati di morbo grigio, assaltano la barca.',
          en: 'Jorah Mormont sails through the ruins with Tyrion Lannister as his prisoner. Stone men, sick with greyscale, attack the boat.',
        },
      },
    ],
  },
  'braavos': {
    form: 'city',
    region: 'essos',
    landmark: { it: 'Una città sull’acqua', en: 'A city on the water' },
    log: {
      it: 'È una delle Città Libere, oltre il Mare Stretto.',
      en: 'It is one of the Free Cities, across the Narrow Sea.',
    },
    filedHere: ['xhondo', 'brusco', 'lady-crane'],
    // The show's first visit (#1743): "The Laws of Gods and Men" (episode
    // 36). The books' Stannis never goes; their first visit is Arya's, at
    // 232 (#1838). Chapter 210, the trial the episode also tells, only
    // orders it.
    visits: [
      {
        episode: 36,
        chapter: 210,
        source: 'episode',
        value: {
          it: 'Stannis Baratheon e Davos Seaworth vengono qui a chiedere un prestito alla Banca di Ferro. I banchieri respingono Stannis, finché Davos non li convince.',
          en: 'Stannis Baratheon and Davos Seaworth come here to ask the Iron Bank for a loan. The bankers turn Stannis down until Davos talks them round.',
        },
      },
      // #1838: Arya's arrival, "The House of Black and White" (episode 42)
      // and Arya I (site chapter 232), the books' first visit.
      {
        episode: 42,
        chapter: 232,
        value: {
          it: 'Arya Stark arriva in nave, e una barca la porta attraverso la città fino a un tempio.',
          en: 'Arya Stark arrives by ship, and a boat takes her across the city to a temple.',
        },
      },
    ],
  },
  'myr': {
    form: 'city',
    region: 'essos',
    landmark: { it: 'Una città sulla costa', en: 'A city on the coast' },
    log: {
      it: 'È una delle Città Libere, oltre il Mare Stretto.',
      en: 'It is one of the Free Cities, across the Narrow Sea.',
    },
    filedHere: [],
  },
  'tyrosh': {
    form: 'city',
    region: 'essos',
    landmark: { it: 'Una città su un’isola', en: 'A city on an island' },
    log: {
      it: 'È una delle Città Libere, oltre il Mare Stretto.',
      en: 'It is one of the Free Cities, across the Narrow Sea.',
    },
    filedHere: [],
  },
  'qohor': {
    form: 'city',
    region: 'essos',
    landmark: {
      it: 'Una città ai margini di una foresta',
      en: 'A city at the edge of a forest',
    },
    log: {
      it: 'È una delle Città Libere, nell’interno di Essos.',
      en: 'It is one of the Free Cities, inland in Essos.',
    },
    filedHere: [],
  },
  'volantis': {
    form: 'city',
    region: 'essos',
    landmark: {
      it: 'Un lungo ponte e mura scure',
      en: 'A long bridge and dark walls',
    },
    log: {
      it: 'È una delle Città Libere, oltre il Mare Stretto.',
      en: 'It is one of the Free Cities, across the Narrow Sea.',
    },
    filedHere: ['quentyn-martell', 'widow-of-the-waterfront'],
    // #1838: the show's first visit, "High Sparrow" (episode 43), ordered at
    // Tyrion VI of A Dance with Dragons (site chapter 294). The episode lists
    // Tyrion VI and VII (299), and 299 is the books' own visit. #1989, the
    // books' alone: Quentyn seeks a ship in
    // The Merchant's Man (278), the books' first scene here, and Jorah brings
    // Tyrion in Tyrion VII (299; A Wiki of Ice and Fire, Chapters 6 and 27).
    // A place's visits run in order in both units, each at numbers of its
    // own, so 42 orders the first, before the show's 43, and "The Door" (55),
    // which lists Chapter 27, the second.
    visits: [
      {
        episode: 42,
        chapter: 278,
        source: 'chapter',
        value: {
          it: 'Quentyn Martell cerca qui una nave per Meereen, fingendosi il servo di un mercante di vino.',
          en: 'Quentyn Martell looks here for a ship to Meereen, posing as a wine merchant’s servant.',
        },
      },
      {
        episode: 43,
        chapter: 294,
        source: 'episode',
        value: {
          it: 'Tyrion Lannister e Varys si fermano qui sulla strada per Meereen e attraversano i mercati del Ponte Lungo. In un bordello, Jorah Mormont cattura Tyrion.',
          en: 'Tyrion Lannister and Varys stop here on the road to Meereen and walk the markets of the Long Bridge. In a brothel, Jorah Mormont seizes Tyrion.',
        },
      },
      {
        episode: 55,
        chapter: 299,
        source: 'chapter',
        value: {
          it: 'Jorah Mormont porta qui Tyrion Lannister, suo prigioniero, e cerca un passaggio per Meereen. La vedova del porto indica loro una nave.',
          en: 'Jorah Mormont brings Tyrion Lannister here as his captive and looks for passage to Meereen. The widow of the waterfront points them to a ship.',
        },
      },
    ],
  },
  'lys': {
    form: 'city',
    region: 'essos',
    landmark: {
      it: 'Torri chiare su un’isola',
      en: 'Pale towers on an island',
    },
    log: {
      it: 'È una delle Città Libere, oltre il Mare Stretto.',
      en: 'It is one of the Free Cities, across the Narrow Sea.',
    },
    filedHere: [],
  },
  'qarth': {
    form: 'city',
    region: 'essos',
    landmark: {
      it: 'Mura alte in un paese lontano',
      en: 'High walls in a far land',
    },
    log: {
      it: 'È una città lontana, a oriente. Un suo mercante racconta che i draghi vennero dalla luna.',
      en: 'It is a far city, to the east. One of its traders tells that dragons came from the moon.',
    },
    // Season 2 visits it (#1469): "Garden of Bones" and Daenerys II (site
    // chapter 101), Daenerys let into the city.
    filedHere: ['strong-belwas', 'arstan-whitebeard'],
    visits: [
      {
        episode: 14,
        chapter: 101,
        value: {
          it: 'Daenerys raggiunge la città alla fine della traversata del deserto, e viene fatta entrare.',
          en: 'Daenerys reaches the city at the end of her crossing of the desert, and is let in.',
        },
      },
    ],
  },
  'mother-of-mountains': {
    form: 'mountain',
    region: 'essos',
    landmark: {
      it: 'Una montagna sola sopra la pianura',
      en: 'A lone mountain above the plain',
    },
    log: {
      it: 'È la montagna sacra dei Dothraki, sopra Vaes Dothrak. Davanti a lei i khal pronunciano i loro giuramenti.',
      en: 'It is the sacred mountain of the Dothraki, above Vaes Dothrak. Khals swear their oaths before it.',
    },
    filedHere: [],
  },
  'narrow-sea': {
    form: 'open-sea',
    region: 'the-seas',
    landmark: {
      it: 'Acqua aperta tra due coste',
      en: 'Open water between two coasts',
    },
    log: {
      it: 'È il mare tra il continente occidentale e Essos. Chi va dai Sette Regni alle Città Libere lo attraversa.',
      en: 'It is the sea between the western continent and Essos. Anyone going from the Seven Kingdoms to the Free Cities crosses it.',
    },
    filedHere: [],
  },
  'the-citadel': {
    form: 'order',
    region: 'the-reach',
    landmark: {
      it: 'Torri di studiosi in una città del sud',
      en: 'Towers of scholars in a southern city',
    },
    log: {
      it: 'È la sede dei maestri, che servono i castelli del regno. Ne arrivano lettere e studi, come quelli sull’inverno che si avvicina.',
      en: 'It is the seat of the maesters, who serve the castles of the realm. Letters and findings come from it, such as those on the coming winter.',
    },
    filedHere: ['marwyn'],
    // #1838: the first visit, the books' alone, Samwell V (site chapter
    // 271); episode 50, which orders Alleras and Marwyn, only orders it.
    // #1991: the show's own, "The Winds of Winter" (episode 60; Game of
    // Thrones Wiki). It lists Samwell V, but two visits cannot share a
    // chapter, so 344 orders it, as it does Sam's role of the same scene.
    visits: [
      {
        episode: 50,
        chapter: 271,
        source: 'chapter',
        value: {
          it: 'Samwell Tarly arriva per diventare maestro, e un accolito lo porta dall’arcimaestro Marwyn.',
          en: 'Samwell Tarly arrives to train as a maester, and an acolyte takes him to Archmaester Marwyn.',
        },
      },
      {
        episode: 60,
        chapter: 344,
        source: 'episode',
        value: {
          it: 'Samwell Tarly si presenta per diventare maestro e viene ammesso alla biblioteca. Gilly e il bambino devono restare fuori.',
          en: 'Samwell Tarly reports to train as a maester and is let into the library. Gilly and her baby have to stay outside.',
        },
      },
    ],
  },
  'horn-hill': {
    form: 'castle',
    region: 'the-reach',
    landmark: {
      it: 'Un castello su una collina boscosa',
      en: 'A castle on a wooded hill',
    },
    log: {
      it: 'È la sede di Casa Tarly, nel sud del regno. Il figlio maggiore del suo lord è stato mandato alla Barriera.',
      en: 'It is the seat of House Tarly, in the south of the realm. Its lord’s eldest son has been sent to the Wall.',
    },
    filedHere: [],
    // #1991: the first visit, the show's alone, "Blood of My Blood" (episode
    // 56; Game of Thrones Wiki). No chapter goes there, so 344 orders it.
    visits: [
      {
        episode: 56,
        chapter: 344,
        source: 'episode',
        value: {
          it: 'Samwell Tarly porta Gilly e il bambino dalla sua famiglia. Lord Randyll accetta di tenere loro due ma caccia il figlio, e nella notte Samwell riparte con entrambi e con la spada di famiglia.',
          en: 'Samwell Tarly brings Gilly and her baby to his family. Lord Randyll lets the two of them stay but turns his son out, and that night Samwell leaves with them both and the family sword.',
        },
      },
    ],
  },
  'dragonstone': {
    form: 'castle',
    region: 'the-crownlands',
    landmark: {
      it: 'Un castello scuro su un’isola rocciosa',
      en: 'A dark castle on a rocky island',
    },
    log: {
      it: 'È un castello su un’isola nel mare, a est della capitale.',
      en: 'It is a castle on an island in the sea, east of the capital.',
    },
    // Season 2 visits it (#1469): "The North Remembers" and the prologue of
    // A Clash of Kings (site chapter 74) open on Stannis's court.
    filedHere: [
      'stannis-baratheon',
      'melisandre',
      'davos-seaworth',
      'cressen',
      'salladhor-saan',
      'selyse-baratheon',
      'shireen-baratheon',
      'axell-florent',
      'edric-storm',
    ],
    visits: [
      {
        episode: 11,
        chapter: 74,
        value: {
          it: 'Stannis Baratheon tiene qui la sua corte e rivendica il trono del fratello morto. Il suo vecchio maestro muore cercando di avvelenare la sacerdotessa rossa al fianco di Stannis.',
          en: 'Stannis Baratheon holds court here and claims his dead brother’s throne. His old maester dies trying to poison the red priestess at Stannis’s side.',
        },
      },
    ],
  },
  'the-arbor': {
    form: 'island',
    region: 'the-reach',
    landmark: {
      it: 'Vigne su un’isola al sole',
      en: 'Vineyards on a sunlit island',
    },
    log: {
      it: 'È un’isola del sud. Il suo vino si beve in tutto il regno.',
      en: 'It is an island in the south. Its wine is drunk across the realm.',
    },
    filedHere: [],
  },
  'street-of-the-sisters': {
    form: 'street',
    region: 'the-crownlands',
    landmark: {
      it: 'Una strada lunga e dritta tra le case',
      en: 'A long straight street between the houses',
    },
    log: {
      it: 'È una delle strade principali di Approdo del Re, lunga e dritta.',
      en: 'It is one of the main streets of King’s Landing, long and straight.',
    },
    filedHere: [],
  },
  'street-of-steel': {
    form: 'street',
    region: 'the-crownlands',
    landmark: {
      it: 'Una strada in salita tra le forge',
      en: 'A street climbing between forges',
    },
    log: {
      it: 'Sale su una collina di Approdo del Re, tra fabbri e armaioli. In cima un armaiolo ha la sua bottega.',
      en: 'It climbs a hill of King’s Landing, past smiths and armourers. An armourer keeps his shop at the top.',
    },
    filedHere: ['tobho-mott', 'gendry'],
  },
  'mountains-of-the-moon': {
    form: 'mountains',
    region: 'the-vale',
    landmark: {
      it: 'Vette alte e passi stretti',
      en: 'High peaks and narrow passes',
    },
    log: {
      it: 'Sono monti alti e selvaggi tra le Terre dei Fiumi e la Valle. La strada che li attraversa passa per passi alti e gole profonde.',
      en: 'They are high, wild mountains between the Riverlands and the Vale. The road across them goes through high passes and deep chasms.',
    },
    filedHere: ['shagga'],
  },
  'green-fork': {
    form: 'river',
    region: 'the-riverlands',
    landmark: {
      it: 'Un fiume tra valli verdi',
      en: 'A river through green valleys',
    },
    log: {
      it: 'È un ramo del Tridente. La Strada del Re lo segue verso nord, tra valli fertili e castelli.',
      en: 'It is a fork of the Trident. The kingsroad follows it north, through fertile valleys and castles.',
    },
    filedHere: [],
  },
  'gates-of-the-moon': {
    form: 'castle',
    region: 'the-vale',
    landmark: {
      it: 'Un castello ai piedi di una montagna',
      en: 'A castle at the foot of a mountain',
    },
    log: {
      it: 'È un castello della Valle, ai piedi della montagna su cui sorge il Nido dell’Aquila. Da qui comincia la salita.',
      en: 'It is a castle of the Vale, at the foot of the mountain the Eyrie stands on. The climb begins here.',
    },
    filedHere: ['nestor-royce', 'mya-stone'],
  },
  'western-market': {
    form: 'market',
    region: 'essos',
    landmark: {
      it: 'Bancarelle su una grande piazza di terra battuta',
      en: 'Stalls on a great square of beaten earth',
    },
    log: {
      it: 'È un grande mercato di Vaes Dothrak, dove arrivano mercanti da occidente.',
      en: 'It is a great market of Vaes Dothrak, where traders from the west come.',
    },
    filedHere: [],
  },
  'womb-of-the-world': {
    form: 'lake',
    region: 'essos',
    landmark: { it: 'Acqua ferma tra le canne', en: 'Still water among reeds' },
    log: {
      it: 'È un lago calmo, circondato di canne, vicino a Vaes Dothrak.',
      en: 'It is a calm lake, ringed with reeds, near Vaes Dothrak.',
    },
    filedHere: [],
  },
  'whispering-wood': {
    form: 'forest',
    region: 'the-riverlands',
    landmark: {
      it: 'Alberi fitti in una valle stretta',
      en: 'Thick trees in a narrow valley',
    },
    log: {
      it: 'È un bosco in una valle stretta delle Terre dei Fiumi. Tra i suoi alberi si può nascondere un esercito.',
      en: 'It is a wood in a narrow valley of the Riverlands. An army can hide among its trees.',
    },
    filedHere: ['dacey-mormont', 'smalljon-umber'],
  },
}
