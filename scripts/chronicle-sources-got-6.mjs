// Verification sources for the Game of Thrones chronicles of the sixth stage
// (#1937), kept apart from chronicle-sources-got.mjs and
// chronicle-sources-got-5.mjs so that no file outgrows react-doctor's
// source-length limit (#1931). The shape is the same: character id, then
// "episode:chapter" (or "episode:episode" and "episode:chapter" when a show
// and a book story share a pair), then the page and the note.
// scripts/chronicle-verification.mjs merges the three files and fails on a
// key two of them hold.

// The same pages as in chronicle-sources-got.mjs, under the same names.
/* eslint-disable @typescript-eslint/no-unused-vars -- cited by the season-6 chronicles of #1944 */
const SHOW = 'https://gameofthrones.fandom.com/wiki/'
const AWOIAF = 'https://awoiaf.westeros.org/index.php/'
// Season 6 (#1938). Each title is the Game of Thrones Wiki's episode page;
// episode 59 carries "(episode)", as its bare title is the battle.
const EPISODE_51 = `${SHOW}The_Red_Woman`
const EPISODE_52 = `${SHOW}Home`
const EPISODE_53 = `${SHOW}Oathbreaker`
const EPISODE_54 = `${SHOW}Book_of_the_Stranger`
const EPISODE_55 = `${SHOW}The_Door`
const EPISODE_56 = `${SHOW}Blood_of_My_Blood`
const EPISODE_57 = `${SHOW}The_Broken_Man`
const EPISODE_58 = `${SHOW}No_One`
const EPISODE_59 = `${SHOW}Battle_of_the_Bastards_(episode)`
const EPISODE_60 = `${SHOW}The_Winds_of_Winter`
// A Dance with Dragons (#1938). A Wiki of Ice and Fire's page is
// `${ADWD_AWOIAF}N`, N counting from the chapter after the prologue, so the
// site chapter is 272 + N; the prologue is site chapter 272 and the epilogue
// 344. Every one of the book's chapter pages is cached in the main
// checkout's `.gate/firecrawl/`.
const ADWD_PAGE = `${AWOIAF}A_Dance_with_Dragons-`
const ADWD_PROLOGUE = `${ADWD_PAGE}Prologue`
const ADWD_AWOIAF = `${ADWD_PAGE}Chapter_`
const ADWD_EPILOGUE = `${ADWD_PAGE}Epilogue`
/* eslint-enable @typescript-eslint/no-unused-vars -- back on after the sixth stage's pages */

/** The sixth stage's notes, by character; its chronicle children fill it. */
export const GAME_OF_THRONES_STAGE_6_SOURCES = {}
