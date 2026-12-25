// The relationship cards on a character's page and how long each stays there,
// per medium: a snapshot is the whole page, so a card holds until the owner's
// next snapshot, or longer when that snapshot repeats it. For writing and
// reviewing relationships; it changes nothing:
//   npm run --silent archive:cards -- --series game-of-thrones tormund val
// One Piece is the series when `--series` is left out.
import process from 'node:process'
import { parseArgs } from 'node:util'

import { importArchive, seriesFrom } from './archive-loader.mjs'
import { isMain } from './is-main.mjs'

/**
 * The series and the owners of one listing.
 * @param {string[]} args The command line after the script.
 * @returns {{ owners: string[], series: string[] }} The owner ids, and the `--series` flag as `seriesFrom` reads it.
 */
export function cardArgs(args) {
  const { positionals, values } = parseArgs({
    args,
    allowPositionals: true,
    options: { series: { type: 'string' } },
  })
  if (positionals.length === 0) {
    throw new Error(
      'Usage: archive:cards -- [--series <slug>] <owner id>... (--series is one-piece by default)',
    )
  }

  return {
    owners: positionals,
    series: values.series === undefined ? [] : ['--series', values.series],
  }
}

/**
 * One owner's cards in one medium, as text.
 * @param {string} heading The owner and the medium.
 * @param {import('../src/test/cardRanges.ts').CardRange[]} ranges The cards, from `cardRanges`.
 * @returns {string} The heading, then three lines per card, newline included.
 */
export function cardLines(heading, ranges) {
  const lines = ranges.flatMap(({ card, carried, from, through }) => {
    const into =
      carried.length === 0 ? '' : ` (carried into ${carried.join(', ')})`

    return [
      `  ${from}-${through} ${card.character}${into}`,
      `    en ${card.type.en} · ${card.summary.en}`,
      `    it ${card.type.it} · ${card.summary.it}`,
    ]
  })

  return `${[heading, ...(lines.length === 0 ? ['  no cards'] : lines)].join('\n')}\n`
}

/**
 * The whole listing, each owner's show cards before the book cards.
 * @param {string[]} args The command line after the script.
 * @returns {Promise<string>} The text to print.
 */
async function listing(args) {
  const { owners, series } = cardArgs(args)
  const { archive } = await seriesFrom(series)
  const { cardRanges } = await importArchive('test/cardRanges.ts')

  return owners
    .flatMap((owner) => [
      cardLines(`${owner}, episodes`, cardRanges(archive, owner, 'episode')),
      cardLines(`${owner}, chapters`, cardRanges(archive, owner, 'chapter')),
    ])
    .join('')
}

if (isMain(import.meta)) {
  try {
    process.stdout.write(await listing(process.argv.slice(2)))
  } catch (error) {
    // A wrong flag, slug or owner is a command to fix.
    console.error(error.message)
    process.exitCode = 2
  }
}
