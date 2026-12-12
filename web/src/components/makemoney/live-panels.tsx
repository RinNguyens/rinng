import { useCallback, useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ago, num, pct, price, tone } from "@/lib/format"
import { cn } from "@/lib/utils"
import { postJson } from "@/lib/http"
import { t } from "@/lib/i18n"

// Live account status, per-coin signal watch, the signal journal and continuous training.
// Backend: src/rinng/makemoney.py (snapshot, /analysis, /training).

export type LivePosition = {
  id?: number
  symbol: string
  side: "long" | "short"
  qty: number
  entry: number
  leverage: number
  margin: number
  stop: number
  take: number
  tp1?: number | null
  be?: boolean
  liq: number
  opened: number
  deadline?: number | null
  mark?: number
  upnl: number
  source?: string
}
export type JournalEntry = {
  t: number
  symbol: string
  side: "long" | "short"
  bar: number
  tf: string
  price: number
  stop: number
  tp1: number | null
  take: number
  reasons: Array<string>
  action: "opened" | "skipped" | "rejected"
  detail: string
  order_id: number | null
  result: number | null
  exit_reason?: string
}

const usd = (v: number, d = 2) => `${v < 0 ? "-" : ""}$${num(Math.abs(v), d)}`
const coin = (s: string) => s.split("-")[0]

/* ------------------------------------------------------------- live status */

export function LiveStatus({
  start,
  equity,
  balance,
  marginUsed,
  upnl,
  realized,
  realizedToday,
  positions,
  running,
  autoSignal,
  tf,
}: {
  start: number
  equity: number
  balance: number
  marginUsed: number
  upnl: number
  realized: number
  realizedToday: number
  positions: Array<LivePosition>
  running: boolean
  autoSignal: boolean
  tf: string
}) {
  const total = Math.max(equity, 1)
  const freePct = (balance / total) * 100
  const marginPct = (marginUsed / total) * 100
  return (
    <Card>
      <CardHeader className="flex flex-row flex-wrap items-center gap-2">
        <CardTitle>{t("Live trading")}</CardTitle>
        <span
          className={cn(
            "rounded px-2 py-0.5 text-xs",
            running || autoSignal
              ? "bg-emerald-500/15 text-emerald-500"
              : "bg-muted text-muted-foreground"
          )}
        >
          {autoSignal
            ? t("auto-trading {tf} signals", { tf })
            : t("signals not auto-traded")}
          {" · "}
          {running ? t("Haiku on") : t("Haiku off")}
        </span>
        <span className="ml-auto font-mono text-xs text-muted-foreground">
          {t("started with {amount}", { amount: usd(start, 0) })}
        </span>
      </CardHeader>
      <CardContent className="grid gap-4">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          <Big
            k={t("Equity now")}
            v={usd(equity)}
            sub={pct((equity / start - 1) * 100)}
            t={equity - start}
          />
          <Big k={t("Free cash")} v={usd(balance)} />
          <Big
            k={t("In margin")}
            v={usd(marginUsed)}
            sub={t("{n} open", { n: positions.length })}
          />
          <Big k={t("Unrealized")} v={usd(upnl)} t={upnl} />
          <Big
            k={t("Realized")}
            v={usd(realized)}
            sub={t("today {amount}", { amount: usd(realizedToday) })}
            t={realized}
          />
        </div>
        <div>
          <div className="mb-1 flex justify-between text-xs text-muted-foreground">
            <span>{t("Where the money is")}</span>
            <span className="font-mono">
              {t("free {free}% · margin {margin}%", {
                free: num(freePct, 0),
                margin: num(marginPct, 0),
              })}
            </span>
          </div>
          <div className="flex h-2.5 overflow-hidden rounded-full bg-muted">
            <div
              className="bg-emerald-500/70"
              style={{ width: `${Math.max(0, freePct)}%` }}
            />
            <div
              className="bg-sky-500/80"
              style={{ width: `${Math.max(0, marginPct)}%` }}
            />
          </div>
        </div>
        <p className="text-sm text-muted-foreground">
          {positions.length === 0
            ? t(
                "No open order: the trade desk below shows how close the next signal is."
              )
            : positions.length > 1
              ? t(
                  "{n} open orders: follow them live on the trade desk below.",
                  { n: positions.length }
                )
              : t("{n} open order: follow it live on the trade desk below.", {
                  n: positions.length,
                })}
        </p>
      </CardContent>
    </Card>
  )
}

export type TradeProjection = {
  horizon_bars: number
  bar_sec: number
  price: number
  p_tp_first: number
  p_sl_first: number
  p_neither: number
  p_tp1_before_sl: number | null
  ev_usd: number
  pnl_if_tp: number
  pnl_if_sl: number
  median_end: number
  analogs: number
  pool: number
}

function Big({
  k,
  v,
  sub,
  t: dir,
}: {
  k: string
  v: string
  sub?: string
  t?: number
}) {
  return (
    <div>
      <div className="text-xs text-muted-foreground">{k}</div>
      <div
        className={cn(
          "font-mono text-lg tabular-nums",
          dir != null && tone(dir)
        )}
      >
        {v}
      </div>
      {sub && <div className="text-xs text-muted-foreground">{sub}</div>}
    </div>
  )
}

/* ------------------------------------------------------------- signal watch */

type Check = { label: string; ok: boolean; value: string }
type Watch = {
  price: number
  bias: string
  checklist: {
    bar: number
    ready: boolean
    long: Array<Check>
    short: Array<Check>
  } | null
  last_signal: { time: number; side: string; outcome: string } | null
}

export function SignalWatch({
  symbols,
  tf,
}: {
  symbols: Array<string>
  tf: string
}) {
  const [rows, setRows] = useState<Partial<Record<string, Watch>>>({})
  useEffect(() => {
    let alive = true
    const load = () =>
      Promise.all(
        symbols.map((s) =>
          fetch(`/api/makemoney/analysis?symbol=${encodeURIComponent(s)}`, {
            cache: "no-store",
          })
            .then((r) => r.json())
            .then((a) => [s, a.summary] as const)
            .catch(() => null)
        )
      ).then((xs) => {
        if (!alive) return
        const next: Partial<Record<string, Watch>> = {}
        for (const x of xs) if (x) next[x[0]] = x[1]
        setRows(next)
      })
    load()
    const id = setInterval(load, 15_000)
    return () => {
      alive = false
      clearInterval(id)
    }
  }, [symbols.join(",")])

  return (
    <Card>
      <CardHeader className="flex flex-row items-center gap-2">
        <CardTitle>{t("Signal watch")}</CardTitle>
        <span className="text-xs text-muted-foreground">
          {t(
            "every condition on the last closed {tf} bar · a signal fires when one side is all green",
            { tf }
          )}
        </span>
      </CardHeader>
      <CardContent className="grid gap-3 lg:grid-cols-3">
        {symbols.map((s) => {
          const w = rows[s]
          const ck = w?.checklist
          return (
            <div key={s} className="rounded-lg border p-3">
              <div className="flex items-baseline gap-2">
                <b>{coin(s)}</b>
                <span className="font-mono text-sm">
                  {w ? price(w.price) : "…"}
                </span>
                <span className="ml-auto text-xs text-muted-foreground">
                  {w?.bias}
                </span>
              </div>
              {ck?.ready ? (
                <div className="mt-2 grid gap-2">
                  {(["long", "short"] as const).map((side) => {
                    const items = ck[side]
                    const met = items.filter((c) => c.ok).length
                    const all = met === items.length
                    return (
                      <div
                        key={side}
                        className={cn(
                          "rounded-md border p-2",
                          all &&
                            (side === "long"
                              ? "border-emerald-500/70 bg-emerald-500/10"
                              : "border-red-500/70 bg-red-500/10")
                        )}
                      >
                        <div className="mb-1 flex items-center justify-between text-xs">
                          <span
                            className={
                              side === "long"
                                ? "font-semibold text-emerald-500"
                                : "font-semibold text-red-500"
                            }
                          >
                            {side === "long" ? "▲ LONG" : "▼ SHORT"}
                          </span>
                          <span
                            className={cn("font-mono", all && "font-semibold")}
                          >
                            {all ? t("SIGNAL") : `${met}/${items.length}`}
                          </span>
                        </div>
                        <ul className="grid gap-0.5 text-xs">
                          {items.map((c) => (
                            <li
                              key={c.label}
                              className="flex justify-between gap-2"
                            >
                              <span
                                className={c.ok ? "" : "text-muted-foreground"}
                              >
                                {c.ok ? "✓" : "·"} {c.label}
                              </span>
                              <span className="font-mono text-muted-foreground">
                                {c.value}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )
                  })}
                  <div className="text-xs text-muted-foreground">
                    {t("bar")}{" "}
                    {new Date(ck.bar * 1000).toLocaleTimeString(undefined, {
                      hour: "2-digit",
                      minute: "2-digit",
                      hour12: false,
                    })}
                    {w?.last_signal &&
                      ` · ${t("last signal {side} {ago} ({outcome})", {
                        side: w.last_signal.side,
                        ago: ago(w.last_signal.time),
                        outcome: w.last_signal.outcome,
                      })}`}
                  </div>
                </div>
              ) : (
                <p className="mt-2 text-xs text-muted-foreground">
                  {t("Loading…")}
                </p>
              )}
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}

/* ------------------------------------------------------------- journal */

export function SignalJournal({ rows }: { rows: Array<JournalEntry> }) {
  const opened = rows.filter((r) => r.action === "opened")
  const closed = opened.filter((r) => r.result != null)
  const wins = closed.filter((r) => (r.result ?? 0) > 0).length
  return (
    <Card>
      <CardHeader className="flex flex-row flex-wrap items-center gap-2">
        <CardTitle>{t("Signal journal")}</CardTitle>
        <span className="text-xs text-muted-foreground">
          {t("{n} caught · {traded} traded · {other} skipped/rejected", {
            n: rows.length,
            traded: opened.length,
            other: rows.length - opened.length,
          })}
          {closed.length > 0 &&
            ` · ${t("live hit rate {p}% ({wins}/{n})", {
              p: num((wins / closed.length) * 100, 0),
              wins,
              n: closed.length,
            })}`}
        </span>
      </CardHeader>
      <CardContent className="max-h-96 overflow-auto">
        {rows.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            {t(
              "No live signal caught yet. Every signal the bot sees lands here, with what it did and how the trade ended."
            )}
          </p>
        ) : (
          <table className="w-full min-w-[820px] text-sm whitespace-nowrap [&_td]:px-1.5 [&_td]:py-1.5 [&_th]:px-1.5 [&_th]:font-normal">
            <thead className="sticky top-0 bg-card text-left text-xs text-muted-foreground">
              <tr>
                <th>{t("Caught")}</th>
                <th>{t("Coin")}</th>
                <th>{t("Side")}</th>
                <th className="text-right">{t("Price")}</th>
                <th className="text-right">SL</th>
                <th className="text-right">TP</th>
                <th>{t("Action")}</th>
                <th>{t("Detail")}</th>
                <th className="text-right">{t("Result")}</th>
              </tr>
            </thead>
            <tbody className="font-mono tabular-nums">
              {rows.map((r) => (
                <tr
                  key={`${r.symbol}-${r.bar}-${r.side}`}
                  className="border-t"
                  title={r.reasons.join("\n")}
                >
                  <td className="text-xs">{ago(r.t)}</td>
                  <td className="font-sans">{coin(r.symbol)}</td>
                  <td
                    className={
                      r.side === "long" ? "text-emerald-500" : "text-red-500"
                    }
                  >
                    {r.side.toUpperCase()}
                  </td>
                  <td className="text-right">{price(r.price)}</td>
                  <td className="text-right">{price(r.stop)}</td>
                  <td className="text-right">{price(r.take)}</td>
                  <td>
                    <span
                      className={cn(
                        "rounded px-1.5 py-0.5 font-sans text-xs",
                        r.action === "opened" && "bg-sky-500/15 text-sky-400",
                        r.action === "skipped" &&
                          "bg-muted text-muted-foreground",
                        r.action === "rejected" &&
                          "bg-amber-500/15 text-amber-500"
                      )}
                    >
                      {r.action === "opened"
                        ? t("opened #{id}", { id: String(r.order_id) })
                        : r.action === "skipped"
                          ? t("skipped")
                          : t("rejected")}
                    </span>
                  </td>
                  <td className="font-sans text-xs text-muted-foreground">
                    {r.detail}
                  </td>
                  <td
                    className={cn(
                      "text-right",
                      r.result != null && tone(r.result)
                    )}
                  >
                    {r.result == null
                      ? r.action === "opened"
                        ? t("open")
                        : "–"
                      : `${r.result >= 0 ? "+" : ""}${num(r.result, 2)} (${r.exit_reason})`}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </CardContent>
    </Card>
  )
}

/* ------------------------------------------------------------- training */

type M = {
  trades: number
  win_rate: number | null
  return_pct: number
  profit_factor: number | null
  max_drawdown_pct: number
}
type Run = {
  t: number
  seconds: number
  tested: number
  trigger: string
  days: number
  candidate: { tf: string; mode: string }
  candidate_rules: Array<string>
  candidate_train: M
  candidate_test: M
  candidate_full: M
  current: { tf: string; mode: string }
  current_test: M
  current_full: M
  checks: Record<string, boolean>
  adopt: boolean
}
type Training = {
  running: boolean
  auto: boolean
  every_h: number
  days: number
  tfs: Array<string>
  next: number | null
  current: { tf: string; mode: string; rules: Array<string> }
  runs: Array<Run>
}

export function TrainingPanel() {
  const [st, setSt] = useState<Training | null>(null)
  const load = useCallback(
    () =>
      fetch("/api/makemoney/training", { cache: "no-store" })
        .then((r) => r.json())
        .then(setSt)
        .catch(() => {}),
    []
  )
  useEffect(() => {
    load()
    const id = setInterval(load, st?.running ? 3000 : 20_000)
    return () => clearInterval(id)
  }, [load, st?.running])

  const run = () =>
    postJson<Training>("/api/makemoney/training/run").then(setSt)

  const m = (x: M) => (
    <span className="font-mono tabular-nums">
      {t("{n}t", { n: x.trades })} ·{" "}
      {x.win_rate == null ? "–" : `${num(x.win_rate, 0)}%`} ·{" "}
      <span className={tone(x.return_pct)}>{pct(x.return_pct, 1)}</span>
    </span>
  )

  return (
    <Card>
      <CardHeader className="flex flex-row flex-wrap items-center gap-2">
        <CardTitle>{t("Continuous training")}</CardTitle>
        <span className="text-xs text-muted-foreground">
          {st?.auto
            ? t("every {h}h on the last {d} days · {tfs}", {
                h: st.every_h,
                d: st.days,
                tfs: st.tfs.join(", "),
              })
            : t("automatic training is off")}
          {st?.next &&
            ` · ${t("next {time}", { time: new Date(st.next * 1000).toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit", hour12: false }) })}`}
        </span>
        <Button
          size="sm"
          className="ml-auto"
          onClick={run}
          disabled={st?.running}
        >
          {st?.running ? t("Training…") : t("Train now")}
        </Button>
      </CardHeader>
      <CardContent className="grid gap-3">
        <p className="text-xs text-muted-foreground">
          {t(
            "Each run searches setups on the first two thirds of the window and judges the winner on the last third it never saw. It replaces the live setup only if it makes money there (PF ≥ 1.1, ≥ 8 trades) and beats the current setup both there and over the whole window."
          )}
        </p>
        {st && (
          <div className="rounded-lg border p-3 text-sm">
            <div className="mb-1 text-xs text-muted-foreground">
              {t("Live setup: {tf} {mode}", {
                tf: st.current.tf,
                mode: st.current.mode,
              })}
            </div>
            <ul className="grid gap-0.5 text-xs">
              {st.current.rules.map((x) => (
                <li key={x}>• {x}</li>
              ))}
            </ul>
          </div>
        )}
        {st?.running && (
          <p className="text-sm text-muted-foreground">
            {t("Downloading fresh data and testing setups…")}
          </p>
        )}
        {st?.runs.length === 0 && !st.running && (
          <p className="text-sm text-muted-foreground">
            {t("No training run yet.")}
          </p>
        )}
        {st?.runs.map((r) => (
          <div
            key={r.t}
            className={cn(
              "rounded-lg border p-3 text-sm",
              r.adopt ? "border-emerald-500/50" : ""
            )}
          >
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={cn(
                  "rounded px-1.5 py-0.5 text-xs",
                  r.adopt
                    ? "bg-emerald-500/15 text-emerald-500"
                    : "bg-muted text-muted-foreground"
                )}
              >
                {r.adopt ? t("adopted") : t("kept current")}
              </span>
              <span className="text-xs text-muted-foreground">
                {new Date(r.t * 1000).toLocaleString()} · {r.trigger} ·{" "}
                {t("{n} setups", { n: r.tested })} · {num(r.seconds, 0)}s
              </span>
            </div>
            <div className="mt-2 grid gap-1 text-xs sm:grid-cols-2">
              <div>
                <div className="text-muted-foreground">
                  {t("Best found: {tf} {mode}", {
                    tf: r.candidate.tf,
                    mode: r.candidate.mode,
                  })}
                </div>
                <div>
                  {t("train")} {m(r.candidate_train)}
                </div>
                <div>
                  {t("unseen")} {m(r.candidate_test)}
                </div>
                <div>
                  {t("whole")} {m(r.candidate_full)}
                </div>
              </div>
              <div>
                <div className="text-muted-foreground">
                  {t("Current: {tf} {mode}", {
                    tf: r.current.tf,
                    mode: r.current.mode,
                  })}
                </div>
                <div>
                  {t("unseen")} {m(r.current_test)}
                </div>
                <div>
                  {t("whole")} {m(r.current_full)}
                </div>
              </div>
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5 text-xs">
              {Object.entries(r.checks).map(([k, ok]) => (
                <span
                  key={k}
                  className={cn(
                    "rounded px-1.5 py-0.5",
                    ok
                      ? "bg-emerald-500/10 text-emerald-500"
                      : "bg-red-500/10 text-red-500"
                  )}
                >
                  {ok ? "✓" : "✗"} {k}
                </span>
              ))}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
