// Verification sources for the Game of Thrones chronicles of seasons 7 and 8
// (#2763), the seventh and eighth stages, kept apart from the older files so
// that none outgrows react-doctor's source-length limit (#1931). Every story
// of these seasons is the show's alone, so its key is "episode:chapter" with
// chapter 344, which only orders it, or the episode alone. The shape is the
// older files': character id, then the key, then the page and the note.
// scripts/chronicle-verification.mjs merges the four files and fails on a key
// two of them hold, so a season-7 or season-8 note goes here alone.

/* eslint-disable @typescript-eslint/no-unused-vars -- cited by the season-7 and season-8 chronicles of #2763 */
const SHOW = 'https://gameofthrones.fandom.com/wiki/'
// Seasons 7 and 8. Each title is the Game of Thrones Wiki's episode page, as
// `npm run provenance:pin -- --series game-of-thrones` pinned it; a title a
// place, an event or a book already holds carries its qualifier.
const EPISODE_61 = `${SHOW}Dragonstone_(episode)`
const EPISODE_62 = `${SHOW}Stormborn`
const EPISODE_63 = `${SHOW}The_Queen's_Justice`
const EPISODE_64 = `${SHOW}The_Spoils_of_War`
const EPISODE_65 = `${SHOW}Eastwatch`
const EPISODE_66 = `${SHOW}Beyond_the_Wall_(episode)`
const EPISODE_67 = `${SHOW}The_Dragon_and_the_Wolf`
const EPISODE_68 = `${SHOW}Winterfell_(Game_of_Thrones)`
const EPISODE_69 = `${SHOW}A_Knight_of_the_Seven_Kingdoms_(Game_of_Thrones)`
const EPISODE_70 = `${SHOW}The_Long_Night`
const EPISODE_71 = `${SHOW}The_Last_of_the_Starks`
const EPISODE_72 = `${SHOW}The_Bells`
const EPISODE_73 = `${SHOW}The_Iron_Throne`
/* eslint-enable @typescript-eslint/no-unused-vars -- back on after the episode pages */

/** The notes of seasons 7 and 8, by character; each cast group's child adds its own. */
export const GAME_OF_THRONES_STAGE_7_SOURCES = {}
