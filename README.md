# rinng

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
![Python 3.12](https://img.shields.io/badge/python-3.12-blue.svg)
![Exchanges](https://img.shields.io/badge/exchanges-Binance%20%7C%20OKX-orange.svg)

**rinng** is an open-source quant analysis toolkit for crypto USDT perpetuals on Binance and OKX.
It collects market and derivatives data, stores it locally as Parquet/DuckDB, runs a full analysis
pipeline (indicators, market structure, Smart Money Concepts, liquidity, volume profile, order flow,
Wyckoff, Elliott), backtests strategies, and shows everything in a realtime web dashboard. It also
ships matching Pine Script indicators for TradingView.

> [!WARNING]
> rinng only analyzes and backtests. It never places orders and nothing it produces is investment
> advice. Use its output at your own risk.

## Features

- **Data pipeline**: historical backfill from data.binance.vision and exchange REST APIs, a 24/7
  realtime collector (WebSocket + pollers), validation for missing or duplicate bars and cross-exchange
  checks, resampling from 1m to 15m, 1h, 4h, 1d and 1w.
- **Analysis modules**: indicators, market structure, SMC (order blocks, FVGs, BOS/CHoCH), liquidity
  pools, volume profile, order flow and delta, funding / open interest / long-short positioning,
  Wyckoff phases and Elliott waves.
- **Backtesting**: an event-driven engine with fees and slippage, baseline and SMC strategies,
  train/test splits and metric reports.
- **Forecasting**: a probability cone for the next bars and the probability of touching price levels,
  with walk-forward validation.
- **Web app**: a React dashboard with multi-pane chart tabs, drag-and-drop chart library, prebuilt
  chart combos, a live desk and a news feed, streamed over WebSocket.
- **CLI and MCP server**: ask for a coin's summary, trade desk, any analysis lens, candles or news
  from the terminal (`rinng summary BTC`) or from Claude, Cursor and other AI clients over MCP.
  Works with no stored data (it reads the exchange REST APIs).
- **Pine Script v6** overlay and oscillator indicators.
- **No API keys**: only public Binance and OKX market data is used.

## Requirements

- macOS or Linux (on Windows, use WSL2)
- [uv](https://docs.astral.sh/uv/), which installs Python 3.12 for you
- Node.js 22+ and [pnpm](https://pnpm.io/) for the web UI

## Quick start

```bash
git clone https://github.com/RinNguyens/rinng.git
cd rinng
uv sync                                    # install Python dependencies
uv run rinng check                         # test exchange connectivity
uv run rinng backfill --start 2024-01-01   # download history into data/
uv run rinng resample                      # build higher timeframes
uv run rinng analyze --timeframe 4h        # run the analysis pipeline
pnpm --dir web install && pnpm --dir web build
uv run rinng live                          # open http://127.0.0.1:8000
```

### Troubleshooting

- **`ta-lib` fails to install**: `ta-lib` 0.8.3 ships prebuilt wheels for macOS, Linux and Windows
  on Python 3.12, so this should not happen. On another platform, install the C library first
  (`brew install ta-lib` on macOS, `apt install libta-lib-dev` on Debian/Ubuntu), then rerun `uv sync`.
- **OKX connection hangs**: some networks have broken IPv6. Check your IPv6 setup or force IPv4.
- **The machine was off for more than 3 days**: run `uv run rinng backfill --start <date>` before
  `rinng live` to fill the gap.

## CLI

| Command | What it does |
|---|---|
| `rinng check` | Test both exchanges and print rate limits |
| `rinng backfill --start 2020-01-01` | Download Binance dumps + REST data, then curate |
| `rinng backfill --exchange okx --dataset klines_1m --start <date>` | Backfill one exchange or dataset |
| `rinng backfill --symbol <ID>` | Backfill a single instrument |
| `rinng resample` | Resample 1m bars to 15m, 1h, 4h, 1d, 1w |
| `rinng validate` | Check for missing/duplicate bars and compare against the exchange and the other exchange |
| `rinng analyze --timeframe 4h` | Write features and events to `data/features` and `data/events` |
| `rinng backtest --timeframe 4h --split 2025-01-01` | Run backtests with a train/test split |
| `rinng collect` | Run the realtime collector continuously |
| `rinng curate` | Move collector data into the curated store |
| `rinng live` | Collector + web app with realtime updates |
| `rinng web` | Web app over stored data only |
| `rinng dashboard` | Legacy Streamlit dashboard at http://localhost:8501 (needs `uv sync --extra dashboard`) |
| `rinng config` | Show which config file and data directory are in use |

Run any command with `uv run`, e.g. `uv run rinng check`, and add `--help` for options.

**Config and data location.** Every command takes `--config <file>`. Without it rinng uses
`$RINNG_CONFIG`, then `./configs/instruments.yaml` (inside the repo), then the copy bundled with the
package. Data goes to the config's `data_dir` (`./data` in the repo, `~/.rinng/data` with the bundled
config); set `RINNG_DATA` to put it elsewhere. So an installed `rinng` works from any folder.

Liquidations, open interest and long/short ratios cannot be fetched after the fact, so run the
collector 24/7 if you want that history. Example launchd and systemd service files are in
[deploy/](deploy/). To host the web app for others, use `deploy/rinng-live.service` (it includes the
collector) behind `deploy/Caddyfile`.

## Use from the terminal

These commands read stored data when it covers the window and otherwise call the exchange REST APIs,
so they work right after install, for any of the ~790 USDT perps. Coins can be written `BTC`,
`btcusdt`, `BTC/USDT` or `BTC-USDT-PERP`.

```bash
uv run rinng summary BTC                    # price, derivatives, structure, profile, liquidity
uv run rinng signal ETH -e okx              # 5m desk: agent votes, verdict, long/short scenarios
uv run rinng lens SOL --lens forecast --tf 4h
uv run rinng news --coin BTC
```

| Command | What it does |
|---|---|
| `rinng search <text>` | Find coins and their ids |
| `rinng summary <coin>` | Overview: price, funding, OI, long/short, 4h structure, weekly profile, liquidity, Wyckoff, momentum |
| `rinng signal <coin>` | Trade desk: six agents' votes, verdict, scenarios, projection and its walk-forward record |
| `rinng lens <coin> --lens <name> --tf <tf>` | One method: structure, liquidity, profile, wyckoff, derivatives, indicators, forecast |
| `rinng news [--coin BTC]` | Headlines with sentiment and a 24h outlook |
| `rinng status` | What is stored locally and how fresh it is |

Shared options: `--exchange/-e binance|okx`, `--json` (compact machine-readable view), `--offline`
(stored data only), `--config`. Exit codes: 0 ok, 2 bad input, 3 not enough data, 4 exchange
unreachable. When stored data is older than a few bars the output carries a warning.

## Use with AI clients (MCP)

`rinng mcp` runs an MCP server with read-only tools: `search_instruments`, `market_summary`,
`trade_desk`, `analyze_lens`, `get_candles`, `crypto_news`, `data_status`. It also has resources
explaining each method and its weaknesses (`rinng://methods/{name}`) and an `analyze_coin` prompt.
No tool places orders or needs API keys.

Claude Code:

```bash
claude mcp add rinng -- uvx --from git+https://github.com/RinNguyens/rinng rinng mcp
```

Claude Desktop, Cursor and other clients (`mcpServers` in their config file):

```json
{
  "mcpServers": {
    "rinng": {
      "command": "uvx",
      "args": ["--from", "git+https://github.com/RinNguyens/rinng", "rinng", "mcp"]
    }
  }
}
```

Installed this way, rinng uses the bundled config and reads everything from the exchanges. To use
the data stored in a clone instead, point the client at it:
`uv --directory /path/to/rinng run rinng mcp`. For clients that speak HTTP, run
`rinng mcp --http` (serves `http://127.0.0.1:8765/mcp`, local only). To try the tools by hand:
`npx @modelcontextprotocol/inspector uv run rinng mcp`.

## Web app

`rinng live` runs the collector for Binance and OKX, refreshes curated data every minute, and pushes
prices, the forming bar and closed bars to the browser over the `/ws/live` WebSocket. Heavier analysis
(SMC, profiles, Wyckoff…) is recomputed only when a bar of that timeframe closes.
See [docs/10-realtime-plan.md](docs/10-realtime-plan.md).

- **Dashboard**: price, funding, open interest, long/short, 24h delta, 4H structure, weekly volume
  profile, liquidity, momentum and Wyckoff context, with a "View chart" shortcut.
- **Terminal** (`/terminal`): four sections. **Market** ranks all perps on one exchange (funding, 24h move,
  crowding; `GET /api/market?exchange=binance|okx`, cached 30 s). **Coin** is the dashboard above. **Charts**
  holds the chart tabs. **Wallet** is a read-only Security Wallet: scan an address for risky approvals, a
  watchlist with change since the last scan, a send check, and a lock panel showing nothing can be signed.
- **Chart tabs**: layouts from 1 to 6 panes. Drag cards from the library into a pane, drag a chart's
  handle to reorder, maximize a pane. Layouts are saved in the browser.
- **Watchlist and search**: 5 default coins (BTC, SOL, ETH, BNB, LINK) with stored history. Search
  (⌘K or `/`) opens any of ~790 USDT perps on Binance/OKX; `rinng live` opens realtime feeds on
  demand for up to 8 coins at once. To add a coin permanently, edit `configs/instruments.yaml` and
  run `rinng backfill --symbol <ID>`.
- **Combos**: 7 prebuilt chart sets that each answer one question (top-down structure, value vs.
  liquidity, trend health, positioning and squeeze risk, market cycle, risk map, intraday plan), with
  a suggested reading order.
- **Projection lens**: forecast cone and level-touch probabilities with walk-forward results on the
  chart. See [docs/11-forecasting.md](docs/11-forecasting.md).

To work on the UI, run `uv run rinng web` and then `pnpm --dir web dev` (port 3000, `/api` is proxied
to port 8000).

## Project layout

| Path | Contents |
|---|---|
| `src/rinng/exchanges` | Binance and OKX adapters, rate limiting |
| `src/rinng/ingest` | Realtime collector (WebSocket, pollers), Binance dumps, backfill |
| `src/rinng/store` | Schemas, Parquet read/write, manifest, gap tracking, DuckDB, resampling |
| `src/rinng/analysis` | Indicators, structure, SMC, liquidity, volume profile, order flow, derivatives, Wyckoff, Elliott, forecasting |
| `src/rinng/pipeline` | Curate, validate, run analysis modules |
| `src/rinng/strategy`, `src/rinng/backtest` | Strategies, backtest engine, metrics, reports |
| `src/rinng/service.py`, `src/rinng/views.py` | Analysis service shared by the web app, CLI and MCP; compact views |
| `src/rinng/mcp_server.py` | MCP server (`rinng mcp`) |
| `src/rinng/live`, `src/rinng/web` | Live hub and FastAPI web API |
| `src/rinng/viz` | Plotly charts, Streamlit dashboard |
| `web/` | React frontend (TanStack Start + shadcn/ui) |
| `pine/` | Pine Script v6 indicators |
| `configs/` | Instruments, exchanges and timeframes |
| `docs/` | Research notes, architecture and roadmap |
| `data/` | Local data store (not committed) |

## Documentation

- [Docs index](docs/README.md)
- [Architecture](docs/08-architecture.md)
- [Roadmap and phase status](docs/09-phase-roadmap.md)
- [Analysis methods](docs/04-analysis-methods.md)
- [Backtesting and data](docs/05-quant-backtest-and-data.md)

## Development

```bash
uv sync                                    # includes dev dependencies
uv run pytest                              # offline tests
uv run pytest -m network                   # tests that call the real exchanges
uv run ruff check src tests && uv run ruff format --check src tests
pnpm --dir web lint && pnpm --dir web typecheck
```

## Contributing

Contributions are welcome. Fork the repo, create a branch from `dev`, and open a pull request against
`dev`. Only the maintainer merges into `dev` and `main`. See [CONTRIBUTING.md](CONTRIBUTING.md).
Bugs and feature ideas go to [Issues](https://github.com/RinNguyens/rinng/issues).

## License

[MIT](LICENSE) © 2026 Nguyễn Văn Rin
