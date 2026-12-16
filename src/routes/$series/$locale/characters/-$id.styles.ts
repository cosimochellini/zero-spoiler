/**
 * The one declaration only a character's page draws with: the role under the
 * name. The rest of the dossier is every record's (`../-record.parts.styles`).
 * The leading `-` keeps the file out of the generated route tree.
 */
import * as stylex from '@stylexjs/stylex'

import { color, leading, text } from '~/styles/tokens.stylex'

/** The character page's own sheet. */
export const styles = stylex.create({
  role: {
    color: color.ink2,
    fontSize: text.xl,
    fontWeight: 600,
    letterSpacing: '-0.01em',
    lineHeight: leading.heading,
  },
})
