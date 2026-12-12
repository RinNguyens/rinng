import { useCallback, useEffect, useState } from "react"
import { Link, createFileRoute } from "@tanstack/react-router"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { ago, num, pct, price, tone } from "@/lib/format"
import { cn } from "@/lib/utils"
import { TradeChart } from "@/components/makemoney/trade-chart"
import { TradeDesk } from "@/components/makemoney/trade-desk"
import {
  AlertToaster,
  OrdersFeed,
  useUnseen,
} from "@/components/makemoney/orders-feed"
import type { Alert } from "@/components/makemoney/orders-feed"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { api } from "@/lib/api"
import { live } from "@/lib/live"
import { Backtest } from "@/components/makemoney/backtest"
import {
  LiveStatus,
  SignalJournal,
  SignalWatch,
  TrainingPanel,
} from "@/components/makemoney/live-panels"
import type { JournalEntry } from "@/components/makemoney/live-panels"
import { LangToggle } from "@/components/lang-toggle"
import { mark, t } from "@/lib/i18n"

// MakeMoney: a simulated futures account that Claude Haiku trades long/short.
// Backend: src/rinng/makemoney.py (no exchange account is touched; everything is paper).

export const Route = createFileRoute("/makemoney")({
  component: MakeMoneyPage,
  head: () => ({ meta: [{ title: "MakeMoney · rinng" }] }),
})

type Config = {
  model: string
  symbols: Array<string>
  exchange: string
  starting_balance: number
  max_leverage: number
  risk_per_trade_pct: number
  max_positions: number
  interval_sec: number
  taker_fee_pct: number
  slippage_bps: number
  auto_signal: boolean
  notes: string
  api_key_set: boolean
  api_key_hint: string
}
type Position = {
  id?: number
  symbol: string
  side: "long" | "short"
  qty: number
  entry: number
  leverage: number
  margin: number
  stop: number
  take: number
  opened: number
  reason: string
  mark?: number
  upnl: number
  liq: number
  funding?: number
  tp1?: number | null
  be?: boolean
  deadline?: number | null
  source?: string
}
type Trade = Position & {
  exit: number
  closed: number
  pnl: number
  exit_reason: string
  margin_in?: number
  open_fee?: number
  exit_fee?: number
  fees?: number
  gross_pnl?: number
  roe_pct?: number
}
type Snap = {
  config: Config
  strategy: { rules: Array<string>; tp2_r: number; tf: string }
  running: boolean
  busy: boolean
  last_tick: number | null
  last_error: string | null
  balance: number
  equity: number
  return_pct: number
  win_rate: number | null
  positions: Array<Position>
  trades: Array<Trade>
  log: Array<{ t: number; msg: string }>
  equity_curve: Array<[number, number]>
  margin_used: number
  upnl: number
  realized: number
  realized_today: number
  signal_log: Array<JournalEntry>
  alerts: Array<Alert>
  positions_r: Partial<Record<string, number>>
  last_guard: number | null
  fees_paid: number
  funding_paid: number
}

async function call<T>(path: string, body?: unknown): Promise<T> {
  const r = await fetch(path, {
    cache: "no-store",
    method: body === undefined ? "GET" : "POST",
    headers: { "content-type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  })
  if (!r.ok) {
    let d = r.statusText
    try {
      d = (await r.json()).detail ?? d
    } catch {
      /* not JSON */
    }
    throw new Error(d)
  }
  return r.json() as Promise<T>
}

function LeftPanel({
  snap,
  onSaved,
  onError,
}: {
  snap: Snap | null
  onSaved: (s: Snap) => void
  onError: (e: string | null) => void
}) {
  const alerts = snap?.alerts ?? []
  const { unseen, markSeen } = useUnseen(alerts)
  const [tab, setTab] = useState<string>("orders")
  useEffect(() => {
    if (tab === "orders" && unseen) markSeen()
  }, [tab, unseen, markSeen])
  return (
    <Tabs
      value={tab}
      onValueChange={(v) => setTab(String(v))}
      className="h-fit gap-3 lg:sticky lg:top-4"
    >
      <TabsList className="w-full">
        <TabsTrigger value="orders">
          {t("Orders")}
          {unseen > 0 && (
            <span className="ml-1.5 rounded-full bg-red-500 px-1.5 text-[10px] leading-4 text-white">
              {unseen}
            </span>
          )}
        </TabsTrigger>
        <TabsTrigger value="settings">{t("Setup")}</TabsTrigger>
      </TabsList>
      <TabsContent value="orders">
        <Card>
          <CardContent className="max-h-[calc(100dvh-9rem)] overflow-y-auto">
            <OrdersFeed
              positions={snap?.positions ?? []}
              rNow={snap?.positions_r ?? {}}
              alerts={alerts}
            />
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="settings">
        <Settings snap={snap} onSaved={onSaved} onError={onError} />
      </TabsContent>
    </Tabs>
  )
}

function MakeMoneyPage() {
  const [snap, setSnap] = useState<Snap | null>(null)
  const [err, setErr] = useState<string | null>(null)
  const [pending, setPending] = useState<string | null>(null)
  // start the live price feed like the terminal shell does
  useEffect(() => {
    api
      .meta()
      .then((m) => live.configure(m.live))
      .catch(() => {})
  }, [])
  const firstSymbol = snap?.config.symbols[0]
  useEffect(() => {
    if (firstSymbol) live.select(firstSymbol, "binance")
  }, [firstSymbol])

  const load = useCallback(() => {
    call<Snap>("/api/makemoney")
      .then((s) => {
        setSnap(s)
        setErr(null)
      })
      .catch((e: Error) => setErr(e.message))
  }, [])

  useEffect(() => {
    load()
    const id = setInterval(load, 5000)
    return () => clearInterval(id)
  }, [load])

  const act = async (action: string) => {
    if (
      action === "reset" &&
      !confirm(t("Reset the paper account to the starting balance?"))
    )
      return
    setPending(action)
    try {
      setSnap(await call<Snap>(`/api/makemoney/${action}`, {}))
      setErr(null)
    } catch (e) {
      setErr((e as Error).message)
    } finally {
      setPending(null)
    }
  }

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <header className="flex items-center gap-3 border-b px-4 py-3">
        <Link
          to="/terminal"
          className="font-mono text-sm text-muted-foreground hover:text-foreground"
        >
          ← terminal
        </Link>
        <h1 className="text-lg font-semibold">MakeMoney</h1>
        <span className="rounded bg-amber-500/15 px-2 py-0.5 text-xs text-amber-600 dark:text-amber-400">
          {t("PAPER · Binance USDT-M simulation")}
        </span>
        <div className="ml-auto flex items-center gap-2">
          <LangToggle />
          <StatusDot snap={snap} />
          {snap?.running ? (
            <Button
              variant="outline"
              size="sm"
              onClick={() => act("stop")}
              disabled={!!pending}
            >
              {t("Stop")}
            </Button>
          ) : (
            <Button size="sm" onClick={() => act("start")} disabled={!!pending}>
              {t("Start bot")}
            </Button>
          )}
          <Button
            variant="secondary"
            size="sm"
            onClick={() => act("tick")}
            disabled={!!pending}
          >
            {pending === "tick" ? t("Thinking…") : t("Run one step")}
          </Button>
          <Button
            variant="destructive"
            size="sm"
            onClick={() => act("reset")}
            disabled={!!pending}
          >
            {t("Reset")}
          </Button>
        </div>
      </header>

      {(err || snap?.last_error) && (
        <div className="mx-4 mt-3 rounded border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {err ?? snap?.last_error}
        </div>
      )}

      <AlertToaster alerts={snap?.alerts ?? []} />
      <main className="grid gap-4 p-4 lg:grid-cols-[380px_1fr]">
        <LeftPanel snap={snap} onSaved={setSnap} onError={setErr} />
        <div className="grid content-start gap-4">
          {snap && (
            <LiveStatus
              start={snap.config.starting_balance}
              equity={snap.equity}
              balance={snap.balance}
              marginUsed={snap.margin_used}
              upnl={snap.upnl}
              realized={snap.realized}
              realizedToday={snap.realized_today}
              positions={snap.positions}
              running={snap.running}
              autoSignal={snap.config.auto_signal}
              tf={snap.strategy.tf}
            />
          )}
          {snap && snap.config.symbols.length > 0 && (
            <TradeDesk
              symbols={snap.config.symbols}
              positions={snap.positions}
              trades={snap.trades}
              log={snap.log}
              tf={snap.strategy.tf}
            />
          )}
          {snap && (
            <SignalWatch symbols={snap.config.symbols} tf={snap.strategy.tf} />
          )}
          <Card>
            <CardContent>
              <TradeChart
                symbols={snap?.config.symbols ?? []}
                positions={snap?.positions ?? []}
                trades={snap?.trades ?? []}
                autoSignal={snap?.config.auto_signal ?? false}
              />
            </CardContent>
          </Card>
          <Backtest
            rules={snap?.strategy.rules ?? []}
            equity={snap?.equity ?? 1000}
            riskPct={snap?.config.risk_per_trade_pct ?? 1}
            tp2R={snap?.strategy.tp2_r ?? 3}
          />
          <SignalJournal rows={snap?.signal_log ?? []} />
          <TrainingPanel />
          <EquityCurve
            curve={snap?.equity_curve ?? []}
            start={snap?.config.starting_balance ?? 1000}
          />
          <Positions rows={snap?.positions ?? []} />
          <Trades rows={snap?.trades ?? []} />
          <Log rows={snap?.log ?? []} />
        </div>
      </main>
    </div>
  )
}

function StatusDot({ snap }: { snap: Snap | null }) {
  const label = !snap
    ? "…"
    : snap.busy
      ? t("thinking")
      : snap.running
        ? t("running")
        : t("stopped")
  return (
    <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
      <span
        className={cn(
          "size-2 rounded-full",
          snap?.busy
            ? "animate-pulse bg-amber-500"
            : snap?.running
              ? "bg-emerald-500"
              : "bg-muted-foreground/40"
        )}
      />
      {label}
      {snap?.last_tick ? ` · Haiku ${ago(snap.last_tick)}` : ""}
      {snap?.last_guard
        ? ` · ${t("SL/TP check {ago}", { ago: ago(snap.last_guard) })}`
        : ""}
    </span>
  )
}

const MODELS = [
  {
    value: "claude-haiku-5-5",
    label: mark("Claude Haiku 5.5 — fast, cheapest"),
  },
  { value: "claude-sonnet-5-5", label: mark("Claude Sonnet 5.5 — balanced") },
  { value: "claude-opus-5-5", label: mark("Claude Opus 5.5 — strongest") },
  { value: "claude-fable-5-2", label: "Claude Fable 5.2" },
]
const SOURCES = [
  { value: "binance", label: "Binance" },
  { value: "okx", label: "OKX" },
]
const MAJORS = ["BTC-USDT-PERP", "ETH-USDT-PERP"]

function Settings({
  snap,
  onSaved,
  onError,
}: {
  snap: Snap | null
  onSaved: (s: Snap) => void
  onError: (e: string | null) => void
}) {
  const cfg = snap?.config
  const models = MODELS.map((m) => ({ ...m, label: t(m.label) }))
  const [form, setForm] = useState<Partial<Record<string, string>>>({})
  const [key, setKey] = useState("")
  const [saving, setSaving] = useState(false)
  const [universe, setUniverse] = useState<Array<{ id: string; base: string }>>(
    MAJORS.map((id) => ({ id, base: id.split("-")[0] }))
  )

  useEffect(() => {
    call<Array<{ id: string; base: string }>>("/api/makemoney/symbols")
      .then(setUniverse)
      .catch(() => {})
  }, [])

  const picked = (form.symbols ?? "").split(",").filter(Boolean)
  const setPicked = (v: Array<string>) =>
    setForm((f) => ({ ...f, symbols: v.join(",") }))
  const symbolItems = [
    ...picked
      .filter((id) => !universe.some((u) => u.id === id))
      .map((id) => ({ id, base: id.split("-")[0] })),
    ...universe,
  ]

  useEffect(() => {
    if (!cfg) return
    setForm((f) =>
      Object.keys(f).length
        ? f
        : {
            model: cfg.model,
            symbols: cfg.symbols.join(","),
            exchange: cfg.exchange,
            starting_balance: String(cfg.starting_balance),
            max_leverage: String(cfg.max_leverage),
            risk_per_trade_pct: String(cfg.risk_per_trade_pct),
            max_positions: String(cfg.max_positions),
            interval_sec: String(cfg.interval_sec),
            taker_fee_pct: String(cfg.taker_fee_pct),
            slippage_bps: String(cfg.slippage_bps),
            auto_signal: cfg.auto_signal ? "1" : "",
            notes: cfg.notes,
          }
    )
  }, [cfg])

  const set = (k: string) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  const save = async () => {
    setSaving(true)
    try {
      await call("/api/makemoney/config", {
        api_key: key.trim(),
        model: (form.model ?? "").trim(),
        symbols: picked,
        exchange: form.exchange,
        starting_balance: Number(form.starting_balance),
        max_leverage: Number(form.max_leverage),
        risk_per_trade_pct: Number(form.risk_per_trade_pct),
        max_positions: Number(form.max_positions),
        interval_sec: Number(form.interval_sec),
        taker_fee_pct: Number(form.taker_fee_pct),
        slippage_bps: Number(form.slippage_bps),
        auto_signal: form.auto_signal === "1",
        notes: form.notes,
      })
      setKey("")
      onSaved(await call<Snap>("/api/makemoney"))
      onError(null)
    } catch (e) {
      onError((e as Error).message)
    } finally {
      setSaving(false)
    }
  }

  const field = (k: string, label: string, hint?: string, type = "text") => (
    <div className="grid gap-1">
      <Label htmlFor={`mm-${k}`}>{label}</Label>
      <Input
        id={`mm-${k}`}
        type={type}
        value={form[k] ?? ""}
        onChange={set(k)}
      />
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  )

  return (
    <Card className="h-fit">
      <CardHeader>
        <CardTitle>{t("Setup")}</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-3">
        <div className="grid gap-1">
          <Label htmlFor="mm-key">{t("Claude API key")}</Label>
          <Input
            id="mm-key"
            type="password"
            autoComplete="off"
            placeholder={
              cfg?.api_key_set
                ? t("saved {hint} — leave blank to keep", {
                    hint: cfg.api_key_hint,
                  })
                : "sk-ant-…"
            }
            value={key}
            onChange={(e) => setKey(e.target.value)}
          />
          <p className="text-xs text-muted-foreground">
            {t("Stored only on this machine in data/makemoney/config.json.")}
          </p>
        </div>
        <div className="grid gap-1">
          <Label>{t("Model")}</Label>
          <Select
            items={models}
            value={form.model ?? null}
            onValueChange={(v) =>
              v && setForm((f) => ({ ...f, model: String(v) }))
            }
          >
            <SelectTrigger aria-label={t("Model")} className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {models.map((m) => (
                <SelectItem key={m.value} value={m.value}>
                  {m.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <p className="text-xs text-muted-foreground">
            {t("Each step is one call to this model.")}
          </p>
        </div>
        <div className="grid gap-1">
          <Label>{t("Symbols")}</Label>
          <Select multiple value={picked} onValueChange={(v) => setPicked(v)}>
            <SelectTrigger aria-label={t("Symbols")} className="w-full">
              <span className="truncate">
                {picked.length
                  ? t("{n} selected — add or remove", { n: picked.length })
                  : t("Choose coins…")}
              </span>
            </SelectTrigger>
            <SelectContent className="max-h-80" alignItemWithTrigger={false}>
              {symbolItems.map((u) => (
                <SelectItem key={u.id} value={u.id}>
                  {u.base}
                  <span className="text-muted-foreground"> /USDT perp</span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {picked.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => setPicked(picked.filter((x) => x !== id))}
                className="rounded-full border px-2 py-0.5 text-xs hover:border-destructive hover:text-destructive"
                aria-label={t("Remove {id}", { id })}
              >
                {id.split("-")[0]} ×
              </button>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">
            {t("Binance USDT perpetuals, highest 24h volume first.")}
          </p>
        </div>
        <div className="grid gap-1">
          <Label>{t("Price source")}</Label>
          <Select
            items={SOURCES}
            value={form.exchange ?? null}
            onValueChange={(v) =>
              v && setForm((f) => ({ ...f, exchange: String(v) }))
            }
          >
            <SelectTrigger aria-label={t("Price source")} className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {SOURCES.map((o) => (
                <SelectItem key={o.value} value={o.value}>
                  {o.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <p className="text-xs text-muted-foreground">
            {t(
              "Chart data Haiku reads. Fills always use the Binance order book."
            )}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {field(
            "starting_balance",
            t("Starting $"),
            t("Applies on Reset"),
            "number"
          )}
          {field("max_leverage", t("Max leverage"), undefined, "number")}
          {field(
            "risk_per_trade_pct",
            t("Risk / trade %"),
            undefined,
            "number"
          )}
          {field("max_positions", t("Max positions"), undefined, "number")}
        </div>
        {field(
          "interval_sec",
          t("Step every (sec)"),
          t("Each step = one Haiku call; min 60"),
          "number"
        )}
        <div className="grid grid-cols-2 gap-3">
          {field(
            "taker_fee_pct",
            t("Taker fee %"),
            t("Binance regular: 0.05"),
            "number"
          )}
          {field(
            "slippage_bps",
            t("Slippage (bps)"),
            t("Past best bid/ask"),
            "number"
          )}
        </div>
        <div className="flex items-start justify-between gap-3 rounded-lg border p-3">
          <div className="grid gap-0.5">
            <Label htmlFor="mm-auto">{t("Auto-trade 5m signals")}</Label>
            <p className="text-xs text-muted-foreground">
              {t(
                "Open a simulated order the moment a long/short signal closes. Haiku still manages every position while the bot runs."
              )}
            </p>
          </div>
          <Switch
            id="mm-auto"
            checked={form.auto_signal === "1"}
            onCheckedChange={(v) =>
              setForm((f) => ({ ...f, auto_signal: v ? "1" : "" }))
            }
          />
        </div>
        <div className="grid gap-1">
          <Label htmlFor="mm-notes">{t("Extra instructions")}</Label>
          <Textarea
            id="mm-notes"
            rows={3}
            value={form.notes ?? ""}
            onChange={set("notes")}
          />
        </div>
        <Button onClick={save} disabled={saving || !snap}>
          {saving ? t("Saving…") : t("Save settings")}
        </Button>
      </CardContent>
    </Card>
  )
}

function EquityCurve({
  curve,
  start,
}: {
  curve: Array<[number, number]>
  start: number
}) {
  const W = 800
  const H = 160
  const pts: Array<[number, number]> = curve.length ? curve : []
  if (pts.length < 2)
    return (
      <Card>
        <CardContent className="py-8 text-center text-sm text-muted-foreground">
          {t("Equity curve appears after a couple of steps.")}
        </CardContent>
      </Card>
    )
  const vals = pts.map((p) => p[1]).concat(start)
  const lo = Math.min(...vals)
  const hi = Math.max(...vals)
  const span = hi - lo || 1
  const x = (i: number) => (i / (pts.length - 1)) * W
  const y = (v: number) => H - ((v - lo) / span) * (H - 10) - 5
  const d = pts
    .map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(p[1]).toFixed(1)}`)
    .join("")
  const up = pts[pts.length - 1][1] >= start
  return (
    <Card>
      <CardContent>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="h-40 w-full"
          preserveAspectRatio="none"
        >
          <line
            x1={0}
            x2={W}
            y1={y(start)}
            y2={y(start)}
            className="stroke-muted-foreground/40"
            strokeDasharray="4 4"
          />
          <path
            d={d}
            fill="none"
            strokeWidth={2}
            className={up ? "stroke-emerald-500" : "stroke-red-500"}
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </CardContent>
    </Card>
  )
}

function Side({ s }: { s: "long" | "short" }) {
  return (
    <span
      className={cn(
        "font-medium uppercase",
        s === "long" ? "text-emerald-500" : "text-red-500"
      )}
    >
      {s}
    </span>
  )
}

function Positions({ rows }: { rows: Array<Position> }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("Open positions")}</CardTitle>
      </CardHeader>
      <CardContent className="overflow-x-auto">
        {rows.length === 0 ? (
          <p className="text-sm text-muted-foreground">{t("Flat.")}</p>
        ) : (
          <table className="w-full min-w-[820px] text-sm whitespace-nowrap [&_td]:px-1.5 [&_th]:px-1.5 [&_th]:font-normal">
            <thead className="text-left text-xs text-muted-foreground">
              <tr>
                <th>#</th>
                <th>{t("Symbol")}</th>
                <th>{t("Side")}</th>
                <th>{t("Lev")}</th>
                <th>{t("Qty")}</th>
                <th>{t("Entry")}</th>
                <th>{t("Mark")}</th>
                <th>SL</th>
                <th>TP</th>
                <th>{t("Liq")}</th>
                <th>{t("Margin")}</th>
                <th>uPnL</th>
              </tr>
            </thead>
            <tbody className="font-mono tabular-nums">
              {rows.map((p) => (
                <tr key={p.symbol} title={p.reason} className="border-t">
                  <td className="py-1.5 text-muted-foreground">
                    #{p.id ?? "–"}
                  </td>
                  <td className="font-sans">
                    {p.symbol.replace("-USDT-PERP", "")}
                  </td>
                  <td>
                    <Side s={p.side} />
                  </td>
                  <td>{p.leverage}x</td>
                  <td>{p.qty}</td>
                  <td>{price(p.entry)}</td>
                  <td>{price(p.mark ?? p.entry)}</td>
                  <td>{price(p.stop)}</td>
                  <td>{price(p.take)}</td>
                  <td className="text-amber-500">{price(p.liq)}</td>
                  <td>${num(p.margin, 2)}</td>
                  <td className={tone(p.upnl)}>{num(p.upnl, 2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </CardContent>
    </Card>
  )
}

const EXIT_LABEL: Record<string, string> = {
  "take-profit": mark("Take-profit"),
  stop: mark("Stop-loss"),
  liquidated: mark("Liquidated"),
}

function hold(sec: number) {
  const m = Math.max(0, Math.round(sec / 60))
  if (m < 60) return `${m}m`
  const h = Math.floor(m / 60)
  return h < 48 ? `${h}h ${m % 60}m` : `${Math.floor(h / 24)}d ${h % 24}h`
}

function stamp(sec: number) {
  return new Date(sec * 1000).toLocaleString(undefined, {
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  })
}

function Trades({ rows }: { rows: Array<Trade> }) {
  const [only, setOnly] = useState("all")
  const coins = Array.from(new Set(rows.map((tr) => tr.symbol)))
  const shown = only === "all" ? rows : rows.filter((tr) => tr.symbol === only)
  const total = (k: (tr: Trade) => number) =>
    shown.reduce((a, tr) => a + k(tr), 0)
  const net = total((tr) => tr.pnl)
  const wins = shown.filter((tr) => tr.pnl > 0).length
  return (
    <Card>
      <CardHeader className="flex flex-row flex-wrap items-center gap-2">
        <CardTitle>{t("Order history")}</CardTitle>
        <span className="text-xs text-muted-foreground">
          {t("{n} orders · {w}W / {l}L", {
            n: shown.length,
            w: wins,
            l: shown.length - wins,
          })}
        </span>
        {coins.length > 1 && (
          <div className="ml-auto flex flex-wrap gap-1">
            {["all", ...coins].map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setOnly(c)}
                className={cn(
                  "rounded-md border px-2 py-0.5 font-mono text-xs",
                  only === c
                    ? "border-foreground bg-muted"
                    : "text-muted-foreground"
                )}
              >
                {c === "all" ? t("All") : c.split("-")[0]}
              </button>
            ))}
          </div>
        )}
      </CardHeader>
      <CardContent className="max-h-[32rem] overflow-auto">
        {shown.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            {t("No closed orders yet.")}
          </p>
        ) : (
          <table className="w-full min-w-[1100px] text-sm whitespace-nowrap">
            <thead className="sticky top-0 bg-card text-left text-xs text-muted-foreground">
              <tr className="[&>th]:px-1.5 [&>th]:py-1 [&>th]:font-normal">
                <th>#</th>
                <th>{t("Symbol")}</th>
                <th>{t("Side")}</th>
                <th>{t("Opened")}</th>
                <th>{t("Closed")}</th>
                <th>{t("Held")}</th>
                <th className="text-right">{t("Qty")}</th>
                <th className="text-right">{t("Lev")}</th>
                <th className="text-right">{t("Entry")}</th>
                <th className="text-right">{t("Exit")}</th>
                <th className="text-right">{t("Margin")}</th>
                <th className="text-right">{t("Gross PnL")}</th>
                <th className="text-right">{t("Fees")}</th>
                <th className="text-right">Funding</th>
                <th className="text-right">{t("Net PnL")}</th>
                <th className="text-right">ROE</th>
                <th>{t("Closed by")}</th>
              </tr>
            </thead>
            <tbody className="font-mono tabular-nums">
              {shown.map((tr) => {
                const margin = tr.margin_in ?? tr.margin
                const roe = tr.roe_pct ?? (margin ? (tr.pnl / margin) * 100 : 0)
                return (
                  <tr
                    key={`${tr.id}-${tr.closed}`}
                    className="border-t [&>td]:px-1.5 [&>td]:py-1.5"
                    title={tr.reason}
                  >
                    <td className="text-muted-foreground">#{tr.id ?? "–"}</td>
                    <td className="font-sans">
                      {tr.symbol.replace("-USDT-PERP", "")}
                    </td>
                    <td>
                      <Side s={tr.side} />
                    </td>
                    <td className="text-xs">{stamp(tr.opened)}</td>
                    <td className="text-xs">{stamp(tr.closed)}</td>
                    <td className="text-xs text-muted-foreground">
                      {hold(tr.closed - tr.opened)}
                    </td>
                    <td className="text-right">{tr.qty}</td>
                    <td className="text-right">{tr.leverage}x</td>
                    <td className="text-right">{price(tr.entry)}</td>
                    <td className="text-right">{price(tr.exit)}</td>
                    <td className="text-right">{num(margin, 2)}</td>
                    <td className={cn("text-right", tone(tr.gross_pnl ?? 0))}>
                      {tr.gross_pnl == null ? "–" : num(tr.gross_pnl, 2)}
                    </td>
                    <td className="text-right text-muted-foreground">
                      {tr.fees == null ? "–" : `-${num(tr.fees, 3)}`}
                    </td>
                    <td className={cn("text-right", tone(tr.funding ?? 0))}>
                      {num(tr.funding ?? 0, 3)}
                    </td>
                    <td
                      className={cn("text-right font-semibold", tone(tr.pnl))}
                    >
                      {tr.pnl >= 0 ? "+" : ""}
                      {num(tr.pnl, 2)}
                    </td>
                    <td className={cn("text-right", tone(roe))}>{pct(roe)}</td>
                    <td className="font-sans text-xs">
                      <span
                        className={cn(
                          "rounded px-1.5 py-0.5",
                          tr.exit_reason === "take-profit" &&
                            "bg-emerald-500/15 text-emerald-500",
                          tr.exit_reason === "stop" &&
                            "bg-red-500/15 text-red-500",
                          tr.exit_reason === "liquidated" &&
                            "bg-amber-500/15 text-amber-500",
                          !EXIT_LABEL[tr.exit_reason] &&
                            "bg-muted text-muted-foreground"
                        )}
                      >
                        {EXIT_LABEL[tr.exit_reason]
                          ? t(EXIT_LABEL[tr.exit_reason])
                          : `Haiku: ${tr.exit_reason}`}
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
            <tfoot className="sticky bottom-0 border-t-2 bg-card font-mono text-xs tabular-nums">
              <tr className="[&>td]:px-1.5 [&>td]:py-1.5">
                <td colSpan={11} className="font-sans text-muted-foreground">
                  {t("Total ({n})", { n: shown.length })}
                </td>
                <td
                  className={cn(
                    "text-right",
                    tone(total((tr) => tr.gross_pnl ?? 0))
                  )}
                >
                  {num(
                    total((tr) => tr.gross_pnl ?? 0),
                    2
                  )}
                </td>
                <td className="text-right text-muted-foreground">
                  -
                  {num(
                    total((tr) => tr.fees ?? 0),
                    3
                  )}
                </td>
                <td
                  className={cn(
                    "text-right",
                    tone(total((tr) => tr.funding ?? 0))
                  )}
                >
                  {num(
                    total((tr) => tr.funding ?? 0),
                    3
                  )}
                </td>
                <td className={cn("text-right font-semibold", tone(net))}>
                  {net >= 0 ? "+" : ""}
                  {num(net, 2)}
                </td>
                <td colSpan={2} />
              </tr>
            </tfoot>
          </table>
        )}
      </CardContent>
    </Card>
  )
}

function Log({ rows }: { rows: Array<{ t: number; msg: string }> }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("Haiku log")}</CardTitle>
      </CardHeader>
      <CardContent className="max-h-96 overflow-auto">
        {rows.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            {t("Run a step to see decisions.")}
          </p>
        ) : (
          <ul className="grid gap-1.5 text-sm">
            {rows.map((r, i) => (
              <li key={i} className="grid grid-cols-[4.5rem_1fr] gap-2">
                <span className="text-xs text-muted-foreground">
                  {ago(r.t)}
                </span>
                <span>{r.msg}</span>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  )
}
