# Planning (archive)

Planning from before the project moved to the flow process. New planning goes
in `docs/roadmap.md`, `docs/releases/` and `specs/NNN-<feature>/`.

- `drafts/`: the original breakdown (initiatives, epics, design, stories,
  tasks and the review). The open `initiative`, `epic`, `story` and `task`
  issues came from it, and some code comments point to `drafts/design.md`.
  Frozen: don't update it.
- `trace.json`, `last-sync.txt`: which spec section each of those issues came
  from, as of the last sync. Frozen too.
- `coffee-origins.json`, `seed-catalog.md`: reference data the app still
  uses (`src/domain/origin.ts`, the seed catalogs). These stay current.
