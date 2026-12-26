import type { Action, Scenario } from './rules.ts'
export { limit } from './rules.ts'
export const id = 'grove'
export const name = 'Grove'
export const title = 'A Forest of Consequences'
export const unit = 'Season'
export const goal =
  'Keep a forest alive for twenty seasons. Balance water, soil and canopy through the final winter.'
export const help =
  '<h3>Five years in the wood</h3><p>Keep all three reserves above zero at the end of every season. Meet all three minimums after the last winter. Each bar shows your reserve and its final target.</p>\n <h3>One task each season</h3><p>A pond adds four Water and costs one Soil. Mulch adds four Soil and costs one Canopy. Planting adds four Canopy and costs one Water. Clover adds one of each two seasons later, before work. It is too late to sow in seasons 19 and 20.</p>\n <h3>Weather follows work</h3><p>Reserves cap at 12 after work. Then weather strikes. At eight or more, Canopy protects Water, Water protects Soil and Soil protects Canopy. Protection reduces a single loss by one. Frost always takes one from each. Show totals compares the reserves after weather in Water, Soil, Canopy order. Hide totals returns to the task costs.</p>'
export const lessons = [
  'Spread mulch. It costs one Canopy but the extra Soil softens today’s blight.',
  'Dig a pond before drought strikes. Tap Show totals to compare the reserves after weather.',
  'Plant saplings. Soil at eight or more protects your canopy against blight.',
  'Plant again to reach eight Canopy. That shields Water from drought immediately.',
  'Plant once more. Your Soil will soften the beetle attack, even at the canopy cap of 12.',
  'Dig a pond. The canopy saves one Water from the drought.',
  'Spread mulch before blight. We can afford to spend one Canopy.',
  'Dig again. Frost takes one of every reserve, regardless of protection.',
  'Bank more water. Eight Water will help the soil withstand today’s washout.',
  'Mulch now. Open Forecast to see why we need to prepare for three frosts.',
  'Plant before frost. A reserve reaching zero at the end of a season ends the run.',
  'Dig a pond. The last frost in this stretch leaves us plenty of water for planting.',
  'Plant to reach nine Canopy before drought. Check the reduced water loss.',
  'Dig again. Water caps at 12, but the pond protects Soil from the washout.',
  'Mulch to cover the coming losses. The final targets sit beside the current totals.',
  'Sow clover. It adds one to each reserve in season 18. Today you still face a washout.',
  'Sow again. The two crops will flower on consecutive turns.',
  'The first clover blooms before work. Spread mulch to reach eight Soil before the beetles arrive next season.',
  'Plant under the protection of fresh soil. It is too late for more clover.',
  'Plant through the last blight. All three bars must meet their winter targets.',
]
export const guide: Scenario = {
  start: [6, 5, 5],
  goal: [6, 5, 6],
  weather: [2, 0, 2, 0, 6, 0, 2, 3, 1, 3, 3, 3, 0, 1, 3, 1, 3, 3, 6, 2],
}
export const line: Action[] = [1, 0, 2, 2, 2, 0, 1, 0, 0, 1, 2, 0, 2, 0, 1, 3, 3, 1, 2, 2]
// Practice starts partway through a separate scenario.
export const practice: { scenario: Scenario; prefix: Action[]; hint: string }[] = [
  {
    scenario: {
      start: [7, 6, 7],
      goal: [6, 6, 8],
      weather: [1, 5, 6, 1, 3, 3, 3, 4, 0, 6, 0, 6, 4, 1, 0, 6, 0, 3, 1, 1],
    },
    prefix: [0, 1, 1, 1, 2, 2, 0, 2, 0, 1, 2, 0, 2, 0, 1, 3, 2, 3],
    hint: 'Two washouts remain. Read the closing targets before spending soil on a pond.',
  },
  {
    scenario: {
      start: [7, 6, 5],
      goal: [5, 8, 6],
      weather: [6, 3, 4, 3, 4, 0, 4, 2, 0, 0, 0, 1, 3, 1, 2, 3, 0, 6, 2, 0],
    },
    prefix: [1, 2, 2, 0, 0, 2, 0, 1, 0, 0, 0, 0, 1, 1, 1, 2],
    hint: 'Check the forecast for the last four seasons. Clover planted now blooms in two seasons.',
  },
]
// Keep these in order. Case numbers identify local saves and playtest records.
// prettier-ignore
export const cases: Scenario[] = [
  {"start":[6,5,5],"goal":[5,5,8],"weather":[3,0,3,0,3,5,1,3,3,5,1,2,1,3,5,4,0,1,4,1]},
  {"start":[6,7,7],"goal":[8,6,7],"weather":[3,6,3,5,0,5,0,3,0,3,6,3,2,2,0,3,0,4,3,2]},
  {"start":[7,6,6],"goal":[8,8,9],"weather":[6,0,4,2,0,1,0,0,0,5,0,6,1,2,2,2,0,1,3,1]},
  {"start":[7,5,5],"goal":[5,7,5],"weather":[2,3,1,3,3,0,3,3,6,1,6,3,3,6,3,2,3,4,1,1]},
  {"start":[5,7,6],"goal":[8,7,9],"weather":[1,1,6,0,3,1,0,6,5,4,5,0,1,1,0,1,2,0,0,0]},
  {"start":[7,5,5],"goal":[7,8,7],"weather":[3,1,0,1,2,0,2,0,0,3,0,4,4,4,3,3,4,0,0,0]},
  {"start":[7,6,6],"goal":[7,8,7],"weather":[3,3,2,2,6,0,6,0,2,3,5,3,0,2,6,3,0,0,6,2]},
  {"start":[7,6,6],"goal":[6,5,8],"weather":[1,4,3,3,5,5,4,2,2,4,4,3,0,3,0,1,3,6,2,3]},
  {"start":[6,7,5],"goal":[6,7,7],"weather":[0,5,0,4,5,1,4,5,5,0,1,1,4,1,4,5,6,5,1,4]},
  {"start":[6,5,7],"goal":[7,10,10],"weather":[6,0,1,1,1,1,5,5,0,6,0,6,0,1,5,0,0,0,1,0]},
  {"start":[6,5,6],"goal":[5,8,3],"weather":[4,5,3,5,3,3,5,0,4,3,4,2,1,5,6,6,3,0,2,2]},
  {"start":[6,6,6],"goal":[9,7,7],"weather":[6,3,2,5,4,6,3,5,1,0,1,4,2,2,1,6,2,6,4,0]},
  {"start":[5,5,5],"goal":[4,4,6],"weather":[6,6,0,6,0,5,4,1,3,0,5,6,1,5,0,0,2,0,0,5]},
  {"start":[7,7,7],"goal":[11,7,8],"weather":[2,1,6,5,3,3,4,2,0,6,6,6,3,2,0,6,0,1,5,2]},
  {"start":[5,6,6],"goal":[7,8,7],"weather":[3,6,2,1,1,3,2,4,6,5,1,4,0,3,4,5,4,1,2,2]},
  {"start":[5,5,5],"goal":[6,6,8],"weather":[0,2,5,6,3,4,1,1,0,0,3,0,1,2,2,5,4,0,4,4]},
  {"start":[7,6,7],"goal":[8,7,8],"weather":[5,2,5,5,3,2,4,2,4,4,0,6,4,5,0,5,5,4,4,2]},
  {"start":[5,5,6],"goal":[7,9,7],"weather":[5,6,1,1,2,6,3,6,5,2,0,2,4,1,2,0,6,2,4,6]},
  {"start":[6,5,6],"goal":[7,8,7],"weather":[4,2,4,4,0,4,2,1,5,1,0,6,1,3,2,6,4,3,5,6]},
  {"start":[5,7,7],"goal":[9,7,9],"weather":[5,0,4,5,5,0,2,1,4,2,6,0,4,5,0,2,3,4,6,0]},
  {"start":[6,6,7],"goal":[8,6,6],"weather":[5,6,6,6,5,6,1,6,5,1,5,1,3,5,0,6,0,5,0,5]},
  {"start":[5,7,7],"goal":[5,7,8],"weather":[4,3,5,3,6,3,3,6,0,1,3,4,5,5,5,0,4,4,6,4]},
  {"start":[6,5,7],"goal":[6,8,6],"weather":[6,4,1,6,2,3,5,3,6,3,4,2,0,2,5,3,3,1,6,6]},
  {"start":[6,7,7],"goal":[8,9,6],"weather":[2,5,5,3,6,4,1,1,6,3,6,5,3,5,5,6,4,2,4,6]},
  // Second chapter. Preserve the original save indices.
  {"start":[7,5,5],"goal":[9,9,9],"weather":[3,0,0,0,0,1,2,5,4,2,3,5,6,5,5,0,0,5,2,0]},
  {"start":[6,5,7],"goal":[9,9,7],"weather":[5,4,1,0,4,5,6,0,1,0,1,4,2,1,6,0,2,4,6,3]},
  {"start":[5,5,7],"goal":[9,10,5],"weather":[3,6,2,6,4,2,0,2,2,6,1,1,5,6,4,5,6,4,0,2]},
  {"start":[7,5,6],"goal":[8,10,6],"weather":[6,3,5,0,0,1,5,5,4,3,4,0,6,6,1,1,4,6,6,3]},
  {"start":[5,5,5],"goal":[6,10,6],"weather":[5,6,2,0,0,4,1,2,2,1,3,6,2,3,3,0,5,2,2,6]},
  {"start":[6,5,5],"goal":[11,10,6],"weather":[5,1,0,4,0,6,0,2,0,1,0,3,6,4,3,2,4,0,1,2]},
  {"start":[7,7,7],"goal":[12,10,5],"weather":[5,4,5,0,0,5,5,6,1,0,1,4,6,0,5,5,6,1,3,1]},
  {"start":[6,7,7],"goal":[7,9,8],"weather":[4,5,3,3,2,3,5,6,2,5,5,0,3,3,3,4,6,0,0,4]},
  {"start":[6,5,7],"goal":[5,11,9],"weather":[1,0,1,5,0,4,3,3,0,2,0,2,3,5,3,0,3,4,6,4]},
  {"start":[7,5,6],"goal":[12,9,6],"weather":[4,4,5,2,5,2,6,3,2,0,3,2,1,2,1,2,0,5,4,2]},
  {"start":[7,7,5],"goal":[7,10,9],"weather":[6,6,1,1,4,6,5,4,1,2,5,3,4,2,3,1,2,3,2,6]},
  {"start":[5,5,7],"goal":[7,9,10],"weather":[3,1,1,4,3,0,6,1,5,0,1,0,1,1,5,0,3,5,4,4]},
]
