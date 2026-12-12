// Status of a Wyckoff / Elliott plan setup at any price: the same rule as `_setup` in
// src/rinng/web/wyckoff_plan.py, so with the live price it says what the server will say if the
// candle closes there. Zone, stop and targets stay as computed on the last closed candle.
import type { PlanSetup } from "@/lib/api"

export type SetupStatus = Pick<PlanSetup, "status" | "dist">

export function setupStatus(s: PlanSetup, price: number): SetupStatus {
  const long = s.side === "long"
  const sign = long ? 1 : -1
  const [lo, hi] = s.zone
  if (sign * (price - s.stop) <= 0) return { status: "invalid", dist: null }
  if (lo <= price && price <= hi) return { status: "in_zone", dist: 0 }
  const far = long ? hi : lo
  const near = long ? lo : hi
  if (sign * (price - s.tp1) >= 0)
    return { status: "extended", dist: (far - price) / price }
  if (sign * (price - far) > 0)
    return { status: "wait", dist: (far - price) / price }
  return { status: "past_zone", dist: (near - price) / price }
}
