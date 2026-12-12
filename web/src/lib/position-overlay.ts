// Draws the Wyckoff / Elliott plan's setups as position boxes in the empty space right of the
// last candle: reward (entry → TP2, green) and risk (entry → SL, red) areas, the entry zone,
// one labelled line per level, and the same levels as tags on the price axis.
import type {
  IChartApi,
  ISeriesApi,
  ISeriesPrimitive,
  IPrimitivePaneRenderer,
  IPrimitivePaneView,
  ISeriesPrimitiveAxisView,
  Logical,
  SeriesAttachedParameter,
  SeriesType,
  Time,
} from "lightweight-charts"
import type { PlanSetup } from "./api"
import { t } from "@/lib/i18n"

type Target = {
  useMediaCoordinateSpace: <T>(
    f: (s: {
      context: CanvasRenderingContext2D
      mediaSize: { width: number; height: number }
    }) => T
  ) => T
}

const GREEN = "38,166,154"
const RED = "239,83,80"
const ENTRY = "226,232,240"
const BOX_MIN = 150 // px; boxes overlap the last candles when the chart has no room on the right
const BOX_MAX = 230
const GAP = 6
const LABEL_H = 15
const FONT = "10.5px 'Geist Mono Variable', ui-monospace, monospace"

export const fmtPrice = (v: number) =>
  v.toLocaleString("en-US", {
    maximumFractionDigits: v >= 100 ? 1 : v >= 1 ? 4 : 6,
  })

const pct = (v: number) =>
  `${v >= 0 ? "+" : "−"}${Math.abs(v * 100).toFixed(1)}%`

type Row = {
  price: number
  color: string
  text: string
  strong?: boolean
  dash?: boolean
}

function rows(s: PlanSetup): Array<Row> {
  const move = (p: number) => pct((p - s.entry) / s.entry)
  return [
    {
      price: s.tp2,
      color: GREEN,
      text: `TP2 ${fmtPrice(s.tp2)}  ${move(s.tp2)}  ${s.rr2.toFixed(1)}R`,
      strong: true,
    },
    {
      price: s.tp1,
      color: GREEN,
      text: `TP1 ${fmtPrice(s.tp1)}  ${move(s.tp1)}  ${s.rr1.toFixed(1)}R`,
      dash: true,
    },
    {
      price: s.entry,
      color: ENTRY,
      text: t("ENTRY {lo} – {hi}", {
        lo: fmtPrice(s.zone[0]),
        hi: fmtPrice(s.zone[1]),
      }),
      strong: true,
    },
    {
      price: s.stop,
      color: RED,
      text: `SL ${fmtPrice(s.stop)}  ${move(s.stop)}`,
      strong: true,
    },
  ]
}

export class PositionOverlay implements ISeriesPrimitive<Time> {
  private setups: Array<PlanSetup> = []
  private chart: IChartApi | null = null
  private series: ISeriesApi<SeriesType> | null = null
  private request: (() => void) | null = null
  private readonly views: Array<IPrimitivePaneView>

  constructor(private lastIndex: number) {
    const top: IPrimitivePaneRenderer = {
      draw: (target) => this.draw(target),
    }
    this.views = [{ zOrder: () => "top", renderer: () => top }]
  }

  set(setups: Array<PlanSetup>) {
    this.setups = setups
    this.request?.()
  }

  // Logical index of the last closed candle (boxes start right of it).
  setLast(index: number) {
    this.lastIndex = index
    this.request?.()
  }

  attached({ chart, series, requestUpdate }: SeriesAttachedParameter<Time>) {
    this.chart = chart
    this.series = series
    this.request = requestUpdate
  }

  detached() {
    this.chart = this.series = this.request = null
  }

  paneViews() {
    return this.views
  }

  // Keep the levels of setups that can still be taken inside the price scale.
  autoscaleInfo() {
    const live = this.setups.filter(
      (s) => s.status !== "invalid" && s.status !== "extended"
    )
    if (!live.length) return null
    const ps = live.flatMap((s) => [s.stop, s.tp2, ...s.zone])
    return {
      priceRange: { minValue: Math.min(...ps), maxValue: Math.max(...ps) },
    }
  }

  priceAxisViews(): Array<ISeriesPrimitiveAxisView> {
    const out: Array<ISeriesPrimitiveAxisView> = []
    for (const s of this.setups) {
      const tag = s.side === "long" ? "L" : "S"
      for (const [name, price, rgb] of [
        ["TP2", s.tp2, GREEN],
        ["TP1", s.tp1, GREEN],
        ["E", s.entry, ENTRY],
        ["SL", s.stop, RED],
      ] as const) {
        out.push({
          coordinate: () => this.series?.priceToCoordinate(price) ?? -100,
          text: () => `${tag} ${name} ${fmtPrice(price)}`,
          textColor: () => (rgb === ENTRY ? "#0c0a09" : "#ffffff"),
          backColor: () => `rgba(${rgb},${rgb === ENTRY ? 0.9 : 0.85})`,
          visible: () => true,
        })
      }
    }
    return out
  }

  private draw(target: Target) {
    const chart = this.chart
    const series = this.series
    if (!chart || !series || !this.setups.length) return
    target.useMediaCoordinateSpace(({ context: ctx, mediaSize }) => {
      const right = mediaSize.width - 4
      const lastX = chart
        .timeScale()
        .logicalToCoordinate(this.lastIndex as Logical)
      const room = right - (lastX ?? right) - GAP
      const n = this.setups.length
      ctx.font = FONT
      // never narrower than the longest label, so no label runs past the box
      const labels = Math.max(
        ...this.setups.flatMap((s) =>
          rows(s).map((r) => ctx.measureText(r.text).width)
        )
      )
      const w = Math.max(
        BOX_MIN,
        labels + 14,
        Math.min(BOX_MAX, (room - GAP * (n - 1)) / n)
      )
      this.setups.forEach((s, k) => {
        const x1 = right - (n - 1 - k) * (w + GAP)
        this.box(ctx, s, x1 - w, x1)
      })
    })
  }

  private box(
    ctx: CanvasRenderingContext2D,
    s: PlanSetup,
    x0: number,
    x1: number
  ) {
    const y = (p: number) => this.series?.priceToCoordinate(p) ?? null
    const [yE, yS, yT1, yT2, yZ0, yZ1] = [
      s.entry,
      s.stop,
      s.tp1,
      s.tp2,
      s.zone[0],
      s.zone[1],
    ].map(y)
    if (
      yE == null ||
      yS == null ||
      yT1 == null ||
      yT2 == null ||
      yZ0 == null ||
      yZ1 == null
    )
      return
    const used = s.status === "invalid" || s.status === "extended"
    const fade = used ? 0.45 : 1
    const w = x1 - x0
    // reward and risk areas
    ctx.fillStyle = `rgba(${GREEN},${0.12 * fade})`
    ctx.fillRect(x0, Math.min(yE, yT2), w, Math.abs(yT2 - yE))
    ctx.fillStyle = `rgba(${RED},${0.14 * fade})`
    ctx.fillRect(x0, Math.min(yE, yS), w, Math.abs(yS - yE))
    // entry zone
    const side = s.side === "long" ? GREEN : RED
    ctx.fillStyle = `rgba(${side},${0.28 * fade})`
    ctx.fillRect(x0, Math.min(yZ0, yZ1), w, Math.max(2, Math.abs(yZ1 - yZ0)))
    // level lines
    const list = rows(s)
    for (const r of list) {
      const yy = y(r.price)
      if (yy == null) continue
      ctx.strokeStyle = `rgba(${r.color},${(r.strong ? 0.95 : 0.75) * fade})`
      ctx.lineWidth = r.strong ? 1.5 : 1
      ctx.setLineDash(r.dash ? [4, 3] : [])
      ctx.beginPath()
      ctx.moveTo(x0, yy)
      ctx.lineTo(x1, yy)
      ctx.stroke()
    }
    ctx.setLineDash([])
    // labels: nudged apart so close levels never overlap, kept on their own side of the line
    const placed = list
      .map((r) => ({ r, y: y(r.price) ?? 0 }))
      .sort((a, b) => a.y - b.y)
    for (let i = 1; i < placed.length; i++) {
      if (placed[i].y - placed[i - 1].y < LABEL_H)
        placed[i].y = placed[i - 1].y + LABEL_H
    }
    for (const { r, y: yy } of placed) {
      const text = r.text
      const tw = ctx.measureText(text).width
      ctx.fillStyle = `rgba(12,10,9,${0.78 * fade})`
      ctx.fillRect(x0 + 3, yy - 11, tw + 8, 13)
      ctx.fillStyle = `rgba(${r.color},${fade})`
      ctx.fillText(text, x0 + 7, yy - 1)
    }
    // header above the box
    // above the highest label (labels sit 11px above their line)
    const top = Math.min(yT2, yS, yZ0, yZ1, placed[0]?.y ?? Infinity) - 15
    const head = `${s.side === "long" ? t("▲ LONG") : t("▼ SHORT")}${used ? ` ${t("(used)")}` : ""}`
    ctx.fillStyle = `rgba(${side},${fade})`
    ctx.font = `600 ${FONT}`
    ctx.fillText(head, x0 + 3, Math.max(12, top))
    ctx.font = FONT
  }
}
