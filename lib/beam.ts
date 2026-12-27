/** A simply supported beam: held up at both ends, with one point load. */
export const SPAN = 6 // m
export const LOAD = 40 // kN

/** Sag at x for a load at a, both from 0 to 1 along the span. Returns 1 at midspan with the load at midspan. */
export function sag(x: number, a: number): number {
  const [from, load] = x <= a ? [x, 1 - a] : [1 - x, a]
  return 8 * load * from * (1 - load * load - from * from)
}

export function forces(a: number) {
  return { left: LOAD * (1 - a), right: LOAD * a, moment: LOAD * SPAN * a * (1 - a) }
}
