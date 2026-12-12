import { useEffect, useRef, useState } from "react"
import type { KeyboardEvent } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  Add01Icon,
  Cancel01Icon,
  MoreHorizontalIcon,
} from "@hugeicons/core-free-icons"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { closeTarget, tabKey } from "@/lib/workspaces"
import type { Workspace } from "@/lib/workspaces"
import { cn } from "@/lib/utils"
import { t } from "@/lib/i18n"

export function WorkspaceTabs({
  workspaces,
  activeId,
  onSelect,
  onAdd,
  onClose,
  onRename,
  onDuplicate,
  onReset,
}: {
  workspaces: Array<Workspace>
  activeId: string
  onSelect: (id: string) => void
  onAdd: () => void
  onClose: (id: string) => void
  onRename: (id: string, name: string) => void
  onDuplicate: (id: string) => void
  onReset: () => void
}) {
  const [editing, setEditing] = useState<string | null>(null)
  const [draft, setDraft] = useState("")
  const [confirmReset, setConfirmReset] = useState(false)
  const tabRefs = useRef(new Map<string, HTMLElement>())
  const ids = workspaces.map((w) => w.id)
  const single = workspaces.length === 1

  useEffect(() => {
    tabRefs.current
      .get(activeId)
      ?.scrollIntoView({ block: "nearest", inline: "nearest" })
  }, [activeId])

  // Default tab names are stored in English and shown translated; a custom name has no
  // dictionary entry, so t() leaves it as typed.
  const shown = (w: Workspace) => t(w.name)

  const startEdit = (w: Workspace) => {
    setDraft(shown(w))
    setEditing(w.id)
  }

  const finishEdit = (id: string, save: boolean, refocus = true) => {
    const w = workspaces.find((x) => x.id === id)
    // An unchanged draft keeps the stored (untranslated) name.
    if (save && !(w && draft === shown(w))) onRename(id, draft)
    setEditing(null)
    if (refocus) requestAnimationFrame(() => tabRefs.current.get(id)?.focus())
  }

  const close = (id: string) => {
    const next = closeTarget(ids, id, activeId)
    onClose(id)
    requestAnimationFrame(() => tabRefs.current.get(next ?? activeId)?.focus())
  }

  const onTabKey = (e: KeyboardEvent, w: Workspace) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault()
      onSelect(w.id)
    } else if (e.key === "F2") {
      e.preventDefault()
      startEdit(w)
    } else if (e.key === "Delete" && !single) {
      e.preventDefault()
      close(w.id)
    } else {
      const to = tabKey(ids, w.id, e.key)
      if (to) {
        e.preventDefault()
        tabRefs.current.get(to)?.focus()
      }
    }
  }

  const active = workspaces.find((w) => w.id === activeId)

  return (
    <div className="flex min-w-0 items-center gap-1">
      <div
        role="tablist"
        aria-label={t("Workspaces")}
        className="flex min-w-0 items-center gap-0.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {workspaces.map((w) => {
          const isActive = w.id === activeId
          return (
            <div
              key={w.id}
              className={cn(
                "group/tab relative flex shrink-0 items-center rounded-md after:absolute after:inset-x-2 after:-bottom-px after:h-0.5 after:rounded-full after:bg-foreground after:opacity-0",
                isActive && "after:opacity-100"
              )}
            >
              {editing === w.id ? (
                <Input
                  autoFocus
                  aria-label={t("Tab name")}
                  className="h-7 w-40"
                  maxLength={32}
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onFocus={(e) => e.target.select()}
                  onBlur={() => finishEdit(w.id, true, false)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault()
                      finishEdit(w.id, true)
                    } else if (e.key === "Escape") {
                      e.preventDefault()
                      e.stopPropagation()
                      finishEdit(w.id, false)
                    }
                  }}
                />
              ) : (
                <>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    tabIndex={isActive ? 0 : -1}
                    ref={(el) => {
                      if (el) tabRefs.current.set(w.id, el)
                      else tabRefs.current.delete(w.id)
                    }}
                    onClick={() => onSelect(w.id)}
                    onDoubleClick={() => startEdit(w)}
                    onKeyDown={(e) => onTabKey(e, w)}
                    className={cn(
                      "max-w-48 truncate rounded-md py-1 pl-2.5 text-sm outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50",
                      single ? "pr-2.5" : "pr-6",
                      isActive ? "text-foreground" : "text-muted-foreground"
                    )}
                  >
                    {shown(w)}
                  </button>
                  {single ? null : (
                    <button
                      type="button"
                      tabIndex={-1}
                      aria-label={t("Close tab {name}", { name: shown(w) })}
                      onClick={() => close(w.id)}
                      className={cn(
                        "absolute right-1 grid size-4 place-items-center rounded-full text-muted-foreground hover:bg-foreground/10 hover:text-foreground",
                        isActive
                          ? "opacity-100"
                          : "opacity-0 group-focus-within/tab:opacity-100 group-hover/tab:opacity-100"
                      )}
                    >
                      <HugeiconsIcon icon={Cancel01Icon} className="size-3" />
                    </button>
                  )}
                </>
              )}
            </div>
          )
        })}
      </div>

      <Button
        variant="ghost"
        size="icon-xs"
        aria-label={t("Add chart tab")}
        onClick={onAdd}
      >
        <HugeiconsIcon icon={Add01Icon} />
      </Button>

      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="ghost"
              size="icon-xs"
              aria-label={t("Tab actions")}
            />
          }
        >
          <HugeiconsIcon icon={MoreHorizontalIcon} />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-auto">
          <DropdownMenuItem onClick={() => active && startEdit(active)}>
            {t("Rename")}
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => onDuplicate(activeId)}>
            {t("Duplicate")}
          </DropdownMenuItem>
          <DropdownMenuItem disabled={single} onClick={() => close(activeId)}>
            {t("Close")}
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            variant="destructive"
            onClick={() => setConfirmReset(true)}
          >
            {t("Restore default tabs…")}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <Dialog open={confirmReset} onOpenChange={setConfirmReset}>
        <DialogContent showCloseButton={false}>
          <DialogHeader>
            <DialogTitle>
              {workspaces.length === 1
                ? t("Restore the 4 default tabs? Your {n} tab will be replaced.", {
                    n: workspaces.length,
                  })
                : t("Restore the 4 default tabs? Your {n} tabs will be replaced.", {
                    n: workspaces.length,
                  })}
            </DialogTitle>
            <DialogDescription>{t("This cannot be undone.")}</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setConfirmReset(false)}>
              {t("Cancel")}
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                setConfirmReset(false)
                onReset()
              }}
            >
              {t("Restore")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
