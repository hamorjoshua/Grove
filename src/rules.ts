export type Action = number
export type Status = 'live' | 'won' | 'lost'

export const limit = 20
export type Stores = [number, number, number]
export type Scenario = { start: Stores; goal: Stores; weather: number[] }
export type State = { c: Scenario; t: number; stores: Stores; seeds: number[]; status: Status }

export const resources = ['Water', 'Soil', 'Canopy']
export const duties = ['Dig a pond', 'Spread mulch', 'Plant saplings', 'Sow clover']
export const skies = ['Drought', 'Washout', 'Blight', 'Frost', 'Dry wind', 'Landslide', 'Beetles']
export const seasons = ['Spring', 'Summer', 'Autumn', 'Winter']
export const climate = (w: number): Stores => {
  const cost: Stores = [0, 0, 0]
  if (w === 3) return [1, 1, 1]
  cost[w % 4] = w > 3 ? 4 : 3
  return cost
}
export function initial(c: Scenario): State {
  return { c, t: 1, stores: [...c.start], seeds: [], status: 'live' }
}
export const legal = (s: State) => (s.status !== 'live' ? [] : s.t <= 18 ? [0, 1, 2, 3] : [0, 1, 2])
export const shortfall = (s: State) => s.stores.some((x, i) => x < s.c.goal[i]!)
export function apply(s: State, a: Action): State {
  if (!legal(s).includes(a)) throw Error('Illegal action')
  const stores: Stores = [...s.stores]
  const seeds = s.seeds.filter((t) => t > s.t)
  // Old clover flowers before today's work. Check resilience before taking damage.
  if (s.seeds.includes(s.t)) for (let i = 0; i < 3; i++) stores[i]! += 1
  if (a === 3) seeds.push(s.t + 2)
  else {
    stores[a]! += 4
    stores[(a + 1) % 3]!--
  }
  const costs = climate(s.c.weather[s.t - 1]!)
  for (let i = 0; i < 3; i++) stores[i] = Math.min(12, stores[i]!)
  const protectedBy = stores.map((_, i) => stores[(i + 2) % 3]! >= 8)
  costs.forEach((cost, i) => (stores[i]! -= cost >= 3 && protectedBy[i] ? cost - 1 : cost))
  const next: State = { ...s, stores, seeds }
  if (stores.some((n) => n < 1)) next.status = 'lost'
  else if (s.t === limit) next.status = shortfall(next) ? 'lost' : 'won'
  else next.t++
  return next
}
