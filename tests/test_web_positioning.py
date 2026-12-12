"""Positioning readings of the L/S chart (rinng.web.positioning) and the L/S lens."""

from datetime import timedelta

import polars as pl
import pytest

from rinng.store.paths import DataPaths
from rinng.store.schemas import OHLCV
from rinng.store.writer import write_curated
from rinng.web import positioning as pos
from tests.analysis.helpers import T0, make_ohlcv, recent_ohlcv
from tests.test_service import no_rest, settings, svc  # noqa: F401


def _funding(rate: float) -> pl.DataFrame:
    return pl.DataFrame(
        {
            "funding_time": [T0 + timedelta(hours=8 * i) for i in range(3)],
            "rate": [0.0001] * 2 + [rate],
        }
    )


def _oi(before: float, now: float) -> pl.DataFrame:
    before, now = float(before), float(now)
    return pl.DataFrame(
        {
            "time": [T0, T0 + timedelta(hours=24)],
            "oi_base": [before, now],
            "oi_value": [before * 100, now * 100],
        }
    )


def _ls(ratio: float, long_pct: float | None = None) -> pl.DataFrame:
    return pl.DataFrame(
        {"time": [T0], "ratio": [ratio], "long_pct": [long_pct]},
        schema={"time": pl.Datetime("us", "UTC"), "ratio": pl.Float64, "long_pct": pl.Float64},
    )


@pytest.mark.parametrize(
    ("rate", "side"), [(0.0005, "short"), (-0.0001, "long"), (0.0001, "neutral")]
)
def test_funding_leans_against_the_side_that_pays(rate, side):
    info, r = pos.funding(_funding(rate))
    assert r["side"] == side
    assert info["rate_pct"] == pytest.approx(rate * 100)
    assert info["annual_pct"] == pytest.approx(rate * 3 * 365 * 100)


def test_open_interest_reads_price_and_oi_together():
    up = make_ohlcv([100.0] * 24 + [105.0])  # +5% over 24 h of 1h candles
    down = make_ohlcv([100.0] * 24 + [95.0])
    assert pos.open_interest(_oi(100, 110), up)[1]["side"] == "long"  # long build
    assert pos.open_interest(_oi(100, 110), down)[1]["side"] == "short"  # short build
    info, r = pos.open_interest(_oi(100, 90), up)
    assert r["side"] == "neutral" and info["state"] == "short_cover"
    info, r = pos.open_interest(_oi(100, 100.5), up)
    assert r["side"] == "neutral" and info["state"] is None  # OI flat
    assert info["chg_24h_pct"] == pytest.approx(0.5)


def test_long_short_ratio_is_contrarian_and_fills_the_long_share():
    assert pos.long_short(_ls(2.5, 0.71))[1]["side"] == "short"
    assert pos.long_short(_ls(0.7))[1]["side"] == "long"
    info, r = pos.long_short(_ls(1.0))
    assert r["side"] == "neutral" and info["long_pct"] == pytest.approx(50)  # ratio / (1 + ratio)


def test_taker_flow_from_buy_share():
    buy = make_ohlcv([100.0] * 30, taker_buy=[7.0] * 30)  # 70% of 10
    sell = make_ohlcv([100.0] * 30, taker_buy=[3.0] * 30)
    assert pos.taker_flow(buy)[1]["side"] == "long"
    assert pos.taker_flow(sell)[1]["side"] == "short"
    info, _ = pos.taker_flow(buy)
    assert info["bars"] == pos.FLOW_BARS and info["buy_share"] == pytest.approx(0.7)


def test_positioning_without_derivatives_data_still_reads_flow():
    out = pos.positioning(make_ohlcv([100.0] * 30, taker_buy=[7.0] * 30), {})
    assert out["funding"] is None and out["oi"] is None and out["ls"] is None
    assert [r["name"] for r in out["readings"]] == ["funding", "oi", "ls", "flow"]
    assert out["score"] == 1 and out["lean"] == "neutral"


def test_ls_lens_has_the_wyckoff_plan_and_positioning(svc, no_rest):  # noqa: F811
    svc.offline = True  # no stored funding / OI / long-short: no REST fallback either
    write_curated(DataPaths(svc.settings.data_dir), OHLCV, recent_ohlcv("1h", 24 * 62))
    ls = svc.chart("ls", "btc", "binance", "1h", 60)
    wy = svc.chart("wyckoff", "btc", "binance", "1h", 60)
    assert ls["plan"] == wy["plan"]  # same bias and setups as the Wyckoff chart and /api/plan
    assert ls["positioning"]["readings"][-1]["name"] == "flow"
    assert {lv["label"] for lv in ls["levels"]} <= {"BSL", "SSL"}
    assert any(x["name"] == "CVD" for x in ls["lines"])
