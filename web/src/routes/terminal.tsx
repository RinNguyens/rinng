import { useEffect, useState, useSyncExternalStore } from "react"
import {
  Link,
  Outlet,
  createFileRoute,
  retainSearchParams,
  useLocation,
  useNavigate,
} from "@tanstack/react-router"
import { VenueIcon } from "@/components/coin-icon"
import { Pick } from "@/components/workspace-grid"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { api } from "@/lib/api"
import type { Instrument, Meta } from "@/lib/api"
import { CoinSearch } from "@/components/coin-search"
import { NewsTicker } from "@/components/news"
import { TerminalContext } from "@/components/terminal/context"
import { NETWORKS } from "@/lib/chains"
import { blockedRequests, onBlocked, pageLock } from "@/lib/guard"
import { live, useLiveState } from "@/lib/live"
import type { LiveState } from "@/lib/live"
import {
  browserStore,
  exchangeFor,
  isExchange,
  isResolved,
  needsWriteBack,
  parseSearch,
  readSavedInstrument,
  resolveInstrument,
  sectionExchange,
  sectionFromPath,
  writeSection,
} from "@/lib/terminal-nav"
import type { Current } from "@/lib/terminal-nav"
import { short, useWallet } from "@/lib/wallet"
import { useWorkspaces } from "@/lib/workspaces"
import { cn } from "@/lib/utils"
import { LangToggle } from "@/components/lang-toggle"
import { mark, t } from "@/lib/i18n"

// The build is an SPA (the static shell holds only the root), so this page always renders in the
// browser; charts and localStorage are only touched in effects, so SSR under `pnpm dev` is safe.
// This is the layout for every /terminal/* section; the coin and exchange live in the URL.
export const Route = createFileRoute("/terminal")({
  validateSearch: parseSearch,
  search: { middlewares: [retainSearchParams(["symbol", "ex"])] },
  component: Shell,
})

const INST_KEY = "rinng.instrument.v1"

const NAV = [
  { to: "/terminal/market", label: mark("Market") },
  { to: "/terminal/coin", label: mark("Coin") },
  { to: "/terminal/charts", label: mark("Charts") },
  { to: "/terminal/ls", label: "L/S" },
  { to: "/terminal/wallet", label: mark("Wallet") },
] as const

function Shell() {
  const search = Route.useSearch()
  const navigate = useNavigate()
  const pathname = useLocation({ select: (l) => l.pathname })
  const section = sectionFromPath(pathname)
  const [meta, setMeta] = useState<Meta | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [cur, setCur] = useState<Current | null>(null)
  const [failed, setFailed] = useState<{ key: string; message: string } | null>(null)
  const tabs = useWorkspaces()
  const lock = pageLock()
  const blocked = useSyncExternalStore(onBlocked, blockedRequests, blockedRequests).length

  useEffect(() => {
    api
      .meta()
      .then(setMeta)
      .catch((e: Error) => setError(e.message))
  }, [])

  useEffect(() => {
    if (meta) live.configure(meta.live)
  }, [meta])

  // Resolve the URL symbol: watchlist, then the saved coin, then the network, then saved or first.
  useEffect(() => {
    if (!meta || isResolved(search.symbol, cur)) return
    const key = search.symbol
    const saved = readSavedInstrument(browserStore())
    const local = resolveInstrument(key, meta.instruments, saved)
    if (local || key === undefined) {
      if (local) setCur({ key, inst: local })
      return
    }
    // A failed lookup still shows a coin (saved or first) but says so, and keeps the URL as asked.
    let alive = true
    api.instrument(key).then(
      (inst) => {
        if (!alive) return
        setFailed(null)
        setCur({ key, inst })
      },
      (e: Error) => {
        if (!alive) return
        const inst = resolveInstrument(undefined, meta.instruments, saved)
        if (inst) setCur({ key, inst, error: e.message })
        else setFailed({ key, message: e.message })
      }
    )
    return () => {
      alive = false
    }
    // cur is read only to skip work; the effect must re-run on the URL symbol, not on cur.
  }, [meta, search.symbol])

  const symbol = cur?.inst.id
  const exchange = cur ? sectionExchange(section, cur.inst, search.ex) : undefined

  // Canonicalise the URL (alias, missing or unlisted exchange) without a history entry.
  useEffect(() => {
    if (!cur || !needsWriteBack(search, cur, exchange)) return
    navigate({
      to: ".",
      search: (p) => ({ ...p, symbol: cur.inst.id, ex: exchange }),
      replace: true,
    })
  }, [cur, exchange, search, navigate])

  // Remember the coin, but not a fallback shown for a failed lookup.
  useEffect(() => {
    if (!cur || cur.error) return
    try {
      browserStore()?.setItem(INST_KEY, JSON.stringify(cur.inst))
    } catch {
      /* storage full */
    }
  }, [cur])

  useEffect(() => {
    if (section) writeSection(browserStore(), section)
  }, [section])

  useEffect(() => {
    if (symbol && exchange) live.select(symbol, exchange)
  }, [symbol, exchange])

  if (error) {
    return (
      <div className="grid h-svh place-items-center p-6 text-center text-sm">
        <div className="space-y-2">
          <p className="text-destructive">
            {t("Cannot reach the rinng API: {error}", { error })}
          </p>
          <p className="text-muted-foreground">
            {t("Start the backend:")}{" "}
            <code className="font-heading">uv run rinng web</code>
          </p>
        </div>
      </div>
    )
  }
  if (failed && !cur) {
    return (
      <div className="grid h-svh place-items-center p-6 text-center text-sm">
        <p role="alert" className="text-destructive">
          {t("Could not open {coin}: {message}.", {
            coin: failed.key,
            message: failed.message,
          })}
        </p>
      </div>
    )
  }
  if (!meta || !cur || !symbol || !exchange) return <div className="h-svh" />

  // User picks push a history entry so Back restores the previous coin.
  const choose = (next: Instrument) => {
    setCur({ key: next.id, inst: next })
    navigate({
      to: ".",
      search: (p) => ({ ...p, symbol: next.id, ex: exchangeFor(next, exchange) }),
    })
  }
  const setExchange = (v: string) => {
    if (isExchange(v)) navigate({ to: ".", search: (p) => ({ ...p, ex: v }) })
  }

  return (
    <div className="flex h-svh flex-col">
      <NewsTicker />
      <div className="flex min-h-0 flex-1 flex-col gap-3 p-3">
        <header className="flex flex-wrap items-center gap-2">
          <Link
            to="/"
            aria-label={t("rinng home")}
            className="mr-1 flex cursor-pointer items-center gap-2 rounded-lg pl-1 hover:opacity-80"
          >
            <img src="/logo.svg" alt="" className="size-7 rounded-lg" />
            <span className="font-heading text-sm font-semibold tracking-tight">
              rinng
            </span>
          </Link>

          <nav
            aria-label={t("Terminal sections")}
            className="flex items-center gap-0.5 rounded-4xl bg-muted p-[3px]"
          >
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="inline-flex h-7 items-center rounded-full px-3 text-xs font-medium transition-colors"
                activeProps={{
                  className: "bg-background ring-1 ring-foreground/10 dark:bg-input/40",
                }}
                inactiveProps={{ className: "hover:bg-background/50" }}
              >
                {t(n.label)}
                {n.to === "/terminal/wallet" && blocked > 0 ? (
                  <span className="ml-1.5 rounded-full bg-sev-high px-1.5 text-[10px] leading-4 text-background">
                    <span aria-hidden="true">{blocked}</span>
                    <span className="sr-only">
                      {blocked === 1
                        ? t("{n} blocked request", { n: blocked })
                        : t("{n} blocked requests", { n: blocked })}
                    </span>
                  </span>
                ) : null}
              </Link>
            ))}
          </nav>
          <LangToggle />

          {section === "wallet" ? <WalletStatus lock={lock.status} /> : null}
          {section && section !== "wallet" ? (
            <div className="ml-auto flex flex-wrap items-center gap-2">
              {section !== "market" ? (
                <>
                  <LiveBadge />
                  <CoinSearch
                    value={cur.inst}
                    watchlist={meta.instruments}
                    onSelect={choose}
                  />
                </>
              ) : null}
              <Pick
                items={meta.exchanges
                  .filter(
                    (v) =>
                      section === "market" || cur.inst[v as "binance" | "okx"] !== false
                  )
                  .map((v) => ({
                    value: v,
                    label: v === "okx" ? "OKX" : v[0].toUpperCase() + v.slice(1),
                    icon: <VenueIcon id={v} size={14} />,
                  }))}
                value={exchange}
                onChange={setExchange}
                label={t("Exchange")}
              />
            </div>
          ) : null}
        </header>

        <TerminalContext.Provider
          value={{ meta, inst: cur.inst, symbol, exchange, choose, setExchange, tabs }}
        >
          {cur.error ? (
            <p
              role="alert"
              className="shrink-0 rounded-xl bg-card px-3 py-2 text-xs ring-1 ring-foreground/10"
            >
              <span className="text-destructive">
                {t("Could not open {coin}: {message}.", {
                  coin: cur.key ?? "",
                  message: cur.error ?? "",
                })}
              </span>{" "}
              <span className="text-muted-foreground">
                {t("Showing {name} instead. Reload to try again, or pick a coin.", {
                  name: cur.inst.name,
                })}
              </span>
            </p>
          ) : null}
          <main className="flex min-h-0 flex-1 gap-3">
            <Outlet />
          </main>
        </TerminalContext.Provider>
      </div>
    </div>
  )
}

const LIVE_LABEL: Record<
  LiveState,
  { text: string; dot: string; hint: string }
> = {
  static: {
    text: mark("Static"),
    dot: "bg-muted-foreground",
    hint: mark("Stored data only. Run `rinng live` for realtime."),
  },
  connecting: {
    text: mark("Connecting"),
    dot: "bg-muted-foreground animate-pulse",
    hint: mark("Opening the live connection…"),
  },
  live: {
    text: mark("Live"),
    dot: "bg-up animate-pulse",
    hint: mark("Exchange feed updated within the last 5 seconds."),
  },
  delayed: {
    text: mark("Delayed"),
    dot: "bg-chart-2",
    hint: mark("No exchange update for 5–60 seconds."),
  },
  offline: {
    text: mark("Offline"),
    dot: "bg-down",
    hint: mark("No live data; reconnecting automatically."),
  },
}

function LiveBadge() {
  const state = useLiveState()
  const l = LIVE_LABEL[state]
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <span
            role="status"
            aria-live="polite"
            className="inline-flex h-7 items-center gap-1.5 rounded-4xl bg-muted px-2.5 text-xs font-medium"
          />
        }
      >
        <span className={cn("size-2 rounded-full", l.dot)} />
        {t(l.text)}
      </TooltipTrigger>
      <TooltipContent>{t(l.hint)}</TooltipContent>
    </Tooltip>
  )
}

const LOCK_LABEL = {
  locked: { dot: "text-pass", hint: mark("Signing is blocked: window.ethereum is locked by rinng.") },
  wrapped: {
    dot: "text-sev-medium",
    hint: mark("rinng guards its own wallet calls; the wallet pinned window.ethereum."),
  },
  absent: { dot: "text-muted-foreground", hint: mark("No browser wallet found.") },
}

// The wallet side of the bar: who is connected on which network, and the signature lock.
function WalletStatus({ lock }: { lock: keyof typeof LOCK_LABEL }) {
  const w = useWallet()
  const l = LOCK_LABEL[lock]
  const net = NETWORKS.find((n) => n.chainId === w.chainId)
  return (
    <div className="ml-auto flex items-center gap-2 text-xs">
      {w.address ? (
        <span className="inline-flex h-7 items-center rounded-4xl bg-muted px-2.5 font-medium">
          {short(w.address)} ·{" "}
          {net ? net.name : t("Chain {id} · not supported", { id: String(w.chainId) })}
        </span>
      ) : w.installed ? (
        <button
          type="button"
          onClick={w.connect}
          disabled={w.connecting}
          className="inline-flex h-7 cursor-pointer items-center rounded-4xl bg-muted px-2.5 font-medium hover:bg-muted/70"
        >
          {t("Use my wallet")}
        </button>
      ) : null}
      <Tooltip>
        <TooltipTrigger
          render={<span role="img" aria-label={t(l.hint)} className={cn("inline-flex", l.dot)} />}
        >
          <span aria-hidden="true">●</span>
        </TooltipTrigger>
        <TooltipContent>{t(l.hint)}</TooltipContent>
      </Tooltip>
    </div>
  )
}
