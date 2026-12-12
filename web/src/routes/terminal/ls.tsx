import { createFileRoute } from "@tanstack/react-router"
import { LsPage } from "@/components/ls/ls-page"
import { useTerminal } from "@/components/terminal/context"

export const Route = createFileRoute("/terminal/ls")({ component: Ls })

function Ls() {
  const { symbol, exchange, inst } = useTerminal()
  return (
    <LsPage
      symbol={symbol}
      exchange={exchange}
      base={inst.base}
      name={inst.name}
    />
  )
}
