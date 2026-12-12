// Vietnamese dictionary, one file per area of the app so each can be edited on its own.
// A key in more than one file must have the same translation (src/lib/i18n.test.ts checks).
import chartText from "./chart-text"
import charts from "./charts"
import common from "./common"
import ls from "./ls"
import makemoney from "./makemoney"
import site from "./site"
import terminal from "./terminal"
import wallet from "./wallet"

export const VI_PARTS: Record<string, Record<string, string>> = {
  common,
  terminal,
  charts,
  chartText,
  ls,
  wallet,
  makemoney,
  site,
}

export const VI: Record<string, string> = Object.assign(
  {},
  ...Object.values(VI_PARTS)
)
