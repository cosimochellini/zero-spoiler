import type { Dated, LocalizedText, Story } from '~/data/types'

/**
 * Where a story sits: the episode, then the site chapter. A third value keys
 * the scene when several chronicles tell it under different titles
 * (`Story.event`, #2472).
 */
export type At = [episode: number, chapter: number, event?: string]

/** A story's text, with its scene's key when it has one. */
function storyOf(
  title: LocalizedText,
  body: LocalizedText,
  event: string | undefined,
): Story {
  return event === undefined ? { title, body } : { event, title, body }
}

/**
 * A story both media tell the same way: the episode and the chapter each
 * complete it, and both vouch for the pair.
 */
export function inBoth(
  [episode, chapter, event]: At,
  title: LocalizedText,
  body: LocalizedText,
): Dated<Story> {
  return { episode, chapter, value: storyOf(title, body, event) }
}

/** A story one medium alone tells, or tells its own way. */
function toldBy(
  source: 'chapter' | 'episode',
  [episode, chapter, event]: At,
  { body, title }: Pick<Story, 'body' | 'title'>,
): Dated<Story> {
  return { episode, chapter, source, value: storyOf(title, body, event) }
}

/** A story the show alone tells, or tells its own way; the chapter only orders it. */
export function onScreen(
  at: At,
  title: LocalizedText,
  body: LocalizedText,
): Dated<Story> {
  return toldBy('episode', at, { title, body })
}

/** A story the books alone tell, or tell their own way; the episode only orders it. */
export function inBooks(
  at: At,
  title: LocalizedText,
  body: LocalizedText,
): Dated<Story> {
  return toldBy('chapter', at, { title, body })
}
