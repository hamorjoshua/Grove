# Grove · First experiments

[Read the design brief](DESIGN.md)

## Vocabulary

These are proposed jobs across the pool, including roles beyond the six samples. A dash marks an open slot. The table distinguishes effects that merely remove something from those that spend it to get something else.

| Noun | Enters | Leaves | While present | Quantity matters | Spent on |
| --- | --- | --- | --- | --- | --- |
| Plot | Initial clearing | Plant | Sun corridor | Last vacancy | Plant |
| Tree | Seedling | Death leaves snag | Casts shade | Fruit capacity | — |
| Height | Top Graft | Pinch | Casts shadow | Shadow length | — |
| Shade | Height | Trim or turn sun | Shelters birds | Reach | — |
| Root | Adjacent planting | — | Moves water | Reachable trees | — |
| Water | Rain, cistern | Dusk | Keeps tree alive | Two-drop limit | Fruit |
| Fruit | Growth, birds | Pick or theft | Exposed crop | Basket value | Windfall |
| Nest | Woodpecker | — | Draws fruit | Theft order | — |
| Harvest | Windfall | — | Protected score | Final tally | — |

The network can only grow. Trace its use in water transfers before investing in separate root upgrades. Check whether preserving nest sites is worth a dry death.

## Six ways to mix factions

| Pair | Plan to try |
| --- | --- |
| Growers + Waterers | Keep a tall sunlit border wet. |
| Growers + Birders | Grow a wall of bird shelters beside rival fruit. |
| Growers + Pickers | Open a short sun window and bank the harvest. |
| Waterers + Birders | Feed a neighbor that your own shade can rob. |
| Waterers + Pickers | Empty a dry branch while watering the next crop. |
| Birders + Pickers | Bank stolen fruit before it can move again. |

## Questions before writing the engine

How do simultaneous nests choose among neighbors? Can snags hold unlimited fruit? Which side chooses the four starting plots? Test rotating the sun against a fixed orchard first.

## Test the defining restriction

Allow one action to clear any tree and all its contents, returning an empty plot. Keep the dusk limit. Measure intentional snags, root continuity, last-plot timing and whether clearing becomes a universal answer.

Compare openers across rotating sun patterns. Count games in which neither player wants the sixteenth plot, and how often the last four turns reverse the lead. Check for a dominant center opening.

## Trial protocol

**First deal** — Write down setup, ties, costs, exhaustion and all legal targets. Start with about twenty simple pieces, drawing from all four factions. Give the human and rival the same legal moves and observation rules. Keep unknown facts out of legal highlights and search inputs.

**Rivals** — Compare random play, immediate gain and two increasing search budgets. Sample hidden information consistent with the public history. Run an equal-budget match with the rival’s habit switched off. Measure latency separately on a phone.

**Matched trials** — For each version, pair all six faction combinations against each other and themselves. Start with ten independent seeds per pairing and swap seats for each seed. That gives 21 pairings × 10 seeds × 2 seats = 420 games per version. Replay identical deals across one-rule changes. Keep a fresh seed block for the final check.

**Decision quality** — Record the options offered, the chosen use, the best immediate alternative, lead changes, repeated actions, time to finish and recoveries from a deficit halfway through. Count each piece’s uses and nonuse. Record fuel use only where fuel exists. Compare longer searches within this game, including uncertainty across deals.

**Failure signals** — Investigate a pair outside 40–60% overall, a single use above 80%, or fuel use at 60% or more. Look for a piece in over half the winning sets, compare its base inclusion rate and rerun without it. Treat these as prompts to inspect matches. Report ties separately.

**Review** — Read at least one whole match and record where the decisions stopped changing. Log one change, reason, before and after, and whether it stayed. Keep failed changes. On a plain phone screen ask the player what was fun, what dragged and which missing fact would have changed a hard choice.

## Design log

| Version | Change | Reason | Evidence | Next |
| --- | --- | --- | --- | --- |
| 0 | Propose the rule “Every planting is permanent. Even a tree that dies keeps its square.” | Test whether the same piece changes value with the rival’s options. | Desk review only. No game trials yet. | Which empty square would you pay to leave empty for one more dusk? |
