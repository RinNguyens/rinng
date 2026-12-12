// Under the Wyckoff / Elliott chart: the LONG / SHORT plan from the lens (src/rinng/web/
// wyckoff_plan.py): a bias from four readings, then one setup per side with entry zone, stop,
// targets and reward:risk. The chosen side's zone and levels are drawn on the chart.
// Levels come from the last closed candle; each setup's status follows the live price.
import { useState } from "react"
import type { PlanSetup, TradePlan } from "@/lib/api"
import { useLiveQuote } from "@/lib/live"
import { setupStatus } from "@/lib/plan"
import type { PlanShow, SetupStatus } from "@/lib/plan"
import { cn } from "@/lib/utils"
import { mark, t } from "@/lib/i18n"

// Collapsed by default: the chart carries the levels; the panel holds the reasons.
const OPEN_KEY = "rinng.plan.details"

const px = (v: number) =>
  v.toLocaleString("en-US", {
    maximumFractionDigits: v >= 100 ? 1 : v >= 1 ? 4 : 6,
  })
const signed = (v: number, digits = Math.abs(v) < 0.01 ? 2 : 1) =>
  `${v >= 0 ? "+" : "−"}${Math.abs(v * 100).toFixed(digits)}%`
const SIDE_TEXT = {
  long: "text-emerald-500",
  short: "text-red-500",
  neutral: "text-muted-foreground",
  wait: "text-amber-500",
} as const

const VOTE_NAME = {
  swings: mark("Swings"),
  range: mark("Range"),
  event: mark("Event"),
  elliott: "Elliott",
} as const

const KIND = {
  range: mark("range"),
  breakout: mark("breakout retest"),
  fib: mark("Fib pullback"),
}

const SHOW_LABEL = {
  long: "Long",
  short: "Short",
  both: mark("Both"),
  off: mark("Off"),
} as const

function status(side: PlanSetup["side"], s: SetupStatus) {
  switch (s.status) {
    case "in_zone":
      return { text: t("price is in the entry zone"), cls: SIDE_TEXT[side] }
    case "wait":
      return {
        text: t("wait: needs {move} to reach the zone", {
          move: signed(s.dist ?? 0),
        }),
        cls: "text-amber-500",
      }
    case "past_zone":
      return {
        text: t("past the zone ({move} back), stop still holds", {
          move: signed(s.dist ?? 0),
        }),
        cls: "text-amber-500",
      }
    case "extended":
      return {
        text: t("used up: price already past TP1, no pullback"),
        cls: "text-muted-foreground",
      }
    default:
      return {
        text: t("invalid: price is past the stop"),
        cls: "text-muted-foreground",
      }
  }
}

function SetupCard({
  s,
  price,
  live,
  active,
  onPick,
}: {
  s: PlanSetup
  price: number
  live: boolean
  active: boolean
  onPick: () => void
}) {
  const long = s.side === "long"
  const now = live ? setupStatus(s, price) : s
  const st = status(s.side, now)
  const atClose = status(s.side, s)
  const move = (p: number) => signed((p - price) / price)
  return (
    <button
      type="button"
      onClick={onPick}
      aria-pressed={active}
      className={cn(
        "grid gap-0.5 rounded-lg border px-2.5 py-1.5 text-left transition-colors hover:bg-muted/60",
        active
          ? long
            ? "border-emerald-500/50 bg-emerald-500/5"
            : "border-red-500/50 bg-red-500/5"
          : "border-foreground/10",
        (now.status === "invalid" || now.status === "extended") && "opacity-60"
      )}
    >
      <span className="flex items-baseline gap-1.5">
        <b className={SIDE_TEXT[s.side]}>{long ? t("▲ LONG") : t("▼ SHORT")}</b>
        <span className="text-muted-foreground">{t(KIND[s.kind])}</span>
        <span
          className={cn("ml-auto", st.cls)}
          title={
            live
              ? t("At the live price. At the last close: {status}", {
                  status: atClose.text,
                })
              : t("At the last closed candle")
          }
        >
          {live ? "● " : ""}
          {st.text}
        </span>
      </span>
      <span className="truncate text-muted-foreground" title={s.basis}>
        {s.basis}
      </span>
      <span className="grid grid-cols-[auto_1fr_auto] gap-x-2 font-mono">
        <span className="text-muted-foreground">{t("Entry")}</span>
        <span className="text-foreground">
          {px(s.zone[0])} – {px(s.zone[1])}
        </span>
        <span className="text-muted-foreground">
          {t("mid {price}", { price: px(s.entry) })}
        </span>
        <span className="text-muted-foreground">SL</span>
        <span className="text-foreground">{px(s.stop)}</span>
        <span className="text-muted-foreground">
          {t("risk {pct}%", { pct: (s.risk_pct * 100).toFixed(1) })}
        </span>
        <span className="text-muted-foreground">TP1</span>
        <span className="text-foreground">
          {px(s.tp1)}{" "}
          <span className="text-muted-foreground">
            {t("({move} now)", { move: move(s.tp1) })}
          </span>
        </span>
        <span className={s.rr1 >= 1.5 ? SIDE_TEXT[s.side] : "text-amber-500"}>
          R:R {s.rr1.toFixed(1)}
        </span>
        <span className="text-muted-foreground">TP2</span>
        <span className="text-foreground">
          {px(s.tp2)}{" "}
          <span className="text-muted-foreground">
            {t("({move} now)", { move: move(s.tp2) })}
          </span>
        </span>
        <span className={s.rr2 >= 1.5 ? SIDE_TEXT[s.side] : "text-amber-500"}>
          R:R {s.rr2.toFixed(1)}
        </span>
      </span>
    </button>
  )
}

export function TradePlanPanel({
  plan,
  symbol,
  exchange,
  show,
  onShow,
}: {
  plan: TradePlan
  symbol: string
  exchange: string
  show: PlanShow
  onShow: (s: PlanShow) => void
}) {
  const { tick } = useLiveQuote(symbol, exchange)
  const live = tick != null
  const price = tick?.price ?? plan.close
  const [open, setOpen] = useState(() => {
    try {
      return localStorage.getItem(OPEN_KEY) === "1"
    } catch {
      return false
    }
  })
  const toggle = () =>
    setOpen((v) => {
      try {
        localStorage.setItem(OPEN_KEY, v ? "0" : "1")
      } catch {
        /* no storage */
      }
      return !v
    })
  const bias = plan.bias
  const total = plan.votes.length
  return (
    <div className="max-h-[45%] min-h-10 shrink-0 overflow-y-auto border-t px-3 py-1.5 text-[11px]">
      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={toggle}
          aria-expanded={open}
          className="mr-1 inline-flex items-center gap-1 font-medium hover:text-foreground"
        >
          <span
            className={cn(
              "inline-block text-muted-foreground transition-transform",
              open && "rotate-90"
            )}
          >
            ▸
          </span>
          {t("Long / Short plan")}
        </button>
        <span
          className={cn(
            "rounded px-1.5 py-0.5 font-heading font-semibold",
            bias === "long" && "bg-emerald-500/15 text-emerald-500",
            bias === "short" && "bg-red-500/15 text-red-500",
            bias === "wait" && "bg-amber-500/15 text-amber-500"
          )}
          title={t(
            "Sum of the four readings: ≥ +2 long, ≤ −2 short, otherwise wait"
          )}
        >
          {bias === "wait" ? t("WAIT") : bias.toUpperCase()}{" "}
          {plan.score > 0 ? "+" : ""}
          {plan.score}/{total}
        </span>
        <span className="text-muted-foreground">
          {t("close {price}", { price: px(plan.close) })}
          {live ? (
            <>
              {" · "}
              <span className="text-foreground">
                {t("live {price}", { price: px(price) })}
              </span>{" "}
              ({signed((price - plan.close) / plan.close, 2)})
            </>
          ) : null}{" "}
          · ATR {px(plan.atr)} ({((plan.atr / plan.close) * 100).toFixed(2)}%)
        </span>
        <span className="ml-auto inline-flex items-center gap-0.5">
          <span className="mr-1 text-muted-foreground">{t("on chart")}</span>
          {(["long", "short", "both", "off"] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => onShow(k)}
              aria-pressed={show === k}
              className={cn(
                "rounded px-1.5 py-0.5 text-muted-foreground hover:bg-muted",
                show === k && "bg-muted text-foreground",
                k === "long" && "text-emerald-500",
                k === "short" && "text-red-500"
              )}
            >
              {t(SHOW_LABEL[k])}
            </button>
          ))}
        </span>
      </div>
      {open ? (
        <>
          <ul className="mt-1 grid gap-x-4 gap-y-0.5 sm:grid-cols-2">
            {plan.votes.map((v) => (
              <li key={v.name} className="flex min-w-0 gap-1.5">
                <span className={cn("w-3 shrink-0", SIDE_TEXT[v.side])}>
                  {v.side === "long" ? "▲" : v.side === "short" ? "▼" : "•"}
                </span>
                <span className="w-12 shrink-0 text-muted-foreground">
                  {t(VOTE_NAME[v.name])}
                </span>
                <span
                  className="min-w-0 truncate text-foreground/80"
                  title={v.text}
                >
                  {v.text}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-1.5 grid gap-1.5 sm:grid-cols-2">
            {plan.setups.map((s) => (
              <SetupCard
                key={s.side}
                s={s}
                price={price}
                live={live}
                active={show === s.side || show === "both"}
                onPick={() => onShow(show === s.side ? "both" : s.side)}
              />
            ))}
          </div>
          <p className="mt-1 text-muted-foreground">
            {live
              ? t(
                  "Zones, stops and targets come from the last closed candle and are recomputed when the next one closes; ● status and % moves follow the live price. Wyckoff / Elliott edges are unverified. A plan to check, not advice: size the position from the stop."
                )
              : t(
                  "Zones, stops and targets come from the last closed candle and are recomputed when the next one closes. Wyckoff / Elliott edges are unverified. A plan to check, not advice: size the position from the stop."
                )}
          </p>
        </>
      ) : null}
    </div>
  )
}

const SHORT_STATUS = {
  in_zone: mark("in zone"),
  wait: mark("wait"),
  past_zone: mark("past zone"),
  invalid: mark("invalid"),
  extended: mark("used up"),
} as const

// Compact read-out over the chart: bias, then each setup's live status; click a setup to
// draw only it (click again for both).
export function PlanHud({
  plan,
  symbol,
  exchange,
  show,
  onShow,
}: {
  plan: TradePlan
  symbol: string
  exchange: string
  show: PlanShow
  onShow: (s: PlanShow) => void
}) {
  const { tick } = useLiveQuote(symbol, exchange)
  const price = tick?.price ?? plan.close
  const bias = plan.bias
  return (
    <div className="pointer-events-none absolute top-2 left-14 z-20 flex max-w-[calc(100%-8rem)] flex-wrap items-center gap-1 font-heading text-[11px]">
      <span
        className={cn(
          "rounded-md px-1.5 py-0.5 font-semibold shadow-sm backdrop-blur",
          bias === "long" && "bg-emerald-500/20 text-emerald-400",
          bias === "short" && "bg-red-500/20 text-red-400",
          bias === "wait" && "bg-amber-500/20 text-amber-400"
        )}
        title={t("Bias: sum of the four readings in the plan below")}
      >
        {bias === "wait" ? t("WAIT") : bias.toUpperCase()}{" "}
        {plan.score > 0 ? "+" : ""}
        {plan.score}/{plan.votes.length}
      </span>
      {plan.setups.map((s) => {
        const st = tick ? setupStatus(s, price) : s
        const on = show === s.side || show === "both"
        const long = s.side === "long"
        const dead = st.status === "invalid" || st.status === "extended"
        return (
          <button
            key={s.side}
            type="button"
            onClick={() => onShow(show === s.side ? "both" : s.side)}
            aria-pressed={on}
            className={cn(
              "pointer-events-auto rounded-md border bg-background/80 px-1.5 py-0.5 shadow-sm backdrop-blur hover:bg-muted",
              on
                ? long
                  ? "border-emerald-500/60"
                  : "border-red-500/60"
                : "border-foreground/10 opacity-70",
              dead && "opacity-50"
            )}
            title={t("{basis}. Click to draw only this side.", {
              basis: s.basis,
            })}
          >
            <b className={SIDE_TEXT[s.side]}>
              {long ? t("▲ LONG") : t("▼ SHORT")}
            </b>{" "}
            <span
              className={
                st.status === "in_zone"
                  ? SIDE_TEXT[s.side]
                  : dead
                    ? "text-muted-foreground"
                    : "text-amber-400"
              }
            >
              {tick ? "● " : ""}
              {t(SHORT_STATUS[st.status])}
              {st.status === "wait" || st.status === "past_zone"
                ? ` ${signed(st.dist ?? 0)}`
                : ""}
            </span>{" "}
            <span className="text-muted-foreground">
              {s.rr1.toFixed(1)}R / {s.rr2.toFixed(1)}R
            </span>
          </button>
        )
      })}
    </div>
  )
}
