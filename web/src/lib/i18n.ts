// UI language: English source strings, Vietnamese from src/locales/vi. Wrap any user-facing text
// in t("English text") at render time (never in a module-level constant: those are evaluated once,
// before the language is known). Placeholders: t("{n} open", { n: 3 }).
//
// The language lives in localStorage ("rinng.lang"); on first visit it follows the browser. The
// root route remounts the page when it changes (keyed on useLang()), so plain t() calls in
// components, helpers and chart labels all pick up the new language without hooks.
import { useSyncExternalStore } from "react"
import { VI } from "@/locales/vi"

export type Lang = "en" | "vi"
export const LANGS: Array<Lang> = ["en", "vi"]

const KEY = "rinng.lang"
const listeners = new Set<() => void>()

function initial(): Lang {
  try {
    const v = localStorage.getItem(KEY)
    if (v === "en" || v === "vi") return v
  } catch {
    /* no storage (SSR, private mode): fall through */
  }
  try {
    return navigator.language.toLowerCase().startsWith("vi") ? "vi" : "en"
  } catch {
    return "en"
  }
}

let current: Lang = initial()

export function getLang(): Lang {
  return current
}

export function setLang(lang: Lang) {
  if (lang === current) return
  current = lang
  try {
    localStorage.setItem(KEY, lang)
  } catch {
    /* the choice lasts for this page only */
  }
  if (typeof document !== "undefined") document.documentElement.lang = lang
  for (const f of listeners) f()
}

function subscribe(f: () => void) {
  listeners.add(f)
  return () => listeners.delete(f)
}

export function useLang(): Lang {
  return useSyncExternalStore(subscribe, getLang, () => "en")
}

export type Vars = Record<string, string | number>

export function fill(text: string, vars?: Vars): string {
  if (!vars) return text
  return text.replace(/\{(\w+)\}/g, (m, k: string) =>
    k in vars ? String(vars[k]) : m
  )
}

// Text in a given language (for tests and the few places that need both).
export function translate(lang: Lang, text: string, vars?: Vars): string {
  return fill(lang === "vi" ? (VI[text] ?? text) : text, vars)
}

// Text in the current language.
export function t(text: string, vars?: Vars): string {
  return translate(current, text, vars)
}

// Marks English text kept in a module-level constant (a nav label, a table header) that is
// translated later with t(value) at render time. Returns the text unchanged; it only lets the
// i18n test find the key.
export function mark<T extends string>(text: T): T {
  return text
}
