import { afterEach, describe, expect, it } from "vitest"
import { chartText, localizeChart } from "@/lib/chart-text"
import type { ChartData } from "@/lib/api"
import { setLang } from "@/lib/i18n"

// Every legend line the lenses wrote for BTC (src/rinng/web/lenses.py). When a lens changes its
// wording, this list and src/locales/vi/chart-text.ts change with it.
const LEGEND = [
  "HH/HL, bullish BOS/CHoCH, bullish OB/FVG",
  "LH/LL, bearish BOS/CHoCH, bearish OB/FVG",
  "dashed = CHoCH (trend change); faint zones = premium/discount",
  "BSL: buy-side liquidity above (old highs)",
  "SSL: sell-side liquidity below (old lows)",
  "EQH/EQL: equal highs/lows",
  "line ends = taken; arrow = sweep (taken, then closed back inside)",
  "taker buy volume",
  "taker sell volume",
  "POC; dotted = naked POC not yet touched",
  "D/P/b/DD label = profile shape; number below = delta (buy − sell)",
  "SC: selling climax; spring",
  "BC: buying climax; UT: upthrust",
  "trading range (Wyckoff)",
  "zigzag 5%; 1–5 = best Elliott impulse by Fibonacci fit",
  "A-B-C correction after the impulse; C? = not finished yet",
  "pane 1: funding rate (%)",
  "pane 2: open interest (BTC)",
  "pane 3: long/short account ratio",
  "pane 4: CVD from taker buy volume",
  "no funding/OI/long-short data for this range",
  "EMA 200; pane 1: RSI 14",
  "pane 2: MACD histogram; pane 3: delta per candle",
  "▲ LONG / ▼ SHORT boxes: entry zone, SL, TP1, TP2 from the plan below",
  "Wyckoff trading range; purple: zigzag, 1–5 Elliott; orange: A-B-C",
  "dashed BSL / SSL: nearest 2 untaken highs above / lows below",
  "projection for the next 42 candles: bands hold 50% / 80% / 90% of outcomes",
  "solid line = median path (not a direction call)",
  "dashed levels: probability price touches them within the projection window",
  "need more history to project (310+ candles)",
]

describe("chart text", () => {
  afterEach(() => setLang("en"))

  it("leaves English as the server wrote it", () => {
    setLang("en")
    for (const s of LEGEND) expect(chartText(s)).toBe(s)
    expect(chartText("C? exp. flat (50%)")).toBe("C? exp. flat (50%)")
  })

  it("translates every legend line into Vietnamese", () => {
    setLang("vi")
    const left = LEGEND.filter((s) => chartText(s) === s)
    expect(left).toEqual([])
    expect(chartText("pane 2: open interest (ETH)")).toBe(
      "khung phụ 2: open interest (ETH)"
    )
    expect(
      chartText("dashed BSL / SSL: nearest 2 untaken highs above / lows below")
    ).toBe("BSL / SSL nét đứt: 2 đỉnh trên / đáy dưới gần nhất chưa bị lấy")
  })

  it("names the Elliott correction and keeps letters, terms and counts", () => {
    setLang("vi")
    expect(chartText("C? exp. flat (50%)")).toBe("C? flat mở rộng (50%)")
    expect(chartText("C zigzag (82%)")).toBe("C zigzag (82%)")
    expect(chartText("C flat (61%)")).toBe("C flat (61%)")
    expect(chartText("sweep")).toBe("quét")
    expect(chartText("spring ×3")).toBe("spring ×3")
    for (const s of ["A", "B", "SC", "UT", "5 (97%)", "OB", ""])
      expect(chartText(s)).toBe(s)
  })

  it("localizes legend, markers and zone labels of a chart", () => {
    setLang("vi")
    const d = {
      candles: [],
      source: "live",
      legend: [["#f00", "taker buy volume"]],
      markers: [
        {
          time: 1,
          position: "belowBar",
          shape: "square",
          color: "#f80",
          text: "C? exp. flat (50%)",
        },
      ],
      zones: [{ t0: 1, t1: null, p0: 1, p1: 2, color: "#00f", label: "range" }],
    } satisfies ChartData
    const v = localizeChart(d)
    expect(v.legend?.[0][1]).toBe("khối lượng taker mua")
    expect(v.markers?.[0].text).toBe("C? flat mở rộng (50%)")
    expect(v.zones?.[0].label).toBe("biên độ")
    expect(d.markers[0].text).toBe("C? exp. flat (50%)")
  })
})
