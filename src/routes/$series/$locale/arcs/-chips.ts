import { type SpanOptions, spanWords } from '~/components/arcSpan'
import type { Translate } from '~/i18n/types'
import type { ArcView } from '~/lib/view/arcs'
import type { StageChip } from '~/routes/$series/$locale/-stage'

/**
 * The chips under an open arc's name: its saga in the accent ink, then where
 * it runs. A saga that is the arc alone under its own name is left out, as on
 * the index (#2001), and the span takes the accent.
 */
export function arcChips(
  t: Translate,
  record: ArcView,
  options: SpanOptions,
): StageChip[] {
  const chips: StageChip[] =
    record.saga === null ? [] : [{ accent: true, label: record.saga }]
  if (record.span !== undefined) {
    const { label, value } = spanWords(t, record.span, options)
    chips.push({
      ...(chips.length === 0 && { accent: true }),
      label: `${label} ${value}`,
    })
  }
  return chips
}
