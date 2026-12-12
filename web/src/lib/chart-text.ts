// Text the server writes on charts (legend lines, marker labels, zone labels) is English. In
// Vietnamese it goes through this: a fixed line is looked up as is, a line with numbers in it
// matches one of the patterns below. Text with no translation (SC, BOS, EMA 21) stays as it is.
import type { ChartData } from "@/lib/api"
import { getLang, t } from "@/lib/i18n"
import { VI } from "@/locales/vi"

type Rule = [RegExp, (m: RegExpMatchArray) => string]

const RULES: Array<Rule> = [
  // legend lines with a number or a name in them (src/rinng/web/lenses.py)
  [
    /^zigzag (\d+%); 1–5 = best Elliott impulse by Fibonacci fit$/,
    (m) =>
      t("zigzag {pct}; 1–5 = best Elliott impulse by Fibonacci fit", {
        pct: m[1],
      }),
  ],
  [
    /^dashed BSL \/ SSL: nearest (\d+) untaken highs above \/ lows below$/,
    (m) =>
      t("dashed BSL / SSL: nearest {n} untaken highs above / lows below", {
        n: m[1],
      }),
  ],
  [
    /^pane (\d+): funding rate \(%\)$/,
    (m) => t("pane {n}: funding rate (%)", { n: m[1] }),
  ],
  [
    /^pane (\d+): open interest \((.+)\)$/,
    (m) => t("pane {n}: open interest ({asset})", { n: m[1], asset: m[2] }),
  ],
  [
    /^pane (\d+): long\/short account ratio$/,
    (m) => t("pane {n}: long/short account ratio", { n: m[1] }),
  ],
  [
    /^pane (\d+): CVD from taker buy volume$/,
    (m) => t("pane {n}: CVD from taker buy volume", { n: m[1] }),
  ],
  [
    /^projection for the next (\d+) candles: bands hold 50% \/ 80% \/ 90% of outcomes$/,
    (m) =>
      t(
        "projection for the next {n} candles: bands hold 50% / 80% / 90% of outcomes",
        { n: m[1] }
      ),
  ],
  [
    /^need more history to project \((\d+)\+ candles\)$/,
    (m) => t("need more history to project ({n}+ candles)", { n: m[1] }),
  ],
  // Elliott A-B-C markers: "C? exp. flat (50%)", "C zigzag (82%)"
  [
    /^([ABC]\??) (zigzag|flat|exp\. flat) \((\d+)%\)$/,
    (m) => `${m[1]} ${shape(m[2])} (${m[3]}%)`,
  ],
  // markers merged by the server: "SC ×4"
  [/^(.+) (×\d+)$/, (m) => `${chartText(m[1])} ${m[2]}`],
]

function shape(name: string): string {
  if (name === "zigzag") return t("zigzag (A-B-C)")
  if (name === "flat") return t("flat (A-B-C)")
  return t("expanded flat (A-B-C)")
}

// One server text in the current language.
export function chartText(text: string): string {
  if (getLang() !== "vi" || !text) return text
  if (text in VI) return VI[text]
  for (const [re, f] of RULES) {
    const m = text.match(re)
    if (m) return f(m)
  }
  return text
}

// The chart's legend, marker and zone labels in the current language.
export function localizeChart(d: ChartData): ChartData {
  if (getLang() !== "vi") return d
  return {
    ...d,
    legend: d.legend?.map(([c, label]) => [c, chartText(label)]),
    markers: d.markers?.map((m) => ({ ...m, text: chartText(m.text) })),
    zones: d.zones?.map((z) =>
      z.label ? { ...z, label: chartText(z.label) } : z
    ),
  }
}
