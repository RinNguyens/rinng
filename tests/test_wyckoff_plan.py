"""LONG / SHORT plan of the Wyckoff / Elliott lens."""

import polars as pl

from rinng.web import wyckoff_plan as wp
from tests.analysis.helpers import make_ohlcv


def _ranges(lo: float, hi: float, active: bool = True) -> pl.DataFrame:
    return pl.DataFrame(
        {
            "kind": ["trading_range"],
            "event_time": [0],
            "price_low": [lo],
            "price_high": [hi],
            "invalidated_at": [None if active else 1],
        }
    )


def test_setup_checks_order_and_status():
    s = wp._setup(wp.LONG, "fib", "", (95, 97), 90, 110, 115, close=100)
    assert s is not None
    assert s["entry"] == 96 and round(s["rr1"], 3) == round(14 / 6, 3)
    assert s["status"] == "wait" and s["dist"] < 0  # needs a pullback from 100 to 97
    assert wp._setup(wp.LONG, "fib", "", (95, 97), 90, 110, 115, close=96)["status"] == "in_zone"
    assert wp._setup(wp.LONG, "fib", "", (95, 97), 90, 110, 115, close=93)["status"] == "past_zone"
    assert wp._setup(wp.LONG, "fib", "", (95, 97), 90, 110, 115, close=89)["status"] == "invalid"
    # a short mirrors it
    s = wp._setup(wp.SHORT, "fib", "", (103, 105), 110, 90, 85, close=100)
    assert s is not None and s["status"] == "wait" and s["dist"] > 0
    # stop on the wrong side: no setup
    assert wp._setup(wp.LONG, "fib", "", (95, 97), 98, 110, 115, close=100) is None


def test_swings_vote():
    up = [(0, "L", 90, 1), (1, "H", 100, 2), (2, "L", 95, 3), (3, "H", 105, 4)]
    assert wp._swings(up)["side"] == "long"
    down = [(0, "H", 105, 1), (1, "L", 95, 2), (2, "H", 100, 3), (3, "L", 90, 4)]
    assert wp._swings(down)["side"] == "short"
    assert wp._swings(up[:2])["side"] == "neutral"


def test_active_range_gives_edge_trades():
    o = make_ohlcv([100.0 + (i % 5) for i in range(60)])
    piv = [(0, "L", 100, 1), (4, "H", 104, 5), (5, "L", 100, 6), (9, "H", 104, None)]
    spring = {"text": "spring", "_i": 50, "_px": 98.0}
    p = wp.plan(o, piv, [], _ranges(100, 104), [spring])
    longs = [s for s in p["setups"] if s["side"] == "long"]
    shorts = [s for s in p["setups"] if s["side"] == "short"]
    assert longs[0]["kind"] == shorts[0]["kind"] == "range"
    assert longs[0]["zone"] == [100, 101] and longs[0]["stop"] < 98  # below the spring low
    assert longs[0]["tp2"] == 104 and shorts[0]["tp2"] == 100
    assert shorts[0]["zone"] == [103, 104] and shorts[0]["stop"] > 104
    votes = {v["name"]: v["side"] for v in p["votes"]}
    assert votes["event"] == "long"  # spring 9 candles ago
    zones, levels = wp.overlays(p, 0)
    assert {z["layer"] for z in zones} == {"plan-long", "plan-short"}
    assert len(levels) == 3 * len(p["setups"])


def test_broken_range_gives_retest_long():
    o = make_ohlcv([100.0] * 30 + [110.0] * 30)
    p = wp.plan(o, [], [], _ranges(95, 105, active=False), [])
    long_ = next(s for s in p["setups"] if s["side"] == "long")
    assert long_["kind"] == "breakout"
    assert long_["zone"][0] == 105 and long_["tp2"] == 115  # measured move = range height
    assert {v["name"]: v["side"] for v in p["votes"]}["range"] == "long"


def test_setup_used_up_when_price_already_past_tp1():
    s = wp._setup(wp.SHORT, "breakout", "", (57, 60), 63, 51, 47, close=46.9)
    assert s is not None and s["status"] == "extended"
