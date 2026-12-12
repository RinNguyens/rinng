import { describe, expect, it } from "vitest"
import type { PlanSetup } from "@/lib/api"
import { setupStatus } from "@/lib/plan"

const setup = (side: "long" | "short"): PlanSetup =>
  side === "long"
    ? {
        side,
        kind: "fib",
        basis: "",
        zone: [95, 97],
        entry: 96,
        stop: 90,
        tp1: 110,
        tp2: 115,
        rr1: 14 / 6,
        rr2: 19 / 6,
        risk_pct: 6 / 96,
        status: "wait",
        dist: null,
      }
    : {
        side,
        kind: "fib",
        basis: "",
        zone: [103, 105],
        entry: 104,
        stop: 110,
        tp1: 90,
        tp2: 85,
        rr1: 14 / 6,
        rr2: 19 / 6,
        risk_pct: 6 / 104,
        status: "wait",
        dist: null,
      }

describe("setupStatus (mirrors wyckoff_plan._setup)", () => {
  it("long", () => {
    const s = setup("long")
    expect(setupStatus(s, 100)).toEqual({ status: "wait", dist: -0.03 })
    expect(setupStatus(s, 96).status).toBe("in_zone")
    expect(setupStatus(s, 93)).toEqual({
      status: "past_zone",
      dist: (95 - 93) / 93,
    })
    expect(setupStatus(s, 90).status).toBe("invalid")
    expect(setupStatus(s, 111).status).toBe("extended")
  })

  it("short", () => {
    const s = setup("short")
    expect(setupStatus(s, 100)).toEqual({ status: "wait", dist: 0.03 })
    expect(setupStatus(s, 104).status).toBe("in_zone")
    expect(setupStatus(s, 107).status).toBe("past_zone")
    expect(setupStatus(s, 110).status).toBe("invalid")
    expect(setupStatus(s, 89).status).toBe("extended")
  })
})
