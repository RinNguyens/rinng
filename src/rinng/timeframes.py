"""Shared timeframes for every layer (no dependency on other packages)."""

from datetime import UTC, datetime, timedelta

# "M" (calendar month) has no fixed length: 30 days is its nominal size, used for bar counts
# and spacing only. Bucketing goes through `bucket_start_ms`, which uses real month starts.
_UNIT_MS = {"m": 60_000, "h": 3_600_000, "d": 86_400_000, "w": 604_800_000, "M": 2_592_000_000}


def timeframe_ms(timeframe: str) -> int:
    """Length of one timeframe, e.g. '15m', '4h', '1d', '1w' ('1M' is nominally 30 days)."""
    unit = timeframe[-1:]
    if unit not in _UNIT_MS or not timeframe[:-1].isdigit():
        raise ValueError(f"invalid timeframe: {timeframe!r}")
    return int(timeframe[:-1]) * _UNIT_MS[unit]


def bar_duration(timeframe: str) -> timedelta:
    return timedelta(milliseconds=timeframe_ms(timeframe))


_MONDAY_MS = 4 * 86_400_000  # 1970-01-05 00:00 UTC is a Monday


def bucket_start_ms(t_ms: int, timeframe: str) -> int:
    """Open time of the `timeframe` bar containing time t (ms, UTC).

    Matches resample: minutes/hours/days align to the epoch, weeks open Monday 00:00 UTC,
    months open on the 1st at 00:00 UTC (N-month bars count months from January 1970).
    """
    if timeframe.endswith("M"):
        n = int(timeframe[:-1])
        d = datetime.fromtimestamp(t_ms / 1000, UTC)
        months = (d.year - 1970) * 12 + d.month - 1
        months -= months % n
        start = datetime(1970 + months // 12, months % 12 + 1, 1, tzinfo=UTC)
        return int(start.timestamp() * 1000)
    size = timeframe_ms(timeframe)
    offset = _MONDAY_MS if timeframe.endswith("w") else 0
    return t_ms - ((t_ms - offset) % size)
