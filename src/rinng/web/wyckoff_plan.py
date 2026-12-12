"""LONG / SHORT plan for the Wyckoff / Elliott lens: a bias from four readings and one setup per
side with entry zone, stop, two targets and reward:risk.

Readings (each votes +1 long, -1 short or 0):
- swings: the last two confirmed zigzag highs and lows; HH + HL = up, LH + LL = down.
- range: inside the last Wyckoff trading range, bottom third = long, top third = short; once the
  range is broken, a close above it = long (markup), below it = short (markdown).
- event: the latest SC / spring (long) or BC / UT (short) within EVENT_BARS candles.
- elliott: the last best impulse, if fresh: wave 5 just ended or A-B-C still forming = against
  the impulse; A-B-C complete = with it; price beyond wave 0 = count broken (no vote).
Bias: score >= 2 long, <= -2 short, otherwise wait.

Setups, per side, first that applies:
- active range: buy the bottom quarter / sell the top quarter, stop past the edge (or past the
  spring / upthrust extreme) by STOP_ATR, targets the midline and the opposite edge.
- range broken in this side's direction: retest of the broken edge, stop a third of the range
  back inside, targets 0.618 and 1.0 of the range height beyond the edge (measured move).
- otherwise a Fibonacci pullback on the latest leg in this side's direction (the fresh Elliott
  impulse P0 -> P5 if there is one): entry 0.5-0.618, stop past 0.786, targets the leg end and
  the 1.272 extension.

Rules only, on closed candles; Wyckoff / Elliott edges after costs are unverified (see
rinng.analysis.wyckoff and rinng.analysis.elliott). Not advice.
"""

from typing import Any

import numpy as np
import polars as pl

from rinng.analysis import elliott, wyckoff

EVENT_BARS = 30  # a Wyckoff event older than this many candles no longer votes
FRESH_PIVOTS = 6  # the impulse's P5 must be one of the last N zigzag pivots to vote
STOP_ATR = 0.3  # stop buffer beyond the structural level, in ATR

LONG, SHORT, FLAT = 1, -1, 0


def _vote(name: str, side: int, text: str) -> dict:
    return {"name": name, "side": {1: "long", -1: "short", 0: "neutral"}[side], "text": text}


def _px(v: float) -> str:
    return f"{v:,.1f}" if v >= 100 else f"{v:.4g}"


def _swings(piv: list[tuple]) -> dict:
    highs = [p[2] for p in piv if p[1] == "H"][-2:]
    lows = [p[2] for p in piv if p[1] == "L"][-2:]
    if len(highs) < 2 or len(lows) < 2:
        return _vote("swings", FLAT, "not enough zigzag swings yet")
    hh, hl = highs[1] > highs[0], lows[1] > lows[0]
    if hh and hl:
        return _vote("swings", LONG, "higher high + higher low: zigzag uptrend")
    if not hh and not hl:
        return _vote("swings", SHORT, "lower high + lower low: zigzag downtrend")
    mix = "higher high + lower low" if hh else "lower high + higher low"
    return _vote("swings", FLAT, f"{mix}: no clear trend")


def _last_range(ranges: pl.DataFrame) -> dict | None:
    tr = ranges.filter(pl.col("kind") == "trading_range").sort("event_time")
    if tr.is_empty():
        return None
    r = tr.tail(1).to_dicts()[0]
    return {"lo": r["price_low"], "hi": r["price_high"], "active": r["invalidated_at"] is None}


def _range_vote(rng: dict | None, close: float) -> dict:
    if rng is None:
        return _vote("range", FLAT, "no Wyckoff trading range in this window")
    lo, hi = rng["lo"], rng["hi"]
    if rng["active"]:
        pos = (close - lo) / (hi - lo) if hi > lo else 0.5
        where = f"{pos:.0%} up the range {_px(lo)}–{_px(hi)}"
        if pos <= 1 / 3:
            return _vote("range", LONG, f"{where}: near support")
        if pos >= 2 / 3:
            return _vote("range", SHORT, f"{where}: near resistance")
        return _vote("range", FLAT, f"{where}: middle, no edge")
    if close > hi:
        return _vote("range", LONG, f"closed above the broken range top {_px(hi)}: markup")
    if close < lo:
        return _vote("range", SHORT, f"closed below the broken range low {_px(lo)}: markdown")
    return _vote("range", FLAT, "back inside a range that already broke")


EVENT_TEXT = {
    "SC": (LONG, "selling climax: possible stopping action"),
    "spring": (LONG, "spring: false break of support, reclaimed"),
    "BC": (SHORT, "buying climax: possible top"),
    "UT": (SHORT, "upthrust: false break of resistance, rejected"),
}


def _event_vote(events: list[dict], n: int) -> dict:
    if not events:
        return _vote("event", FLAT, "no SC / BC / spring / UT in this window")
    e = max(events, key=lambda e: e["_i"])
    ago = n - 1 - e["_i"]
    side, text = EVENT_TEXT[e["text"]]
    if ago > EVENT_BARS:
        return _vote("event", FLAT, f"last event {e['text']} {ago} candles ago: stale")
    return _vote("event", side, f"{text} ({ago} candles ago)")


def _fresh_impulse(impulses: list[dict], piv: list[tuple], close: float) -> dict | None:
    """The last best impulse, if its P5 is recent and price has not crossed its wave 0."""
    if not impulses:
        return None
    c = impulses[-1]
    idx, prices = c["attrs"]["indices"], c["attrs"]["prices"]
    recent = [p[0] for p in piv[-FRESH_PIVOTS:]]
    if idx[-1] not in recent:
        return None
    up = c["attrs"]["direction"] == "up"
    return {
        "up": up,
        "indices": idx,
        "p0": prices[0],
        "p5": prices[-1],
        "broken": close < prices[0] if up else close > prices[0],
        "score": c["fib"]["score"],
    }


def _elliott_vote(imp: dict | None, piv: list[tuple]) -> dict:
    if imp is None:
        return _vote("elliott", FLAT, "no fresh 1–5 impulse")
    up, d = imp["up"], LONG if imp["up"] else SHORT
    name = f"{'up' if up else 'down'} impulse 1–5 ({imp['score']:.0%} Fib fit)"
    if imp["broken"]:
        return _vote("elliott", FLAT, f"{name} broken: price past wave 0 {_px(imp['p0'])}")
    abc = elliott.correction_after(imp["indices"], piv)
    if abc is None:
        return _vote("elliott", -d, f"{name} just ended: expect A-B-C against it")
    if abc["tentative"]:
        move = "bounce" if up is False else "pullback"
        return _vote("elliott", -d, f"{name}, A-B-C {move} still forming (C not done)")
    return _vote("elliott", d, f"{name}, A-B-C {abc['shape']} complete: trend may resume")


def _setup(
    side: int,
    kind: str,
    basis: str,
    zone: tuple[float, float],
    stop: float,
    tp1: float,
    tp2: float,
    close: float,
) -> dict | None:
    lo, hi = min(zone), max(zone)
    s = float(side)
    near, far = (lo, hi) if side == LONG else (hi, lo)
    # Long: stop < zone < tp1 <= tp2; short mirrored.
    if not (s * stop < s * near and s * tp1 > s * far):
        return None
    if s * tp2 < s * tp1:
        tp2 = tp1
    entry = (lo + hi) / 2
    risk = abs(entry - stop)
    if risk <= 0:
        return None
    if s * (close - stop) <= 0:
        status, dist = "invalid", None
    elif lo <= close <= hi:
        status, dist = "in_zone", 0.0
    else:
        # Long above the zone (short below it): wait for the pullback. Beyond it on the stop
        # side but not stopped out yet: entry is still possible with less room.
        far = hi if side == LONG else lo
        if s * (close - tp1) >= 0:
            # Already ran to the first target without a pullback: the setup is used up.
            status, edge = "extended", far
        elif s * (close - far) > 0:
            status, edge = "wait", far
        else:
            status, edge = "past_zone", lo if side == LONG else hi
        dist = (edge - close) / close
    return {
        "side": "long" if side == LONG else "short",
        "kind": kind,
        "basis": basis,
        "zone": [float(lo), float(hi)],
        "entry": float(entry),
        "stop": float(stop),
        "tp1": float(tp1),
        "tp2": float(tp2),
        "rr1": float(abs(tp1 - entry) / risk),
        "rr2": float(abs(tp2 - entry) / risk),
        "risk_pct": float(risk / entry),
        "status": status,
        "dist": dist,
    }


def _last_leg(piv: list[tuple], up: bool) -> tuple[float, float] | None:
    """(start, end) prices of the latest leg up (L -> H) or down (H -> L), running pivot
    included."""
    start, end = ("L", "H") if up else ("H", "L")
    for k in range(len(piv) - 1, 0, -1):
        if piv[k][1] == end and piv[k - 1][1] == start:
            return piv[k - 1][2], piv[k][2]
    return None


def _fib_setup(side: int, a: float, b: float, atr: float, close: float, basis: str) -> dict | None:
    d = b - a  # > 0 for a long leg, < 0 for a short one
    zone = (b - 0.618 * d, b - 0.5 * d)
    stop = b - 0.786 * d - side * STOP_ATR * atr
    return _setup(side, "fib", basis, zone, stop, b, b + 0.272 * d, close)


def _side_setup(
    side: int,
    rng: dict | None,
    springs: dict,
    piv: list[tuple],
    imp: dict | None,
    atr: float,
    close: float,
) -> dict | None:
    long_ = side == LONG
    if rng is not None:
        lo, hi = rng["lo"], rng["hi"]
        h = hi - lo
        if rng["active"] and h > 0:
            if long_:
                ext = min(lo, springs.get("spring", lo))
                return _setup(
                    LONG, "range", "Wyckoff range support (spring / LPS area)",
                    (lo, lo + 0.25 * h), ext - STOP_ATR * atr, lo + 0.5 * h, hi, close,
                )  # fmt: skip
            ext = max(hi, springs.get("UT", hi))
            return _setup(
                SHORT, "range", "Wyckoff range resistance (upthrust / LPSY area)",
                (hi - 0.25 * h, hi), ext + STOP_ATR * atr, lo + 0.5 * h, lo, close,
            )  # fmt: skip
        if not rng["active"] and h > 0:
            if long_ and close > hi:
                return _setup(
                    LONG, "breakout", "retest of the broken range top (back-up / LPS)",
                    (hi, hi + 0.15 * h), hi - h / 3, hi + 0.618 * h, hi + h, close,
                )  # fmt: skip
            if not long_ and close < lo:
                return _setup(
                    SHORT, "breakout", "retest of the broken range low (LPSY)",
                    (lo - 0.15 * h, lo), lo + h / 3, lo - 0.618 * h, lo - h, close,
                )  # fmt: skip
    if imp is not None and not imp["broken"] and imp["up"] == long_:
        basis = "0.5–0.618 pullback of the Elliott impulse"
        return _fib_setup(side, imp["p0"], imp["p5"], atr, close, basis)
    leg = _last_leg(piv, long_)
    if leg is None:
        return None
    basis = f"0.5–0.618 pullback of the last zigzag leg {'up' if long_ else 'down'}"
    return _fib_setup(side, leg[0], leg[1], atr, close, basis)


def plan(
    o: pl.DataFrame,
    piv: list[tuple],
    impulses: list[dict],
    ranges: pl.DataFrame,
    events: list[dict],
) -> dict:
    """The plan for the last closed candle of `o`.

    piv: zigzag pivots with the running one last (confirm index None); impulses: from
    elliott.best_impulses; ranges: wyckoff.trading_ranges; events: the lens's Wyckoff markers
    before merging (text SC / BC / spring / UT, "_i" bar index, "_px" extreme price).
    """
    high, low, close_ = (o[c].to_numpy() for c in ("high", "low", "close"))
    close = float(close_[-1])
    a = wyckoff.atr(high, low, close_, 14)
    atr = float(a[-1]) if len(a) and not np.isnan(a[-1]) else float(np.mean(high - low))
    confirmed = [p for p in piv if p[3] is not None]
    rng = _last_range(ranges)
    imp = _fresh_impulse(impulses, piv, close)
    votes = [
        _swings(confirmed),
        _range_vote(rng, close),
        _event_vote(events, o.height),
        _elliott_vote(imp, piv),
    ]
    score = sum({"long": 1, "short": -1}.get(v["side"], 0) for v in votes)
    bias = "long" if score >= 2 else "short" if score <= -2 else "wait"
    # Extremes of the springs / upthrusts of the current range, for the range stops.
    extremes: dict[str, float] = {}
    if rng is not None and rng["active"]:
        lo, hi = rng["lo"], rng["hi"]
        for e in events:
            if e["text"] == "spring" and lo - (hi - lo) <= e["_px"] <= lo:
                extremes["spring"] = min(extremes.get("spring", e["_px"]), e["_px"])
            if e["text"] == "UT" and hi <= e["_px"] <= hi + (hi - lo):
                extremes["UT"] = max(extremes.get("UT", e["_px"]), e["_px"])
    setups = [
        s
        for s in (
            _side_setup(LONG, rng, extremes, piv, imp, atr, close),
            _side_setup(SHORT, rng, extremes, piv, imp, atr, close),
        )
        if s is not None
    ]
    return {
        "close": close,
        "atr": atr,
        "score": score,
        "bias": bias,
        "votes": votes,
        "setups": setups,
    }


def overlays(p: dict, t0: int) -> tuple[list[dict], list[dict]]:
    """Entry zones and stop / target levels for the chart, from candle time t0 to the right
    edge, tagged with layer plan-long / plan-short."""
    zones: list[dict[str, Any]] = []
    levels: list[dict[str, Any]] = []
    for s in p["setups"]:
        long_ = s["side"] == "long"
        color = "#26a69a" if long_ else "#ef5350"
        tag = "L" if long_ else "S"
        layer = f"plan-{s['side']}"
        zones.append(
            {
                "t0": t0,
                "t1": None,
                "p0": s["zone"][0],
                "p1": s["zone"][1],
                "color": color,
                "label": f"{'LONG' if long_ else 'SHORT'} entry",
                "style": "solid",
                "layer": layer,
            }
        )
        for name, price, c, dash in (
            ("SL", s["stop"], "#9e9e9e", False),
            ("TP1", s["tp1"], color, True),
            ("TP2", s["tp2"], color, True),
        ):
            levels.append(
                {
                    "t0": t0,
                    "t1": None,
                    "price": price,
                    "color": c,
                    "label": f"{tag} {name} {_px(price)}",
                    "dash": dash,
                    "layer": layer,
                }
            )
    return zones, levels
