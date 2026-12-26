import {
  type State,
  type Scenario,
  type Action,
  apply,
  legal,
  initial,
  limit,
  resources,
  duties,
  skies,
  seasons,
  climate,
} from './rules.ts'
import { button, box, stat, small, cap, option, between, table } from './ui.ts'

export const labels = {
  unitSuffix: '',
  journal: 'Field notes',
  reference: 'Forecast',
  win: 'A living forest',
}
export const extraRules = ''
const season = (t: number) => seasons[(t - 1) % 4] + ' ' + Math.ceil(t / 4)
export const progress = (s: State) => season(s.t) + ' · ' + s.t + ' / ' + limit
const actionName = (_: State, a: number) => duties[a]!
const cost = (w: number) => (w === 3 ? '−1 to all' : '−' + climate(w)[w % 4] + ' ' + resources[w % 4])
const forecast = (w: number) => skies[w] + ' · ' + cost(w)
const summary = (s: State, _: number, next: State) =>
  forecast(s.c.weather[s.t - 1]!) + ' → ' + next.stores.join(' / ')
const colors = ['#277ca2', '#ad6934', '#328351']
const stats = (s: State) =>
  box(
    box(resources.map((n, i) => stat(n, s.stores[i]!, 12, s.c.goal[i], colors[i])).join(''), 'stats') +
      small('Current / winter target · Stay above zero.'),
  )
const effects = ['+4 Water, −1 Soil', '+4 Soil, −1 Canopy', '+4 Canopy, −1 Water', '+1 to all in two seasons']
export function board(s: State, target?: Action, totals = false) {
  const w = s.c.weather[s.t - 1]!
  const protection =
    w === 3
      ? 'Frost ignores protection.'
      : resources[(w + 2) % 3] + ' at 8 saves one ' + resources[w % 4] + '.'
  const sprouts = s.seeds
    .map((t) => (t === s.t ? 'Clover blooms now (+1 each).' : 'Clover blooms next season.'))
    .join(' ')
  const today = box(
    '<h3>' + forecast(w) + '</h3>' + small(protection) + (sprouts ? small(sprouts) : ''),
    'callout',
  )
  return (
    stats(s) +
    box(
      '<span>Now</span><span>+1 season</span><span>+2 seasons</span>' +
        [0, 1, 2]
          .map((offset) => {
            const t = s.t + offset
            const weather = s.c.weather[t - 1]
            if (weather === undefined) return '<b>—</b>'
            return (
              '<b>' +
              skies[weather] +
              (s.seeds.includes(t) ? '<i class="token t3" aria-label="Clover" role="img"></i>' : '') +
              '</b>'
            )
          })
          .join(''),
      'skyline',
    ) +
    today +
    between(
      cap(totals ? 'After weather' : 'Choose a task'),
      button('totals', totals ? 'Hide totals' : 'Show totals', '', 'toggle'),
    ) +
    box(
      duties
        .map((d, a) => {
          const off = !legal(s).includes(a),
            next = off || !totals ? undefined : apply(s, a)
          const bars = next
            ? box(
                next.stores.map((x, i) => '<b style="color:' + colors[i] + '">' + x + '</b>').join(''),
                'projection',
              )
            : ''
          return option(
            a,
            '<i aria-hidden="true" class="token t' +
              a +
              '"></i><strong>' +
              d +
              '</strong>' +
              small(off ? 'Too late to flower' : effects[a]!) +
              bars,
            target,
            off,
            'pick',
          )
        })
        .join(''),
      'grid',
    ) +
    (totals ? box('Water · Soil · Canopy', 'legend') : '')
  )
}
export function reference(s: State) {
  return (
    '<p>Losses before protection. When a reserve reaches eight after work, it protects the next reserve in the cycle.</p>' +
    small('Canopy → Water → Soil → Canopy') +
    table(
      ['Year', 'Season', 'Weather'],
      s.c.weather.map((w, i) => [1 + Math.floor(i / 4), seasons[i % 4]!, forecast(w)]),
      s.t - 1,
    )
  )
}
export function result(s: State) {
  const dead = resources.filter((_, i) => s.stores[i]! <= 0)
  const need = resources.filter((_, i) => s.stores[i]! < s.c.goal[i]!)
  return {
    reason:
      s.status === 'won'
        ? 'The forest has made it through five winters. Every reserve is ready for spring.'
        : dead.length
          ? season(s.t) + ' depleted ' + dead.join(' and ') + '. Keep each reserve above zero.'
          : 'You survived, but missed the winter target for ' + need.join(' and ') + '.',
    details: stats(s),
  }
}

export function history(c: Scenario, path: Action[]) {
  let s = initial(c)
  const rows = path.map((a) => {
    const next = apply(s, a)
    const entry = box(
      between(cap(progress(s)), '<b>' + actionName(s, a) + '</b>') + small(summary(s, a, next)),
    )
    s = next
    return entry
  })
  return rows.reverse().join('')
}
