import type { Severity } from "@/lib/scan"
import { mark, t } from "@/lib/i18n"

const STYLE: Record<Severity, string> = {
  high: "bg-sev-high text-background",
  medium: "bg-sev-medium text-background",
  low: "bg-sev-low text-sev-low-foreground",
}

const WORD: Record<Severity, string> = { high: mark("HIGH"), medium: mark("MED"), low: mark("LOW") }

export function SevPill({ severity }: { severity: Severity }) {
  return (
    <span className={`rounded px-1.5 py-0.5 font-mono text-[10px] tracking-wider ${STYLE[severity]}`}>
      {t(WORD[severity])}
    </span>
  )
}
