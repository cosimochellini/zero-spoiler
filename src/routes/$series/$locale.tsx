import { createFileRoute, notFound, Outlet } from '@tanstack/react-router'
import { type ReactElement, useCallback, useEffect } from 'react'

import { isLocale, type Locale } from '~/i18n/locales'
import { translatorFor } from '~/i18n/translate'
import { isMissing } from '~/lib/missing'
import { readAt, readPlain } from '~/lib/plain'
import { type SagaTable, SagaTableContext } from '~/lib/progress/sagaLabel'
import { DrawingsContext } from '~/lib/view/drawings'
import { LocaleShell } from '~/routes/-LocaleShell'
import {
  keepSeriesCopy,
  keepSeriesDescription,
  remembered,
  seriesCopy,
} from '~/routes/-series'
import { loadDrawings, loadSagaLabels } from '~/server/api'

/** The archive shell, after the series and language have both been validated. */
export const Route = createFileRoute('/$series/$locale')({
  params: { parse: ({ locale }) => (isLocale(locale) ? { locale } : false) },
  // The shared copy of the language is the root's to load, for every address.
  beforeLoad: async ({ params, context }) => {
    if (!isLocale(params.locale)) {
      throw notFound()
    }
    return {
      locale: params.locale,
      copy: await seriesCopy(context.series.slug, params.locale),
    }
  },
  head: ({ match, matches, params }) => {
    // A 404 is titled by the root, as a missing page.
    if (!isLocale(params.locale) || isMissing(matches)) {
      return {}
    }
    const { copy, locale } = match.context
    const t = translatorFor(locale, copy)
    return {
      meta: [
        { title: t('site.title') },
        { name: 'description', content: t('site.description') },
      ],
    }
  },
  component: SeriesLayout,
})

const sagaTables = new Map<string, Promise<SagaTable>>()

/** The public saga labels of a series, per language. */
async function sagaTableIn(series: string, locale: Locale): Promise<SagaTable> {
  return remembered(sagaTables, `${series}:${locale}`, async () =>
    loadSagaLabels({ data: { series, locale } }),
  )
}

function SeriesLayout(): ReactElement {
  const { series, locale, copy } = Route.useRouteContext()
  // What the page was served with, kept for the client's own navigations.
  // eslint-disable-next-line no-restricted-syntax -- seeds the client's module caches with what the page was served, after hydration and never on the server
  useEffect(() => {
    keepSeriesDescription(series)
    keepSeriesCopy(copy, locale)
  }, [series, copy, locale])
  const loadSagas = useCallback(
    async (language: Locale) => sagaTableIn(series.slug, language),
    [series.slug],
  )
  const loadStrokes = useCallback(
    async (ids: string[], language: Locale) => {
      const answer = await loadDrawings({
        data: { series: series.slug, ids, locale: language },
      })
      return { at: readAt(answer), strokes: await readPlain(answer) }
    },
    [series.slug],
  )
  return (
    <SagaTableContext value={loadSagas}>
      <DrawingsContext value={loadStrokes}>
        <LocaleShell
          copy={copy}
          locale={locale}
          series
        >
          <Outlet />
        </LocaleShell>
      </DrawingsContext>
    </SagaTableContext>
  )
}
