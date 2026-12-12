// L/S: one page for taking a long or a short on the coin in the URL. The L/S chart (plan
// position boxes, range, liquidity, funding / OI / long-short / CVD panes; lens "ls" in
// src/rinng/web/lenses.py) with, beside it, the plan on four timeframes, the positioning
// readings and a position-size calculator from the chosen setup's stop.
import { useEffect, useMemo, useState } from "react"
import type { ReactNode } from "react"
import { ChartView } from "@/components/chart-view"
import { Skeleton } from "@/components/ui/skeleton"
import { api } from "@/lib/api"
import type {
  ChartData,
  PlanReply,
  PlanSetup,
  Positioning,
  PositioningReading,
  TradePlan,
} from "@/lib/api"
import { num, pct, price, tone } from "@/lib/format"
import { useLiveQuote } from "@/lib/live"
import { fmtVol } from "@/lib/overlay"
import { setupStatus } from "@/lib/plan"
import { browserStore } from "@/lib/terminal-nav"
import { LS_DAYS } from "@/lib/workspaces"
import type { PanelCfg } from "@/lib/workspaces"
import { cn } from "@/lib/utils"
import { mark, t } from "@/lib/i18n"

const TFS = ["5m", "15m", "1h", "4h", "1d", "1w"] as const
const MTF = TFS
// 5m, 15m, 1h, 4h, 1D, 1W: an upper-case "M" would read as the monthly timeframe.
const tfLabel = (k: string) => k.replace(/[dw]$/, (c) => c.toUpperCase())
const TF_KEY = "rinng.ls.tf"
const CALC_KEY = "rinng.ls.calc"
const MTF_REFRESH_MS = 60_000

const SIDE_TEXT = {
  long: "text-emerald-500",
  short: "text-red-500",
  neutral: "text-muted-foreground",
  wait: "text-amber-500",
} as const

const STATUS = {
  in_zone: mark("in zone"),
  wait: mark("wait"),
  past_zone: mark("past zone"),
  invalid: mark("invalid"),
  extended: mark("used up"),
} as const

const READING = {
  funding: mark("Funding"),
  oi: mark("Open interest"),
  ls: mark("Long/short accounts"),
  flow: mark("Taker flow"),
} as const

const OI_STATE = {
  long_build: mark("long build"),
  short_build: mark("short build"),
  short_cover: mark("short cover"),
  long_liquidation: mark("long liquidation"),
} as const

function readTf(): string {
  try {
    const v = browserStore()?.getItem(TF_KEY)
    return TFS.find((x) => x === v) ?? "4h"
  } catch {
    return "4h"
  }
}

function Panel({
  title,
  right,
  children,
}: {
  title: ReactNode
  right?: ReactNode
  children: ReactNode
}) {
  return (
    <section className="rounded-xl bg-card p-3 text-xs ring-1 ring-foreground/10">
      <header className="mb-2 flex items-center gap-2">
        <h2 className="text-sm font-medium">{title}</h2>
        <span className="ml-auto">{right}</span>
      </header>
      {children}
    </section>
  )
}

function BiasChip({
  bias,
  score,
  of,
}: {
  bias: TradePlan["bias"] | Positioning["lean"]
  score: number
  of: number
}) {
  const label =
    bias === "wait"
      ? t("WAIT")
      : bias === "neutral"
        ? t("NEUTRAL")
        : bias.toUpperCase()
  return (
    <span
      className={cn(
        "rounded px-1.5 py-0.5 font-heading text-[11px] font-semibold",
        bias === "long" && "bg-emerald-500/15 text-emerald-500",
        bias === "short" && "bg-red-500/15 text-red-500",
        (bias === "wait" || bias === "neutral") &&
          "bg-amber-500/15 text-amber-500"
      )}
    >
      {label} {score > 0 ? "+" : ""}
      {score}/{of}
    </span>
  )
}

// ------------------------------------------------------------ plan on four timeframes

function SetupStatus({
  s,
  live,
}: {
  s: PlanSetup | undefined
  live: number | null
}) {
  if (!s) return <span className="text-muted-foreground">—</span>
  const st = live != null ? setupStatus(s, live) : s
  const dead = st.status === "invalid" || st.status === "extended"
  return (
    <span
      className={cn(
        "leading-tight",
        st.status === "in_zone"
          ? SIDE_TEXT[s.side]
          : dead
            ? "text-muted-foreground"
            : "text-amber-500"
      )}
      title={s.basis}
    >
      {t(STATUS[st.status])}
      {st.status === "wait" || st.status === "past_zone"
        ? ` ${pct((st.dist ?? 0) * 100, 1)}`
        : ""}
      <span className="text-muted-foreground"> · {s.rr2.toFixed(1)}R</span>
    </span>
  )
}

function Timeframes({
  symbol,
  exchange,
  tf,
  onPick,
}: {
  symbol: string
  exchange: string
  tf: string
  onPick: (tf: string) => void
}) {
  const [plans, setPlans] = useState<
    Partial<Record<string, PlanReply | string>>
  >({})
  const { tick } = useLiveQuote(symbol, exchange)
  useEffect(() => {
    let alive = true
    setPlans({})
    const load = () => {
      for (const k of MTF) {
        api.plan({ symbol, exchange, tf: k }).then(
          (p) => alive && setPlans((m) => ({ ...m, [k]: p })),
          (e: Error) => alive && setPlans((m) => ({ ...m, [k]: e.message }))
        )
      }
    }
    load()
    const id = setInterval(load, MTF_REFRESH_MS)
    return () => {
      alive = false
      clearInterval(id)
    }
  }, [symbol, exchange])

  const done = MTF.map((k) => plans[k]).filter(
    (p): p is PlanReply => typeof p === "object"
  )
  const longs = done.filter((p) => p.bias === "long").length
  const shorts = done.filter((p) => p.bias === "short").length
  return (
    <Panel
      title={t("Plan by timeframe")}
      right={
        done.length ? (
          <span className="text-muted-foreground">
            {t("{l} long · {s} short · {w} wait", {
              l: longs,
              s: shorts,
              w: done.length - longs - shorts,
            })}
          </span>
        ) : null
      }
    >
      <div className="grid grid-cols-[2.5rem_5.5rem_1fr_1fr] items-center gap-x-2 gap-y-1">
        <span />
        <span className="text-muted-foreground">{t("Bias")}</span>
        <span className="text-emerald-500">{t("▲ LONG")}</span>
        <span className="text-red-500">{t("▼ SHORT")}</span>
        {MTF.map((k) => {
          const p = plans[k]
          const on = k === tf
          return (
            <button
              key={k}
              type="button"
              onClick={() => onPick(k)}
              aria-pressed={on}
              className={cn(
                "col-span-4 grid cursor-pointer grid-cols-subgrid items-center rounded-md px-1 py-1 text-left hover:bg-muted/60",
                on && "bg-muted ring-1 ring-foreground/10"
              )}
            >
              <span className="font-heading font-medium">{tfLabel(k)}</span>
              {p === undefined ? (
                <Skeleton className="col-span-3 h-4" />
              ) : typeof p === "string" ? (
                <span
                  className="col-span-3 truncate text-destructive"
                  title={p}
                >
                  {p}
                </span>
              ) : (
                <>
                  <span>
                    <BiasChip
                      bias={p.bias}
                      score={p.score}
                      of={p.votes.length}
                    />
                  </span>
                  <SetupStatus
                    s={p.setups.find((s) => s.side === "long")}
                    live={tick?.price ?? null}
                  />
                  <SetupStatus
                    s={p.setups.find((s) => s.side === "short")}
                    live={tick?.price ?? null}
                  />
                </>
              )}
            </button>
          )
        })}
      </div>
      <p className="mt-2 text-[11px] text-muted-foreground">
        {t(
          "Same Wyckoff / Elliott rules on each timeframe's recent window. Click a row to open it on the chart."
        )}
      </p>
    </Panel>
  )
}

// ------------------------------------------------------------------- positioning

function Arrow({ side }: { side: PositioningReading["side"] }) {
  return (
    <span className={cn("w-3 shrink-0", SIDE_TEXT[side])}>
      {side === "long" ? "▲" : side === "short" ? "▼" : "•"}
    </span>
  )
}

// Long share vs short share as one bar.
function Split({ left, label }: { left: number; label: [string, string] }) {
  const l = Math.max(0, Math.min(100, left))
  return (
    <div className="mt-1 space-y-0.5">
      <div className="flex h-1.5 overflow-hidden rounded-full bg-red-500/70">
        <div className="bg-emerald-500" style={{ width: `${l}%` }} />
      </div>
      <div className="flex justify-between text-[10px] text-muted-foreground">
        <span>
          {label[0]} {num(l, 1)}%
        </span>
        <span>
          {label[1]} {num(100 - l, 1)}%
        </span>
      </div>
    </div>
  )
}

function Row({
  r,
  children,
}: {
  r: PositioningReading | undefined
  children: ReactNode
}) {
  if (!r) return null
  return (
    <li className="space-y-0.5 border-t border-foreground/5 pt-1.5 first:border-0 first:pt-0">
      <div className="flex items-baseline gap-1.5">
        <Arrow side={r.side} />
        <span className="font-medium">{t(READING[r.name])}</span>
        <span className="ml-auto font-heading tabular-nums">{children}</span>
      </div>
      <p className="pl-[1.125rem] text-[11px] text-muted-foreground">
        {r.text}
      </p>
    </li>
  )
}

function PositioningPanel({
  p,
  symbol,
  exchange,
}: {
  p: Positioning | undefined
  symbol: string
  exchange: string
}) {
  const { mark: m } = useLiveQuote(symbol, exchange)
  if (!p) {
    return (
      <Panel title={t("Positioning")}>
        <Skeleton className="h-32" />
      </Panel>
    )
  }
  const by = Object.fromEntries(p.readings.map((r) => [r.name, r]))
  const liveFunding = m?.funding_rate != null ? m.funding_rate * 100 : null
  return (
    <Panel
      title={t("Positioning")}
      right={<BiasChip bias={p.lean} score={p.score} of={p.readings.length} />}
    >
      <ul className="space-y-1.5">
        <Row r={by.funding}>
          {p.funding ? (
            <span className={tone(liveFunding ?? p.funding.rate_pct)}>
              {(liveFunding ?? p.funding.rate_pct).toFixed(4)}%
            </span>
          ) : (
            "—"
          )}
        </Row>
        {p.funding ? (
          <li className="pl-[1.125rem] text-[11px] text-muted-foreground">
            {t("7d average {avg}% · annualised {apr}%", {
              avg: p.funding.avg_7d_pct.toFixed(4),
              apr: num(p.funding.annual_pct, 1),
            })}
            {liveFunding != null ? ` · ${t("● live")}` : ""}
          </li>
        ) : null}
        <Row r={by.oi}>
          {p.oi ? (
            <>
              {p.oi.value != null
                ? `$${fmtVol(p.oi.value, false)}`
                : fmtVol(p.oi.base, false)}{" "}
              <span className={tone(p.oi.chg_24h_pct)}>
                {pct(p.oi.chg_24h_pct, 1)}
              </span>
            </>
          ) : (
            "—"
          )}
        </Row>
        {p.oi ? (
          <li className="pl-[1.125rem] text-[11px] text-muted-foreground">
            {t("price 24h {px} · OI 7d {oi7}", {
              px: pct(p.oi.price_chg_24h_pct, 1),
              oi7: pct(p.oi.chg_7d_pct, 1),
            })}
            {p.oi.state ? ` · ${t(OI_STATE[p.oi.state])}` : ""}
          </li>
        ) : null}
        <Row r={by.ls}>{p.ls ? p.ls.ratio.toFixed(2) : "—"}</Row>
        {p.ls ? (
          <li className="pl-[1.125rem]">
            <Split
              left={p.ls.long_pct}
              label={[t("long accounts"), t("short accounts")]}
            />
          </li>
        ) : null}
        <Row r={by.flow}>
          {p.flow ? `${num(p.flow.buy_share * 100, 1)}%` : "—"}
        </Row>
        {p.flow ? (
          <li className="pl-[1.125rem]">
            <Split
              left={p.flow.buy_share * 100}
              label={[t("taker buys"), t("taker sells")]}
            />
          </li>
        ) : null}
      </ul>
      <p className="mt-2 text-[11px] text-muted-foreground">
        {t(
          "Who is crowded on which side. Context next to the plan: it does not change the bias. Thresholds are rules of thumb, unverified."
        )}
      </p>
    </Panel>
  )
}

// ---------------------------------------------------------- position-size calculator

type Calc = {
  account: number
  risk: number
  fee: number
  entry: "zone" | "live"
}
const CALC0: Calc = { account: 1000, risk: 1, fee: 0.05, entry: "zone" }

function readCalc(): Calc {
  try {
    const v = JSON.parse(browserStore()?.getItem(CALC_KEY) ?? "null")
    return { ...CALC0, ...(v ?? {}) }
  } catch {
    return CALC0
  }
}

function NumberField({
  label,
  value,
  onChange,
  step,
  suffix,
}: {
  label: string
  value: number
  onChange: (v: number) => void
  step: number
  suffix: string
}) {
  return (
    <label className="grid gap-0.5">
      <span className="text-[11px] text-muted-foreground">{label}</span>
      <span className="flex items-center rounded-md bg-muted px-2 ring-1 ring-foreground/10 focus-within:ring-foreground/30">
        <input
          type="number"
          inputMode="decimal"
          min={0}
          step={step}
          value={Number.isFinite(value) ? value : ""}
          onChange={(e) => onChange(Number(e.target.value))}
          className="h-7 w-full min-w-0 bg-transparent font-heading tabular-nums outline-none"
        />
        <span className="text-[11px] text-muted-foreground">{suffix}</span>
      </span>
    </label>
  )
}

function Line({
  label,
  value,
  cls,
}: {
  label: ReactNode
  value: ReactNode
  cls?: string
}) {
  return (
    <>
      <span className="text-muted-foreground">{label}</span>
      <span className={cn("text-right font-heading tabular-nums", cls)}>
        {value}
      </span>
    </>
  )
}

function SizeCalculator({
  plan,
  symbol,
  exchange,
  base,
}: {
  plan: TradePlan | undefined
  symbol: string
  exchange: string
  base: string
}) {
  const [c, setC] = useState<Calc>(readCalc)
  const [side, setSide] = useState<"long" | "short" | null>(null)
  const { tick } = useLiveQuote(symbol, exchange)
  useEffect(() => {
    try {
      browserStore()?.setItem(CALC_KEY, JSON.stringify(c))
    } catch {
      /* not remembered */
    }
  }, [c])
  useEffect(() => setSide(null), [symbol, plan?.close])
  const setups = plan?.setups ?? []
  // Until a side is picked: the bias side if its setup is still open, else an open setup.
  const open = setups.filter((x) => {
    const st = tick ? setupStatus(x, tick.price).status : x.status
    return st !== "invalid" && st !== "extended"
  })
  const pick =
    side ??
    (open.find((x) => x.side === plan?.bias) ?? open.at(0) ?? setups.at(0))
      ?.side
  const s = setups.find((x) => x.side === pick)
  const set = (k: keyof Calc) => (v: number | string) =>
    setC((x) => ({ ...x, [k]: v }))

  const out = useMemo(() => {
    if (!s) return null
    const entry = c.entry === "live" && tick ? tick.price : s.entry
    const risk = Math.abs(entry - s.stop)
    const sign = s.side === "long" ? 1 : -1
    // Entry beyond the stop (live price already past it): no trade to size.
    if (risk <= 0 || sign * (entry - s.stop) <= 0)
      return { entry, bad: true as const }
    const riskUsd = (c.account * c.risk) / 100
    const fee = c.fee / 100
    // Fees on entry and exit notional cut into the risk budget: size so loss at SL = riskUsd.
    const qty = riskUsd / (risk + fee * (entry + s.stop))
    const notional = qty * entry
    const pnl = (exit: number) =>
      qty * sign * (exit - entry) - fee * qty * (entry + exit)
    const stopPct = risk / entry
    return {
      entry,
      bad: false as const,
      riskUsd,
      qty,
      notional,
      lev: notional / c.account,
      // Isolated margin is lost near 1 / leverage away from entry; keep that well past the stop.
      maxLev: 0.8 / stopPct,
      stopPct,
      sl: pnl(s.stop),
      tp1: pnl(s.tp1),
      tp2: pnl(s.tp2),
    }
  }, [s, c, tick])

  const usd = (v: number) => `${v >= 0 ? "+" : "−"}$${num(Math.abs(v), 2)}`
  return (
    <Panel
      title={t("Position size")}
      right={
        <span className="inline-flex gap-0.5">
          {setups.map((x) => (
            <button
              key={x.side}
              type="button"
              aria-pressed={x.side === pick}
              onClick={() => setSide(x.side)}
              className={cn(
                "cursor-pointer rounded px-1.5 py-0.5 font-heading text-[11px] font-semibold hover:bg-muted",
                SIDE_TEXT[x.side],
                x.side === pick && "bg-muted ring-1 ring-foreground/10"
              )}
            >
              {x.side === "long" ? t("▲ LONG") : t("▼ SHORT")}
            </button>
          ))}
        </span>
      }
    >
      <div className="grid grid-cols-3 gap-2">
        <NumberField
          label={t("Account")}
          value={c.account}
          onChange={set("account")}
          step={100}
          suffix="USDT"
        />
        <NumberField
          label={t("Risk")}
          value={c.risk}
          onChange={set("risk")}
          step={0.25}
          suffix="%"
        />
        <NumberField
          label={t("Fee / side")}
          value={c.fee}
          onChange={set("fee")}
          step={0.01}
          suffix="%"
        />
      </div>
      <div className="mt-2 flex items-center gap-1 text-[11px]">
        <span className="text-muted-foreground">{t("Entry at")}</span>
        {(["zone", "live"] as const).map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={c.entry === k}
            disabled={k === "live" && !tick}
            onClick={() => setC((x) => ({ ...x, entry: k }))}
            className={cn(
              "cursor-pointer rounded px-1.5 py-0.5 text-muted-foreground hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40",
              c.entry === k && "bg-muted text-foreground"
            )}
          >
            {k === "zone" ? t("zone middle") : t("live price")}
          </button>
        ))}
      </div>
      {!plan ? (
        <Skeleton className="mt-2 h-28" />
      ) : !s || !out ? (
        <p className="mt-2 text-muted-foreground">
          {t("No setup on this timeframe.")}
        </p>
      ) : out.bad ? (
        <p className="mt-2 text-amber-500">
          {t("Entry {price} is already past the stop: nothing to size.", {
            price: price(out.entry),
          })}
        </p>
      ) : (
        <div className="mt-2 grid grid-cols-[1fr_auto] gap-x-3 gap-y-0.5">
          <Line label={t("Entry")} value={price(out.entry)} />
          <Line
            label="SL"
            value={`${price(s.stop)} (${pct(-out.stopPct * 100 * (s.side === "long" ? 1 : -1), 2)})`}
          />
          <Line label={t("Risk")} value={`$${num(out.riskUsd, 2)}`} />
          <Line
            label={t("Size")}
            value={`${num(out.qty, out.qty >= 100 ? 1 : 4)} ${base}`}
            cls="text-foreground font-medium"
          />
          <Line label={t("Notional")} value={`$${num(out.notional, 2)}`} />
          <Line
            label={t("Leverage needed")}
            value={`${num(Math.max(out.lev, 0), 2)}×`}
            cls={out.lev > out.maxLev ? "text-red-500" : undefined}
          />
          <Line
            label={t("Max isolated leverage")}
            value={`≈ ${num(out.maxLev, 1)}×`}
          />
          <span className="col-span-2 my-1 border-t border-foreground/5" />
          <Line
            label={t("Loss at SL")}
            value={usd(out.sl)}
            cls="text-red-500"
          />
          <Line
            label={`TP1 ${price(s.tp1)}`}
            value={`${usd(out.tp1)} · ${(out.tp1 / -out.sl).toFixed(1)}R`}
            cls="text-emerald-500"
          />
          <Line
            label={`TP2 ${price(s.tp2)}`}
            value={`${usd(out.tp2)} · ${(out.tp2 / -out.sl).toFixed(1)}R`}
            cls="text-emerald-500"
          />
        </div>
      )}
      <p className="mt-2 text-[11px] text-muted-foreground">
        {t(
          "Sized so a stop-out loses the risk amount, fees on both sides included. Max isolated leverage keeps liquidation well past the stop (rough: it ignores maintenance margin). Arithmetic only: no order is placed."
        )}
      </p>
    </Panel>
  )
}

// ------------------------------------------------------------------------- page

export function LsPage({
  symbol,
  exchange,
  base,
  name,
}: {
  symbol: string
  exchange: string
  base: string
  name: string
}) {
  const [tf, setTf] = useState(readTf)
  const [data, setData] = useState<ChartData | null>(null)
  const [status, setStatus] = useState<{
    source?: string
    error?: string
    loading: boolean
  }>({
    loading: true,
  })
  const cfg: PanelCfg = useMemo(
    () => ({
      id: "ls",
      lens: "ls",
      tf,
      days: LS_DAYS[tf] ?? 180,
      period: "week",
    }),
    [tf]
  )
  useEffect(() => setData(null), [symbol, exchange, tf])
  const choose = (v: string) => {
    setTf(v)
    try {
      browserStore()?.setItem(TF_KEY, v)
    } catch {
      /* not remembered */
    }
  }
  return (
    <div className="flex min-h-0 flex-1 gap-3 max-lg:flex-col max-lg:overflow-y-auto">
      <section className="flex min-h-[32rem] min-w-0 flex-1 flex-col overflow-hidden rounded-xl bg-card ring-1 ring-foreground/10">
        <header className="flex flex-wrap items-center gap-2 border-b px-3 py-2">
          <h1 className="font-heading text-sm font-semibold tracking-tight">
            L/S
          </h1>
          <span className="text-xs text-muted-foreground">
            {name} · {t("Long / Short chart")}
          </span>
          <span className="ml-auto inline-flex items-center gap-0.5 rounded-4xl bg-muted p-[3px]">
            {TFS.map((k) => (
              <button
                key={k}
                type="button"
                aria-pressed={k === tf}
                onClick={() => choose(k)}
                className={cn(
                  "inline-flex h-6 cursor-pointer items-center rounded-full px-2.5 font-heading text-[11px] font-medium",
                  k === tf
                    ? "bg-background ring-1 ring-foreground/10 dark:bg-input/40"
                    : "hover:bg-background/50"
                )}
              >
                {tfLabel(k)}
              </button>
            ))}
          </span>
          {status.source ? (
            <span className="text-[11px] text-muted-foreground">
              {status.source === "curated"
                ? t("stored data")
                : t("exchange REST")}
            </span>
          ) : null}
        </header>
        <ChartView
          cfg={cfg}
          symbol={symbol}
          exchange={exchange}
          onData={setData}
          onStatus={setStatus}
        />
      </section>
      <aside className="flex w-80 shrink-0 flex-col gap-3 overflow-y-auto max-lg:w-full xl:w-96">
        <Timeframes
          symbol={symbol}
          exchange={exchange}
          tf={tf}
          onPick={choose}
        />
        <SizeCalculator
          plan={data?.plan}
          symbol={symbol}
          exchange={exchange}
          base={base}
        />
        <PositioningPanel
          p={data?.positioning}
          symbol={symbol}
          exchange={exchange}
        />
        <p className="px-1 text-[11px] text-muted-foreground">
          {t(
            "Rules on closed candles; edges after costs are unverified. A plan to check, not advice."
          )}
        </p>
      </aside>
    </div>
  )
}
