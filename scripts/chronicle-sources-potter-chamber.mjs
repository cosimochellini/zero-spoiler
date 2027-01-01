import { EARLY_SCENES } from './chronicle-sources-potter-chamber-early.mjs'
import { CHAMBER_SCENES } from './chronicle-sources-potter-chamber-scenes.mjs'

const SCENES = { ...EARLY_SCENES, ...CHAMBER_SCENES }

/** Who files each scene, and under which `episode:chapter`. */
const FILED = {
  POTTERS: ['1:1', 'james-potter lily-potter'],
  LOVE: ['8:17', 'lily-potter'],
  BOOKLIST: ['8:5', 'miranda-goshawk'],
  ROBES: ['2:5', 'madam-malkin'],
  MINISTER: ['8:5', 'cornelius-fudge'],
  BROTHERS_SHOW: ['2:6', 'bill-weasley charlie-weasley'],
  SORTING_SHOW: ['2:7', 'sorting-hat'],
  FATLADY_SHOW: ['2:7', 'fat-lady'],
  GRANGERS_SHOW: ['2:21', 'mr-granger mrs-granger'],
  HEDWIG_SHOW: ['2:20', 'hedwig'],
  BROTHERS: ['8:6', 'bill-weasley charlie-weasley'],
  RAT: ['2:6', 'scabbers'],
  SPIDERBOX: ['8:6', 'lee-jordan'],
  SORTING: [
    '8:7',
    'sorting-hat hannah-abbott susan-bones terry-boot lavender-brown millicent-bulstrode justin-finch-fletchley seamus-finnigan',
  ],
  GHOSTS: ['8:7', 'nearly-headless-nick bloody-baron fat-friar'],
  PASSWORD: ['8:7', 'fat-lady'],
  LOCKEDOUT: ['8:9', 'fat-lady mrs-norris'],
  FLYING: ['8:9', 'madam-hooch'],
  TAUNTS: ['8:9', 'parvati-patil pansy-parkinson'],
  WRIST: ['8:9', 'madam-pomfrey'],
  NEWSEEKER: ['8:9', 'oliver-wood'],
  CRYING: ['8:10', 'lavender-brown parvati-patil'],
  MATCH: [
    '8:11',
    'angelina-johnson alicia-spinnet katie-bell oliver-wood marcus-flint adrian-pucey',
  ],
  COMMENTARY: ['8:11', 'lee-jordan dean-thomas bletchley seamus-finnigan'],
  DRAGON: ['8:14', 'charlie-weasley'],
  FOREST: ['8:15', 'fang'],
  WARNING: ['8:19', 'dobby harry-potter'],
  DINNER: ['8:19', 'mr-mason mrs-mason vernon-dursley petunia-dursley'],
  NOTICE: ['8:19', 'mafalda-hopkirk'],
  RESCUE: ['8:20', 'ron-weasley fred-weasley george-weasley hedwig'],
  BURROW: ['8:20', 'molly-weasley arthur-weasley ginny-weasley'],
  RAIDS: ['8:20', 'perkins mundungus-fletcher mortlake'],
  RADIO: ['8:20', 'celestina-warbeck'],
  OLDOWL: ['8:20', 'errol'],
  KNOCKTURN: ['8:21', 'mr-borgin draco-malfoy'],
  BOOKSHOP: [
    '8:21',
    'gilderoy-lockhart lucius-malfoy arthur-weasley mr-granger mrs-granger',
  ],
  FLYINGCAR: ['8:22', 'ron-weasley hetty-bayliss angus-fleet'],
  HOWLER: ['8:23', 'errol molly-weasley'],
  MANDRAKES: ['8:23', 'professor-sprout'],
  HERBOLOGY: ['8:23', 'justin-finch-fletchley'],
  PIXIES: ['8:23', 'gilderoy-lockhart'],
  WHISKY: ['8:23', 'ogden'],
  CAMERA: ['8:23', 'colin-creevey'],
  SLUGS: [
    '8:24',
    'hermione-granger draco-malfoy ron-weasley marcus-flint oliver-wood',
  ],
  FANMAIL: ['8:24', 'gladys-gudgeon veronica-smethley'],
  DEATHDAY: [
    '8:25',
    'nearly-headless-nick patrick-delaney-podmore wailing-widow moaning-myrtle peeves',
  ],
  KWIKSPELL: ['8:25', 'filch madam-nettles warlock-prod'],
  HALLOWEEN: ['8:25', 'mrs-norris harry-potter'],
  LEGEND: [
    '8:26',
    'godric-gryffindor salazar-slytherin helga-hufflepuff rowena-ravenclaw',
  ],
  BINNS: ['8:26', 'professor-binns'],
  PERMISSION: ['8:27', 'madam-pince'],
  BONES: ['8:27', 'madam-pomfrey dobby'],
  COLIN: ['8:27', 'colin-creevey'],
  DUEL: ['8:28', 'severus-snape gilderoy-lockhart draco-malfoy harry-potter'],
  PAIRS: ['8:28', 'millicent-bulstrode terry-boot miss-fawcett'],
  RUMOUR: ['8:28', 'ernie-macmillan hannah-abbott'],
  DOUBLE: ['8:28', 'justin-finch-fletchley nearly-headless-nick'],
  SINISTRA: ['8:28', 'professor-sinistra'],
  ASHES: ['8:29', 'fawkes albus-dumbledore'],
  POLYJUICE: [
    '8:29',
    'hermione-granger ron-weasley harry-potter draco-malfoy crabbe goyle',
  ],
  VALENTINE: ['8:30', 'ginny-weasley gilderoy-lockhart'],
  DIARY: ['8:30', 'tom-riddle professor-dippet rubeus-hagrid harry-potter'],
  PENELOPE: ['8:35', 'penelope-clearwater'],
  HERMIONE: ['8:31', 'hermione-granger'],
  ARREST: [
    '8:31',
    'cornelius-fudge lucius-malfoy albus-dumbledore rubeus-hagrid',
  ],
  SPIDERS: ['8:32', 'aragog fang ron-weasley'],
  MOSAG: ['8:32', 'mosag'],
  APOLOGY: ['8:32', 'ernie-macmillan'],
  PAGE: ['8:33', 'hermione-granger chamber-monster'],
  MYRTLE: ['8:33', 'moaning-myrtle olive-hornby'],
  TAKEN: ['8:33', 'ginny-weasley'],
  FRAUD: ['8:33', 'gilderoy-lockhart'],
  HEIR: ['8:34', 'tom-riddle lord-voldemort ginny-weasley'],
  NAME: ['8:34', 'tom-riddles-father marvolo'],
  FANG34: ['8:34', 'harry-potter fawkes chamber-monster'],
  SWORD: ['8:35', 'godric-gryffindor albus-dumbledore harry-potter'],
  SOCK: ['8:35', 'dobby lucius-malfoy'],
  RETURN: ['8:35', 'rubeus-hagrid'],
}

/**
 * Which wiki page settles each story of `chamber-of-secrets.chronicle.ts`. Keyed
 * by character id, then by the story's `episode:chapter`, where the chapter
 * counts on from book 1. The pages were read at the revisions pinned in
 * `docs/content-provenance/sources.json`; no film was viewed.
 */
export const HARRY_POTTER_CHAMBER_SOURCES = {}
for (const [scene, [key, owners]] of Object.entries(FILED)) {
  for (const owner of owners.split(' ')) {
    HARRY_POTTER_CHAMBER_SOURCES[owner] ??= {}
    HARRY_POTTER_CHAMBER_SOURCES[owner][key] = SCENES[scene]
  }
}
