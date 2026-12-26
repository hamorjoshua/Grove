# Grove

A Forest of Consequences

Keep a forest alive for twenty seasons. Balance water, soil and canopy through the final winter.

## Playing

### Five years in the wood

Keep all three reserves above zero at the end of every season. Meet all three minimums after the last winter. Each bar shows your reserve and its final target.

### One task each season

A pond adds four Water and costs one Soil. Mulch adds four Soil and costs one Canopy. Planting adds four Canopy and costs one Water. Clover adds one of each two seasons later, before work. It is too late to sow in seasons 19 and 20.

### Weather follows work

Reserves cap at 12 after work. Then weather strikes. At eight or more, Canopy protects Water, Water protects Soil and Soil protects Canopy. Protection reduces a single loss by one. Frost always takes one from each. Use Show totals to see the reserves after weather.

Start with **Guided game** for a complete worked example. **Practice endings** gives you two shorter positions with undo. **Choose a case** opens 36 challenges with separate saves. Challenge moves commit immediately and cannot be undone. Retrying keeps earlier wins.

The game records progress under `grove:edition-v` in the current browser. If storage is blocked, progress lasts for the open tab. **Playtest record** exports up to 100 ended or restarted attempts as Edition V JSON, including any optional ratings. Guided and practice games stay out of the export. Nothing is sent to a server.

## Old Growth

Three seasons are visible at a glance. Clover sprouts mark the seasons when your seeds will bloom. **Show totals** reveals the projected end of this season in Water, Soil, Canopy order. **Hide totals** returns to costs and weather. The setting lasts until the page is reloaded.

The casebook recommends twelve introductory cases, then twelve new challenges numbered 25–36. **More cases** keeps the rest of the original puzzles. Existing challenge numbers, saved moves, ratings and wins carry forward.

[Balance trials and reproduction instructions](audit/README.md) include solutions. To share a first playtest, send only the game.

## Running it

Node 22.18 or newer.

| Command | What it does |
| --- | --- |
| `npm ci` | Installs what the build needs |
| `npm run dev` | Serves the game while it is being worked on, without the offline parts |
| `npm test` | Runs the tests |
| `npm run build` | Checks the types and builds into `dist/` |
| `npm run preview` | Serves that build, offline parts included |

Anything merged into `main` is tested, built and published at <https://hamorjoshua.github.io/Grove/>.

## Checking a build

1. Serve the production build with `npm run preview` and open it on localhost. Service workers also work over HTTPS. Wait for the first installation.
2. Start the guide, reload partway through and complete it. Try undo in practice. A practice win should leave the challenge count unchanged.
