// Status of a Wyckoff / Elliott plan setup at any price: the same rule as `_setup` in
// src/rinng/web/wyckoff_plan.py, so with the live price it says what the server will say if the
// candle closes there. Zone, stop and targets stay as computed on the last closed candle.
import type { PlanSetup, TradePlan } from "@/lib/api"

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

export type PlanShow = "long" | "short" | "both" | "off"

// The side drawn until the user picks one: the bias, or both sides when it says wait.
export function defaultShow(plan: TradePlan | null | undefined): PlanShow {
  if (!plan) return "off"
  return plan.bias === "wait" ? "both" : plan.bias
}

// Setups to draw: the chosen side(s); until a side is picked, setups already invalid or used
// up stay off the chart (the status chips still list them).
export function setupsToDraw(
  plan: TradePlan | null | undefined,
  show: PlanShow,
  picked: boolean
): Array<PlanSetup> {
  return (plan?.setups ?? []).filter(
    (x) =>
      (show === "both" || x.side === show) &&
      (picked || (x.status !== "invalid" && x.status !== "extended"))
  )
}
