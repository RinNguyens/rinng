"""Positioning readings for the L/S chart: which side is crowded, from funding, open interest,
the global long/short account ratio and taker flow.

Each reading leans long, short or neutral:
- funding: the latest rate. >= FUNDING_HOT per period = longs pay a lot (crowded long, leans
  short); < 0 = shorts pay (crowded short, leans long).
- oi: OI and price change over the last 24 h. OI moving less than OI_FLAT = no reading;
  price up + OI up = long build (leans long), price down + OI up = short build (leans short);
  OI down = positions closing (short cover / long liquidation), no lean.
- ls: the global long/short account ratio. >= LS_CROWDED_LONG leans short, <= LS_CROWDED_SHORT
  leans long (contrarian).
- flow: taker buy share of the volume of the last FLOW_BARS candles. Above FLOW_EDGE leans long,
  below 1 - FLOW_EDGE leans short.

Context next to the plan only: they do not change its bias (rinng.web.wyckoff_plan), and the
thresholds are rules of thumb whose edge after costs is unverified. Not advice.
"""

from datetime import datetime, timedelta

import polars as pl

FUNDING_HOT = 0.0003  # 0.03% per funding period, 3x the usual 0.01% base rate
OI_FLAT = 0.01  # |OI change| under 1% in 24 h: no reading
LS_CROWDED_LONG = 2.0  # two long accounts per short (~67% long)
LS_CROWDED_SHORT = 0.8  # ~44% long
FLOW_BARS = 24
FLOW_EDGE = 0.53  # taker buy share of volume; 0.5 = balanced


def _ts(t: datetime) -> int:
    return int(t.timestamp())


def _reading(name: str, side: str, text: str) -> dict:
    return {"name": name, "side": side, "text": text}


def _before(frame: pl.DataFrame, col: str, value: str, when: datetime) -> float | None:
    f = frame.filter(pl.col(col) <= when)
    return None if f.is_empty() or f[value][-1] is None else float(f[value][-1])


def funding(f: pl.DataFrame | None) -> tuple[dict | None, dict]:
    if f is None or f.is_empty():
        return None, _reading("funding", "neutral", "no funding data")
    f = f.sort("funding_time")
    rate = float(f["rate"][-1])
    info = {
        "rate_pct": rate * 100,
        # 3 funding periods per day (8 h) on Binance / OKX USDT perps.
        "annual_pct": rate * 3 * 365 * 100,
        "avg_7d_pct": float(f.tail(21)["rate"].mean()) * 100,
        "time": _ts(f["funding_time"][-1]),
    }
    r = f"{rate * 100:+.4f}% per 8 h"
    if rate >= FUNDING_HOT:
        return info, _reading("funding", "short", f"{r}: longs pay a lot, crowded long")
    if rate < 0:
        return info, _reading("funding", "long", f"{r}: shorts pay, crowded short")
    return info, _reading("funding", "neutral", f"{r}: normal")


def open_interest(oi: pl.DataFrame | None, o: pl.DataFrame) -> tuple[dict | None, dict]:
    if oi is None or oi.is_empty():
        return None, _reading("oi", "neutral", "no open interest data")
    f = oi.sort("time")
    end, now = f["time"][-1], float(f["oi_base"][-1])
    then = _before(f, "time", "oi_base", end - timedelta(hours=24))
    px_now = _before(o, "open_time", "close", end)
    px_then = _before(o, "open_time", "close", end - timedelta(hours=24))
    oi_chg = None if not then else now / then - 1
    px_chg = None if not px_then or px_now is None else px_now / px_then - 1
    value = f["oi_value"][-1]
    info = {
        "base": now,
        "value": None if value is None else float(value),
        "chg_24h_pct": None if oi_chg is None else oi_chg * 100,
        "price_chg_24h_pct": None if px_chg is None else px_chg * 100,
        "chg_7d_pct": (
            None
            if not (w := _before(f, "time", "oi_base", end - timedelta(days=7)))
            else (now / w - 1) * 100
        ),
        "time": _ts(end),
        "state": None,
    }
    if oi_chg is None or px_chg is None:
        return info, _reading("oi", "neutral", "less than 24 h of open interest")
    moves = f"OI {oi_chg * 100:+.1f}%, price {px_chg * 100:+.1f}% in 24 h"
    if abs(oi_chg) < OI_FLAT:
        return info, _reading("oi", "neutral", f"{moves}: OI flat")
    up, more = px_chg > 0, oi_chg > 0
    if more:
        info["state"] = "long_build" if up else "short_build"
        if up:
            return info, _reading("oi", "long", f"{moves}: long build, new longs behind it")
        return info, _reading("oi", "short", f"{moves}: short build, new shorts behind it")
    info["state"] = "short_cover" if up else "long_liquidation"
    if up:
        return info, _reading("oi", "neutral", f"{moves}: short cover, rally on closing shorts")
    return info, _reading("oi", "neutral", f"{moves}: long liquidation, drop on closing longs")


def long_short(ls: pl.DataFrame | None) -> tuple[dict | None, dict]:
    if ls is None or ls.is_empty():
        return None, _reading("ls", "neutral", "no long/short account data")
    f = ls.sort("time")
    ratio = float(f["ratio"][-1])
    long_pct = f["long_pct"][-1] if "long_pct" in f.columns else None
    # OKX gives the ratio only: long share = ratio / (1 + ratio).
    share = float(long_pct) if long_pct is not None else ratio / (1 + ratio)
    day = _before(f, "time", "ratio", f["time"][-1] - timedelta(hours=24))
    info = {
        "ratio": ratio,
        "long_pct": share * 100,
        "chg_24h": None if day is None else ratio - day,
        "time": _ts(f["time"][-1]),
    }
    r = f"{ratio:.2f} ({share:.0%} of accounts long)"
    if ratio >= LS_CROWDED_LONG:
        return info, _reading("ls", "short", f"{r}: crowded long")
    if ratio <= LS_CROWDED_SHORT:
        return info, _reading("ls", "long", f"{r}: crowded short")
    return info, _reading("ls", "neutral", f"{r}: no crowd")


def taker_flow(o: pl.DataFrame) -> tuple[dict | None, dict]:
    tail = o.tail(FLOW_BARS)
    vol = float(tail["volume"].sum())
    if vol <= 0:
        return None, _reading("flow", "neutral", "no volume")
    buy = float(tail["taker_buy_volume"].sum())
    share = buy / vol
    info = {"buy_share": share, "delta": 2 * buy - vol, "bars": tail.height}
    r = f"takers bought {share:.0%} of the last {tail.height} candles' volume"
    if share > FLOW_EDGE:
        return info, _reading("flow", "long", f"{r}: buyers lead")
    if share < 1 - FLOW_EDGE:
        return info, _reading("flow", "short", f"{r}: sellers lead")
    return info, _reading("flow", "neutral", f"{r}: balanced")


def positioning(o: pl.DataFrame, ctx: dict) -> dict:
    """Readings at the last closed candle of `o`; ctx holds the funding / oi / ls frames."""
    fund, r_fund = funding(ctx.get("funding"))
    oi, r_oi = open_interest(ctx.get("oi"), o)
    ls, r_ls = long_short(ctx.get("ls"))
    flow, r_flow = taker_flow(o)
    readings = [r_fund, r_oi, r_ls, r_flow]
    score = sum({"long": 1, "short": -1}.get(r["side"], 0) for r in readings)
    return {
        "funding": fund,
        "oi": oi,
        "ls": ls,
        "flow": flow,
        "readings": readings,
        "score": score,
        "lean": "long" if score >= 2 else "short" if score <= -2 else "neutral",
    }
