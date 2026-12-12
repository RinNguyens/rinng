import { readFileSync, readdirSync, statSync } from "node:fs"
import { join } from "node:path"
import { describe, expect, it } from "vitest"
import { fill, translate } from "@/lib/i18n"
import { VI, VI_PARTS } from "@/locales/vi"

const SRC = join(__dirname, "..")

function sources(dir: string): Array<string> {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f)
    if (statSync(p).isDirectory())
      return f === "locales" || f === "ui" ? [] : sources(p)
    return /\.tsx?$/.test(f) && !/\.test\.tsx?$/.test(f) ? [p] : []
  })
}

// Every literal key passed to t("...") or mark("...") in the app, with the file it is in. Keys must be plain
// double-quoted strings (prettier keeps them so); a template literal can't be looked up.
function keys(): Array<[string, string]> {
  const out: Array<[string, string]> = []
  for (const f of sources(SRC)) {
    const text = readFileSync(f, "utf8")
    if (!text.includes("@/lib/i18n")) continue
    for (const m of text.matchAll(/\b(?:t|mark)\(\s*("(?:[^"\\]|\\.)*")/g))
      out.push([JSON.parse(m[1]) as string, f.slice(SRC.length + 1)])
    for (const m of text.matchAll(/\bt\(\s*[`']/g))
      out.push([`<non-literal key at ${m.index}>`, f.slice(SRC.length + 1)])
  }
  return out
}

const holes = (s: string) =>
  [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort()

describe("i18n", () => {
  it("fills placeholders and leaves unknown ones", () => {
    expect(fill("{n} open of {m}", { n: 2 })).toBe("2 open of {m}")
  })

  it("falls back to the English text", () => {
    expect(translate("vi", "no such key {x}", { x: 1 })).toBe("no such key 1")
    expect(translate("en", "Language")).toBe("Language")
    expect(translate("vi", "Language")).toBe("Ngôn ngữ")
  })

  it("has a Vietnamese text for every t() key in the app", () => {
    const missing = keys().filter(([k]) => !(k in VI))
    expect(missing).toEqual([])
  })

  it("keeps the placeholders of every key", () => {
    const bad = Object.entries(VI).filter(
      ([k, v]) => holes(k).join() !== holes(v).join()
    )
    expect(bad).toEqual([])
  })

  it("gives one translation to a key found in two area files", () => {
    const seen = new Map<string, string>()
    const clash: Array<string> = []
    for (const part of Object.values(VI_PARTS))
      for (const [k, v] of Object.entries(part)) {
        if (seen.has(k) && seen.get(k) !== v) clash.push(k)
        seen.set(k, v)
      }
    expect(clash).toEqual([])
  })
})
