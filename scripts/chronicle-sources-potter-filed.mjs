/**
 * The sources keyed by character id, then by the story's `episode:chapter`,
 * where the chapter counts on from book 1.
 * @param {Record<string, string>} filed each scene's `episode:chapter`, then
 *   the ids that file it, separated by spaces
 * @param {Record<string, { source: string, note: string }>} scenes the page
 *   behind each scene
 * @returns {Record<string, Record<string, { source: string, note: string }>>}
 *   the sources, by character, then by date
 */
export function filedSources(filed, scenes) {
  const sources = {}
  for (const [scene, place] of Object.entries(filed)) {
    const [key, ...owners] = place.split(' ')
    for (const owner of owners) {
      sources[owner] ??= {}
      sources[owner][key] = scenes[scene]
    }
  }
  return sources
}
