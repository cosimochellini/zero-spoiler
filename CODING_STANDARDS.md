# Coding standards

Use existing patterns and the smallest complete change. Mechanical rules live in
the compiler, ESLint, Prettier, tests and quality gates (`npm run check`).

## Review rules

- Preserve the [spoiler contract](docs/architecture.md#spoiler-contract): hidden
  content stays server-side, including ids, drawings, search terms and metadata.
- Read owner decisions in the issue/PR before reporting a defect. A deferred
  epic child is not missing work. Report new correctness or spoiler bugs on
  impact.
- Keep docs, counts and PR claims consistent with the actual change.
- A fix that corrects a fact in a story or card covers its siblings: another
  owner's story or a relationship card at the same chapter or episode that still
  tells the corrected claim is a finding at the severity of the corrected error
  (the scale in `.claude/agents/chronicle-verifier.md`, Checks).
- A spoiler test checks against **pins**: a table written in the test, one row
  per record or stage, with the episode, chapter and medium it opens at.
  - The expected gate, medium and drawing come from the pins. Report a P2 when a
    test reads them from the data under test (`REDRAWINGS`, a record's `source`
    or `revealedAt*`, relationships, chronicle stories), works them out with the
    engine's own rule (`gateOf`), or picks its rows by reading the data. Such a
    test agrees with any mistake in the data: a stage that loses its `source`
    leaks to the other medium and the suite stays green.
  - A pin comes from the scene, citing its chapter and page or its episode, or
    from a snapshot of the data checked against another independent table or the
    wiki.
  - A sweep over every record that reads the data's gates checks the engine. It
    stands when pins for those records sit beside it
    (`relationshipBoundaries.test.ts`).
  - A table lists every stage or record it covers, and fails when the data holds
    one it does not list.
  - For the helpers that turn pins into bookmarks and drawings, see
    `src/test/gates.ts`.
- Preserve accessible keyboard interaction, focus, covered-content semantics and
  theme contrast when changing UI.

## Only when relevant

- **User-facing copy and README:** follow
  [tone-of-voice](.claude/skills/tone-of-voice/SKILL.md).
- **Drawings:** follow [line-drawings](.claude/skills/line-drawings/SKILL.md)
  and its file for the series. A C grade (unrecognisable, invented, a full face
  or lettering, a reveal before its stage), a wrong episode/chapter pair, a
  missing required stage, a regression and an untested house-style break are
  defects. A true, recognisable B is P3 at most, and the PR says it is a B.
- **Archive text, research or artwork:** follow
  [Sources and rights](CONTRIBUTING.md#sources-and-rights).

## Stories and cards dated in two media

Game of Thrones stories and relationship cards are defects when:

- after a death or a change of role, the text keeps the present ("Hand", "Robert
  wants her dead") where the past belongs ("was", "the late king");
- a story or card dated in both media tells a fact only one medium tells, or
  tells differently (actor, order, wording); split it by medium;
- a card's type disagrees with its text;
- the Italian leaves a "gli" or "che" open to two people instead of naming the
  person, or changes a record name's capitals.
