import type { Story, Timeline } from '~/data/types'

import { inBooks, onScreen } from './media'

/**
 * Season 6 and *A Dance with Dragons*: the stories of the characters the
 * sixth stage files (#1937), each at the first episode and the first site
 * chapter by whose end the reader knows all of it, on the earlier seasons'
 * rules (`season-1.chronicle.ts` to `season-5.chronicle.ts`). A returning
 * character's stage-6 stories go in the module that first filed them, so
 * this one holds only the stage's new cast. Nothing here is past episode 60
 * or site chapter 344.
 *
 * The King's Landing cast (#1972) comes first. The show and the books tell
 * Cersei's trial in different scenes, so every story is one medium's. A show
 * story sits at the King's Landing chapter its episode adapts (the episode
 * pages' "In the books" lists):
 *
 * - Cersei I, 326, for the Tyrell army and Margaery's release of 56;
 * - the Epilogue, 344, for 53 and 60, whose King's Landing scenes the pages
 *   give to it, and for 51, 52, 54, 57 and 58, which no book chapter tells.
 *
 * A book story sits at the episode that adapts its chapter: 56 for Cersei I
 * (326), the first of the episodes listing it at which every record its
 * stories link is open; 50 for Cersei II (337), the walk; 60 for the
 * Epilogue (344). A character's chronicle opens at its own gate, so
 * Unella's book stories sit at 51, her episode gate, and Robert Strong's
 * first at 50 / 337.
 */
export const season6Chronicles = {
  // King’s Landing (#1972).
  'unella': [
    inBooks(
      [51, 326],
      { it: 'Il desiderio di confessare', en: 'A wish to confess' },
      {
        it: 'La septa Unella è una delle septa che tengono sveglia [[cersei-lannister|Cersei]] nella sua cella del Grande Tempio, a ogni ora, intimandole di confessare. Alla fine Cersei cede e dice a Unella di voler confessare i suoi peccati all’Alto Septon. Unella è tra le septa che conducono Cersei davanti all’[[high-sparrow|Alto Passero]], il quale chiede a Unella di restare e mettere per iscritto la confessione. Quando a Cersei vengono concesse visite, Unella manda a chiamare lo zio di Cersei, ser [[kevan-lannister|Kevan]].',
        en: 'Septa Unella is one of the septas who keep [[cersei-lannister|Cersei]] awake in her cell in the Great Sept, at every hour, telling her to confess. At last Cersei gives in and tells Unella that she wishes to confess her sins to the High Septon. Unella is among the septas who bring Cersei before the [[high-sparrow|High Sparrow]], who asks Unella to stay and record the confession. When Cersei is allowed visitors, Unella summons Cersei’s uncle, Ser [[kevan-lannister|Kevan]].',
      },
    ),
    onScreen(
      [51, 344],
      { it: 'Prima la confessione', en: 'Confession first' },
      {
        it: 'La septa Unella legge a [[margaery-tyrell|Margaery]] del peccato nella cella sotto il Grande Tempio. Quando Margaery chiede del fratello, [[loras-tyrell|Loras]], Unella le risponde che prima deve confessare, e quando Margaery insiste, Unella fa per colpirla. L’[[high-sparrow|Alto Passero]] interviene, ferma Unella e la manda a occuparsi degli altri ospiti della Fede. Uscita Unella, ammette con Margaery che a volte Unella spinge troppo in là la sua devozione.',
        en: 'Septa Unella reads to [[margaery-tyrell|Margaery]] about sin in her cell beneath the Great Sept. When Margaery asks about her brother, [[loras-tyrell|Loras]], Unella tells her that she must confess first, and when Margaery insists, Unella moves to strike her. The [[high-sparrow|High Sparrow]] steps in, stops Unella and sends her to tend the Faith’s other guests. Once Unella has gone, he admits to Margaery that Unella sometimes takes her devotion too far.',
      },
    ),
    inBooks(
      [51, 337],
      { it: 'Le sorelle silenziose', en: 'The silent sisters' },
      {
        it: 'Prima che [[cersei-lannister|Cersei]] lasci il Grande Tempio per la camminata dell’espiazione, la septa Unella arriva all’alba con le altre carceriere e un gruppo di sorelle silenziose, che spogliano la regina e le radono ogni pelo dal corpo. Poi Unella e altre due septa si uniscono alla scorta che conduce Cersei nel cortile, dove le septa gridano i suoi peccati alla folla, e poi per le strade, nuda, fino alla Fortezza Rossa.',
        en: 'Before [[cersei-lannister|Cersei]] leaves the Great Sept on her walk of atonement, Septa Unella comes at dawn with the other gaolers and a group of silent sisters, who strip the queen and shave every hair from her body. Then Unella and two other septas join the escort that leads Cersei out to the courtyard, where the septas call out her sins to the crowd, and on through the streets, naked, to the Red Keep.',
      },
    ),
    onScreen(
      [54, 344],
      { it: 'Leggere senza parlare', en: 'Reading at people' },
      {
        it: 'La septa Unella va a prendere [[margaery-tyrell|Margaery]] in cella e la conduce a un incontro privato con l’[[high-sparrow|Alto Passero]]. Quando l’Alto Passero racconta a Margaery la propria giovinezza, lei riconosce la storia dal Libro dello Sconosciuto, e spiega che Unella gliel’ha letto spesso, senza mai parlarle. L’Alto Passero ride, e conviene che Unella ha l’abitudine di leggere alle persone senza parlare con loro.',
        en: 'Septa Unella fetches [[margaery-tyrell|Margaery]] from her cell and leads her to a private meeting with the [[high-sparrow|High Sparrow]]. When the High Sparrow tells Margaery of his youth, she recognises the story from The Book of the Stranger, and explains that Unella has often read it at her. The High Sparrow laughs and agrees that Unella has a habit of reading at people rather than to them.',
      },
    ),
    onScreen(
      [56, 326],
      { it: 'La campana muta', en: 'The bell unrung' },
      {
        it: 'La septa Unella è sui gradini del Grande Tempio con l’[[high-sparrow|Alto Passero]], pronta a suonare di nuovo la campana, questa volta per la camminata dell’espiazione di [[margaery-tyrell|Margaery]]. Resta in silenzio mentre arriva l’esercito dei Tyrell con ser [[jaime-lannister|Jaime]], mentre l’Alto Passero annuncia che non ci sarà nessuna camminata, e mentre re [[tommen-baratheon|Tommen]] esce dal tempio a proclamare unite la Corona e la Fede.',
        en: 'Septa Unella stands on the steps of the Great Sept with the [[high-sparrow|High Sparrow]], ready to ring the bell again, this time for [[margaery-tyrell|Margaery]]’s walk of atonement. She stays silent as the Tyrell army arrives with Ser [[jaime-lannister|Jaime]], as the High Sparrow announces that there will be no walk, and as King [[tommen-baratheon|Tommen]] comes out of the sept to proclaim the crown and the Faith united.',
      },
    ),
    onScreen(
      [57, 344],
      { it: 'Un’amica e una maestra', en: 'A friend and teacher' },
      {
        it: 'Ora la septa Unella sorveglia [[margaery-tyrell|Margaery]] a ogni ora, anche quando viene a trovarla la nonna, [[olenna-tyrell|Olenna]]. Olenna insulta la septa, e quando porta Margaery in un’altra stanza Unella le segue. Olenna minaccia di chiamare le guardie, ma Margaery difende ancora la septa. Margaery difende Unella come una vera amica e maestra, e quando Margaery dice di essere devota alla Fede, Unella quasi sorride. Unella non vede Margaery far scivolare in mano a Olenna il disegno di una rosa.',
        en: 'Septa Unella now watches over [[margaery-tyrell|Margaery]] at every hour, even when Margaery’s grandmother, [[olenna-tyrell|Olenna]], comes to see her. Olenna insults the septa, and when Olenna takes Margaery into another room, Unella follows them. Olenna threatens to call her guards, but Margaery again defends the septa. Margaery defends Unella as a true friend and teacher, and when Margaery says she is devoted to the Faith, Unella almost smiles. Unella does not see Margaery slip a drawing of a rose into Olenna’s hand.',
      },
    ),
    onScreen(
      [60, 344],
      { it: 'Vergogna', en: 'Shame' },
      {
        it: 'Dopo la distruzione del Grande Tempio, la septa Unella si risveglia legata a un tavolo nelle segrete della Fortezza Rossa, mentre [[cersei-lannister|Cersei]] le versa del vino in faccia. Cersei fa la propria confessione beffarda: è andata a letto con il fratello, ha fatto uccidere re [[robert-baratheon|Robert]], ha distrutto il tempio, e tutto questo le è piaciuto. Unella dice di non avere paura di morire. Cersei le risponde che non morirà oggi, fa entrare ser [[gregor-clegane|Gregor]] e chiude la porta, ripetendo la parola “vergogna”, come aveva fatto Unella durante la camminata di Cersei.',
        en: 'After the Great Sept is destroyed, Septa Unella wakes strapped to a table in the dungeons of the Red Keep as [[cersei-lannister|Cersei]] pours wine on her face. Cersei makes her own mocking confession: she lay with her brother, she had King [[robert-baratheon|Robert]] killed, she destroyed the sept, and all of it felt good. Unella says she is not afraid to die. Cersei tells her she will not die today, lets in Ser [[gregor-clegane|Gregor]] and shuts the door, repeating the word “shame”, as Unella did during Cersei’s walk.',
      },
    ),
  ],
  'robert-strong': [
    inBooks(
      [50, 337],
      { it: 'Il campione della regina', en: 'The queen’s champion' },
      {
        it: 'Ser Robert Strong è il più recente cavaliere della Guardia reale, un gigante alto otto piedi con armatura e mantello bianchi. Quando [[cersei-lannister|Cersei]] crolla nel cortile della Fortezza Rossa al termine della camminata dell’espiazione, lui la solleva tra le braccia. [[qyburn|Qyburn]] le presenta il cavaliere come il campione della regina e del re suo figlio, e spiega che ser Robert ha fatto voto di silenzio. Cersei ne è molto compiaciuta.',
        en: 'Ser Robert Strong is the newest knight of the Kingsguard, a giant eight feet tall in white armour and cloak. When [[cersei-lannister|Cersei]] collapses in the yard of the Red Keep at the end of her walk of atonement, he lifts her in his arms. [[qyburn|Qyburn]] presents him to her as her champion and her son’s, and explains that Ser Robert has taken a vow of silence. Cersei is greatly pleased.',
      },
    ),
    inBooks(
      [60, 344],
      { it: 'Domande su ser Robert', en: 'Questions about Ser Robert' },
      {
        it: 'Il lord reggente, [[kevan-lannister|Kevan]], comunica al concilio ristretto che [[cersei-lannister|Cersei]] ha scelto il processo per combattimento, con ser Robert come campione. [[randyll-tarly|Randyll Tarly]] fa una smorfia, e [[mace-tyrell|Mace Tyrell]] chiede chi sia ser Robert e da dove venga. Kevan ricorda che ser [[meryn-trant|Meryn Trant]] dice di non aver mai visto ser Robert mangiare né bere, e che ser [[boros-blount|Boros Blount]] sostiene di non averlo mai visto usare la latrina. Kevan ha i suoi sospetti, ma insiste che ser Robert deve vincere: se Cersei perde, anche il diritto di re [[tommen-baratheon|Tommen]] al trono viene messo in dubbio.',
        en: 'The Lord Regent, [[kevan-lannister|Kevan]], tells the small council that [[cersei-lannister|Cersei]] has chosen trial by combat, with Ser Robert as her champion. [[randyll-tarly|Randyll Tarly]] grimaces, and [[mace-tyrell|Mace Tyrell]] asks who Ser Robert is and where he came from. Kevan recalls that Ser [[meryn-trant|Meryn Trant]] says he has never seen Ser Robert eat or drink, and that Ser [[boros-blount|Boros Blount]] claims never to have seen the knight use the privy. Kevan has his own suspicions, but insists that Ser Robert must win: if Cersei loses, King [[tommen-baratheon|Tommen]]’s claim to the throne is in doubt too.',
      },
    ),
  ],
} satisfies Record<string, Timeline<Story>>
