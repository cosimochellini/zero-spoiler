/**
 * The top of a record's page that sets one drawing under the lights: a
 * devil fruit's, a Nen ability's, an arc's; and `Band`, each band under it.
 * A sibling of the route modules; the leading `-` keeps the file out of the
 * generated route tree.
 */
import * as stylex from '@stylexjs/stylex'
import type { ReactElement, ReactNode } from 'react'

import { tintOf } from '~/components/drawing'
import { OpenArt } from '~/components/FruitArt'
import { FruitFrame } from '~/components/FruitFrame'
import { useStageVeil } from '~/components/useStageVeil'
import type { RecordView, Slot } from '~/lib/view/records'
import { morphPart } from '~/styles/morph'

import { dossierStyles, stageStyles } from './-record.parts.styles'

/** The record whose drawing glows. */
export interface GlowingArtProps {
  record: RecordView
}

/**
 * A drawing that does not travel, glowing in its own tint: a stage's art
 * for a record whose page no tile morphs into (a Nen ability, an arc).
 */
export function GlowingArt({ record }: GlowingArtProps): ReactElement {
  return (
    <div {...stylex.props(stageStyles.glow(tintOf(record.visual.tint)))}>
      <OpenArt
        always={false}
        glow
        morph={false}
        record={record}
      />
    </div>
  )
}

/** One chip under the name; `accent` sets it in the accent ink. */
export interface StageChip {
  accent?: boolean
  label: string
}

/** What a record's stage is told: its record, and its words. */
export interface RecordStageProps<T extends RecordView> {
  /** The open record's drawing, in its frame. */
  art: (record: T) => ReactNode
  /** The chips under an open record's name, in order. */
  chips: (record: T) => StageChip[]
  /** What the stage says under fog: a name that names nothing, and a line. */
  fogged: { description: string; name: string }
  /** The kind, printed outside the veil. */
  kind: string
  /** The open record's longer entry, under the sentence, if it has one. */
  log?: string | undefined
  /** Names the open record's name for the move from its tile (a fruit's). */
  morph?: 'fruit'
  /** The threshold, printed outside the veil: the page's promise. */
  opensAt: string
  peek: (handle: string) => Promise<T>
  slot: Slot<T>
}

/**
 * The stage: the drawing large, then the meta line, the name at display
 * size, its chips and the sentence.
 *
 * The meta line sits outside the veil on purpose: "a devil fruit, episode
 * 462" is the promise the page makes to a reader who has not got there yet.
 * Under fog the rest is behind one curtain and the frame is empty.
 */
export function RecordStage<T extends RecordView & { summary: string }>({
  art,
  chips,
  fogged,
  kind,
  log,
  morph,
  opensAt,
  peek,
  slot,
}: RecordStageProps<T>): ReactElement {
  const veil = useStageVeil(slot, peek)

  return (
    <section {...stylex.props(stageStyles.stage, veil.stage)}>
      <div {...stylex.props(stageStyles.drawing)}>
        {veil.drawing(<FruitFrame />, art)}
      </div>

      <div {...stylex.props(stageStyles.words)}>
        <p {...stylex.props(stageStyles.meta)}>
          <span {...stylex.props(stageStyles.kind)}>{kind}</span>
          <span {...stylex.props(stageStyles.episode)}>{opensAt}</span>
        </p>

        {veil.words(
          <>
            <h1 {...stylex.props(stageStyles.name)}>{fogged.name}</h1>
            <p {...stylex.props(stageStyles.summary)}>{fogged.description}</p>
          </>,
          (record) => {
            return (
              <StageWords
                chips={chips(record)}
                log={log}
                morph={morph}
                record={record}
              />
            )
          },
        )}
      </div>
    </section>
  )
}

/** An open record, its chips, its log, and the morph that names its name. */
interface StageWordsProps {
  chips: StageChip[]
  log: string | undefined
  morph: 'fruit' | undefined
  record: RecordView & { summary: string }
}

/**
 * An open record's name, its chips, its sentence and its log, set as a
 * character's or a place's log is.
 */
function StageWords({
  chips,
  log,
  morph,
  record,
}: StageWordsProps): ReactElement {
  return (
    <>
      <h1
        {...stylex.props(
          stageStyles.name,
          morph !== undefined && morphPart(morph, record.id, 'name'),
        )}
      >
        {record.name}
      </h1>
      {chips.length === 0 ? null : (
        <ul {...stylex.props(stageStyles.chips)}>
          {chips.map((chip) => {
            return (
              <li
                key={chip.label}
                {...stylex.props(
                  stageStyles.chip,
                  chip.accent === true && stageStyles.sagaChip,
                )}
              >
                {chip.label}
              </li>
            )
          })}
        </ul>
      )}
      <p {...stylex.props(stageStyles.summary)}>{record.summary}</p>
      {log === undefined ? null : (
        <p {...stylex.props(dossierStyles.entry)}>{log}</p>
      )}
    </>
  )
}

/** What a band holds, its anchor, its title and its lede. */
export interface BandProps {
  children: ReactNode
  id: string
  lede: string
  title: string
}

/** A band under the stage: its heading, its lede and a hairline over both. */
export function Band({ children, id, lede, title }: BandProps): ReactElement {
  return (
    <section
      aria-labelledby={id}
      {...stylex.props(stageStyles.band)}
    >
      <div {...stylex.props(stageStyles.bandHead)}>
        <h2
          id={id}
          {...stylex.props(stageStyles.sectionTitle)}
        >
          {title}
        </h2>
        <p {...stylex.props(stageStyles.lede)}>{lede}</p>
      </div>
      {children}
    </section>
  )
}
