import { LANGS, setLang, t, useLang } from "@/lib/i18n"
import { cn } from "@/lib/utils"

// EN | VI switch. `tone` "light" is for the landing page's white header.
export function LangToggle({
  className,
  tone = "dark",
}: {
  className?: string
  tone?: "dark" | "light"
}) {
  const lang = useLang()
  return (
    <div
      role="group"
      aria-label={t("Language")}
      className={cn(
        "inline-flex items-center rounded-full p-[2px] font-mono text-[10px] font-medium tracking-wider",
        tone === "light" ? "bg-black/5" : "bg-muted",
        className
      )}
    >
      {LANGS.map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          className={cn(
            "h-5 cursor-pointer rounded-full px-2 uppercase transition-colors",
            lang === l
              ? tone === "light"
                ? "bg-black text-white"
                : "bg-background text-foreground ring-1 ring-foreground/10"
              : tone === "light"
                ? "text-black/50 hover:text-black"
                : "text-muted-foreground hover:text-foreground"
          )}
        >
          {l}
        </button>
      ))}
    </div>
  )
}
