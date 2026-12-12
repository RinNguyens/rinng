"""Overlays computed on history with warm-up, then cut to the chart window."""

import numpy as np

from rinng.web.lenses import clip_to, major_leg, ts
from tests.analysis.helpers import make_ohlcv


def _path(*points: tuple[float, int]) -> list[float]:
    """Piecewise-linear closes: (price, bars to reach it) after a first price."""
    out = [float(points[0][0])]
    for price, bars in points[1:]:
        out += [float(x) for x in np.linspace(out[-1], price, bars + 1)[1:]]
    return out


def test_major_leg_starts_at_the_pivot_before_the_window():
    # crash 100 -> 20, impulse to 200, then a correction that never takes out the window's low
    closes = _path((100, 0), (20, 20), (200, 40), (120, 15), (150, 5), (130, 10))
    o = make_ohlcv(closes)  # bar size is irrelevant; "1w" picks the 35% threshold
    start = ts(o["open_time"][40])  # window opens halfway up the impulse
    leg = major_leg(o, "1w", start)
    assert leg is not None
    assert leg["down"] is False
    assert leg["a"]["p"] == 20 and leg["a"]["t"] < start  # cycle low, before the window
    assert leg["b"]["p"] == 200
    # the same leg for a longer window (its low still comes before the high)
    assert major_leg(o, "1w", ts(o["open_time"][30])) == leg
    # a window opening at the high sees the later correction as its major leg
    late = major_leg(o, "1w", ts(o["open_time"][60]))
    assert late is not None and late["down"] and late["a"]["p"] == 200 and late["b"]["p"] == 120


def test_major_leg_none_without_a_prior_pivot():
    o = make_ohlcv(_path((100, 0), (130, 40)))
    assert major_leg(o, "1w", ts(o["open_time"][10])) is None


def test_clip_to_keeps_what_reaches_the_window():
    payload = {
        "markers": [{"time": 5}, {"time": 15}],
        "levels": [
            {"t0": 1, "t1": 8},  # ended before the window: dropped
            {"t0": 2, "t1": 12},  # ended inside: kept, real start time
            {"t0": 3, "t1": None},  # still active: kept
        ],
        "zones": [{"t0": 4, "t1": 9}, {"t0": 6, "t1": None}],
        "lines": [{"data": [{"time": 9, "value": 1}, {"time": 11, "value": 2}]}],
        "legend": [["", "x"]],
    }
    out = clip_to(payload, 10)
    assert out["markers"] == [{"time": 15}]
    assert out["levels"] == [{"t0": 2, "t1": 12}, {"t0": 3, "t1": None}]
    assert out["zones"] == [{"t0": 6, "t1": None}]
    assert out["lines"][0]["data"] == [{"time": 11, "value": 2}]
    assert out["legend"] == payload["legend"]
