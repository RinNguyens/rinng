import { useEffect, useMemo, useState } from "react"
import type { DragEvent, ReactNode } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  Cancel01Icon,
  DragDropIcon,
  Maximize01Icon,
  Minimize01Icon,
} from "@hugeicons/core-free-icons"
import { ChartView } from "@/components/chart-view"
import { applyCombo, comboById } from "@/lib/combos"
import { CoinIcon } from "@/components/coin-icon"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import type { Meta } from "@/lib/api"
import type { SyncGroup } from "@/lib/chart-sync"
import {
  DAYS,
  LAYOUTS,
  MONTHLY_DAYS,
  PRESETS,
  fromPreset,
  setSlot,
  swapSlots,
} from "@/lib/workspaces"
import type { PanelCfg, Workspace } from "@/lib/workspaces"
import { cn } from "@/lib/utils"
import { t } from "@/lib/i18n"

export const DND_TYPE = "application/x-rinng"
export type DragPayload =
  | { kind: "slot"; from: number }
  | { kind: "preset"; index: number }
  | { kind: "combo"; id: string }

// Drag data is unreadable until drop, but types are visible while dragging: mark combos.
const COMBO_TYPE = "application/x-rinng-combo"

export function setDrag(e: DragEvent, p: DragPayload) {
  e.dataTransfer.setData(DND_TYPE, JSON.stringify(p))
  if (p.kind === "combo") e.dataTransfer.setData(COMBO_TYPE, p.id)
  e.dataTransfer.effectAllowed = p.kind === "slot" ? "move" : "copy"
}

type Props = {
  ws: Workspace
  meta: Meta
  symbol: string
  exchange: string
  sync: SyncGroup
  onChange: (fn: (w: Workspace) => Workspace) => void
}

export function WorkspaceGrid({
  ws,
  meta,
  symbol,
  exchange,
  sync,
  onChange,
}: Props) {
  const layout = LAYOUTS[ws.layout]
  const [over, setOver] = useState<number | null>(null)
  const [dragging, setDragging] = useState(false)
  const [comboDrag, setComboDrag] = useState(false)
  const [max, setMax] = useState<string | null>(null)

  useEffect(() => {
    // Dragging from the library and dropping outside the grid: dragend never reaches the grid, so listen on window.
    const reset = () => {
      setDragging(false)
      setOver(null)
    }
    window.addEventListener("dragend", reset)
    window.addEventListener("drop", reset)
    return () => {
      window.removeEventListener("dragend", reset)
      window.removeEventListener("drop", reset)
    }
  }, [])

  // Render in a stable id order so React does not rebuild a chart when only its slot (grid-area) changes.
  const items = useMemo(() => {
    const out: Array<{ key: string; slot: number; cfg: PanelCfg | null }> = []
    ws.slots.slice(0, layout.n).forEach((cfg, slot) => {
      out.push({ key: cfg ? cfg.id : `empty-${slot}`, slot, cfg })
    })
    return out.sort((a, b) => a.key.localeCompare(b.key))
  }, [ws.slots, layout.n])

  const maxItem = max ? items.find((i) => i.cfg?.id === max) : undefined

  function drop(e: DragEvent, slot: number) {
    e.preventDefault()
    setOver(null)
    setDragging(false)
    const raw = e.dataTransfer.getData(DND_TYPE)
    if (!raw) return
    const p = JSON.parse(raw) as DragPayload
    if (p.kind === "slot") {
      if (p.from !== slot) onChange((w) => swapSlots(w, p.from, slot))
    } else if (p.kind === "combo") {
      const combo = comboById(p.id)
      if (combo) onChange((w) => applyCombo(w, combo))
    } else {
      onChange((w) => setSlot(w, slot, fromPreset(PRESETS[p.index])))
    }
  }

  return (
    <div
      className="grid min-h-0 flex-1 gap-3"
      style={
        maxItem
          ? { gridTemplateColumns: "1fr", gridTemplateRows: "1fr" }
          : {
              gridTemplateColumns: layout.cols,
              gridTemplateRows: layout.rows,
              gridTemplateAreas: layout.areas.map((a) => `"${a}"`).join(" "),
            }
      }
      onDragEnter={(e) => {
        if (!e.dataTransfer.types.includes(DND_TYPE)) return
        setDragging(true)
        setComboDrag(e.dataTransfer.types.includes(COMBO_TYPE))
      }}
      onDragEnd={() => {
        setDragging(false)
        setOver(null)
      }}
    >
      {items.map(({ key, slot, cfg }) => {
        if (maxItem && maxItem.key !== key) return null
        return (
          <section
            key={key}
            style={maxItem ? undefined : { gridArea: `s${slot}` }}
            onDragOver={(e) => {
              if (!e.dataTransfer.types.includes(DND_TYPE)) return
              e.preventDefault()
              if (over !== slot) setOver(slot)
            }}
            onDragLeave={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node))
                setOver(null)
            }}
            onDrop={(e) => drop(e, slot)}
            className={cn(
              "relative flex min-h-[260px] min-w-0 flex-col overflow-hidden rounded-2xl bg-card ring-1 ring-foreground/10 transition-shadow",
              over === slot && "ring-2 ring-primary"
            )}
          >
            {cfg ? (
              <Panel
                cfg={cfg}
                slot={slot}
                meta={meta}
                symbol={symbol}
                exchange={exchange}
                sync={sync}
                maximized={max === cfg.id}
                onMax={() => setMax(max === cfg.id ? null : cfg.id)}
                onDragStart={() => {
                  setDragging(true)
                  setComboDrag(false)
                }}
                onChange={(next) => onChange((w) => setSlot(w, slot, next))}
              />
            ) : (
              <EmptySlot slot={slot} />
            )}
            {dragging && (cfg || comboDrag) ? (
              // Overlay while dragging: the chart canvas does not receive drag events.
              <div
                className={cn(
                  "pointer-events-none absolute inset-0 grid place-items-center bg-background/40 text-sm font-medium backdrop-blur-[1px] transition-opacity",
                  over === slot || comboDrag ? "opacity-100" : "opacity-60"
                )}
              >
                <span className="rounded-full bg-card px-3 py-1 ring-1 ring-foreground/10">
                  {comboDrag
                    ? t("Drop to load this combo into the tab")
                    : t("Drop into slot {n}", { n: slot + 1 })}
                </span>
              </div>
            ) : null}
          </section>
        )
      })}
    </div>
  )
}

function EmptySlot({ slot }: { slot: number }) {
  return (
    <div className="m-3 grid flex-1 place-items-center rounded-xl border border-dashed border-foreground/15 text-center text-sm text-muted-foreground">
      <div className="space-y-1">
        <HugeiconsIcon
          icon={DragDropIcon}
          className="mx-auto size-6 opacity-60"
        />
        <p>{t("Slot {n} is empty", { n: slot + 1 })}</p>
        <p className="text-xs">
          {t("Drag a chart from the library on the left")}
        </p>
      </div>
    </div>
  )
}

const TF_LABEL: Record<string, string> = {
  "15m": "15m",
  "1h": "1H",
  "4h": "4H",
  "1d": "1D",
  "1w": "1W",
  "1M": "1M",
}

function Panel({
  cfg,
  slot,
  meta,
  symbol,
  exchange,
  sync,
  maximized,
  onMax,
  onDragStart,
  onChange,
}: {
  cfg: PanelCfg
  slot: number
  meta: Meta
  symbol: string
  exchange: string
  sync: SyncGroup
  maximized: boolean
  onMax: () => void
  onDragStart: () => void
  onChange: (cfg: PanelCfg | null) => void
}) {
  const [status, setStatus] = useState<{
    source?: string
    error?: string
    loading: boolean
  }>({
    loading: true,
  })
  const lensItems = Object.entries(meta.lenses).map(([value, label]) => ({
    value,
    label,
  }))
  const tfItems = meta.timeframes.map((tf) => ({
    value: tf,
    label: TF_LABEL[tf] ?? tf,
  }))
  const dayItems = DAYS.map((d) => ({
    value: String(d),
    label: t("{n} days", { n: d }),
  }))
  const periodItems = [
    { value: "week", label: t("Weekly profile") },
    { value: "day", label: t("Daily profile") },
  ]
  const zigzagItems = [
    { value: "auto", label: "Zigzag auto" },
    ...["3", "5", "8", "12", "15", "20"].map((v) => ({
      value: v,
      label: `Zigzag ${v}%`,
    })),
  ]

  return (
    <>
      <header className="flex flex-wrap items-center gap-1.5 border-b border-foreground/10 px-2 py-1.5">
        <CoinIcon symbol={symbol.split("-")[0]} size={16} className="ml-1" />
        <Tooltip>
          <TooltipTrigger
            render={
              <span
                draggable
                role="button"
                aria-label={t("Drag slot {n} to another slot", { n: slot + 1 })}
                onDragStart={(e) => {
                  setDrag(e, { kind: "slot", from: slot })
                  onDragStart()
                }}
                className="grid size-7 cursor-grab place-items-center rounded-lg text-muted-foreground hover:bg-muted active:cursor-grabbing"
              />
            }
          >
            <HugeiconsIcon icon={DragDropIcon} className="size-4" />
          </TooltipTrigger>
          <TooltipContent>{t("Drag to swap with another slot")}</TooltipContent>
        </Tooltip>
        <Pick
          items={lensItems}
          value={cfg.lens}
          onChange={(v) => onChange({ ...cfg, lens: v })}
          className="font-medium"
          label={t("Lens")}
        />
        <Pick
          items={tfItems}
          value={cfg.tf}
          onChange={(v) =>
            onChange({
              ...cfg,
              tf: v,
              // A monthly chart needs years of history to have enough candles to analyse.
              days: v === "1M" ? Math.max(cfg.days, MONTHLY_DAYS) : cfg.days,
            })
          }
          label={t("Timeframe")}
        />
        <Pick
          items={dayItems}
          value={String(cfg.days)}
          onChange={(v) => onChange({ ...cfg, days: Number(v) })}
          label={t("Days")}
        />
        {cfg.lens === "profile" ? (
          <Pick
            items={periodItems}
            value={cfg.period}
            onChange={(v) =>
              onChange({ ...cfg, period: v as PanelCfg["period"] })
            }
            label={t("Profile period")}
          />
        ) : null}
        {cfg.lens === "wyckoff" ? (
          <Pick
            items={zigzagItems}
            value={cfg.zigzag ?? "auto"}
            onChange={(v) => onChange({ ...cfg, zigzag: v })}
            label={t("Zigzag threshold")}
          />
        ) : null}
        <span
          className={cn(
            "ml-auto truncate pl-2 font-heading text-[11px]",
            status.error ? "text-destructive" : "text-muted-foreground"
          )}
        >
          {status.loading
            ? t("loading…")
            : status.error
              ? t("error")
              : status.source === "live"
                ? t("live REST")
                : t("curated")}
        </span>
        <Tooltip>
          <TooltipTrigger
            render={
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label={maximized ? t("Restore") : t("Maximize")}
                onClick={onMax}
              />
            }
          >
            <HugeiconsIcon icon={maximized ? Minimize01Icon : Maximize01Icon} />
          </TooltipTrigger>
          <TooltipContent>
            {maximized ? t("Restore") : t("Maximize this slot")}
          </TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger
            render={
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label={t("Remove chart from slot")}
                onClick={() => onChange(null)}
              />
            }
          >
            <HugeiconsIcon icon={Cancel01Icon} />
          </TooltipTrigger>
          <TooltipContent>{t("Remove chart from slot")}</TooltipContent>
        </Tooltip>
      </header>
      <ChartView
        cfg={cfg}
        symbol={symbol}
        exchange={exchange}
        sync={sync}
        onStatus={setStatus}
      />
    </>
  )
}

export function Pick({
  items,
  value,
  onChange,
  className,
  label,
}: {
  items: Array<{ value: string; label: string; icon?: ReactNode }>
  value: string
  onChange: (v: string) => void
  className?: string
  label?: string
}) {
  const current = items.find((i) => i.value === value)
  return (
    <Select
      items={items}
      value={value}
      onValueChange={(v) => v != null && onChange(String(v))}
    >
      <SelectTrigger
        size="sm"
        aria-label={label}
        className={cn("h-7 gap-1.5 px-2.5 text-xs", className)}
      >
        {current?.icon}
        <SelectValue />
      </SelectTrigger>
      <SelectContent alignItemWithTrigger={false} align="start">
        {items.map((i) => (
          <SelectItem key={i.value} value={i.value} className="text-xs">
            {i.icon}
            {i.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
