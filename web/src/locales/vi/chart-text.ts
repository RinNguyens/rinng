// Vietnamese for the text the server writes on charts (src/lib/chart-text.ts): legend lines,
// marker and zone labels, exactly as src/rinng/web/lenses.py writes them. Trading terms
// (BOS, CHoCH, OB, FVG, POC, SC, BC, UT, spring, funding, open interest) stay as they are.
export default {
  // structure
  "HH/HL, bullish BOS/CHoCH, bullish OB/FVG":
    "HH/HL, BOS/CHoCH tăng, OB/FVG tăng",
  "LH/LL, bearish BOS/CHoCH, bearish OB/FVG":
    "LH/LL, BOS/CHoCH giảm, OB/FVG giảm",
  "dashed = CHoCH (trend change); faint zones = premium/discount":
    "nét đứt = CHoCH (đổi xu hướng); vùng mờ = premium/discount",
  // liquidity
  "BSL: buy-side liquidity above (old highs)":
    "BSL: thanh khoản phía mua ở trên (các đỉnh cũ)",
  "SSL: sell-side liquidity below (old lows)":
    "SSL: thanh khoản phía bán ở dưới (các đáy cũ)",
  "EQH/EQL: equal highs/lows": "EQH/EQL: đỉnh bằng / đáy bằng",
  "line ends = taken; arrow = sweep (taken, then closed back inside)":
    "đường dừng = đã bị lấy; mũi tên = quét (bị lấy rồi đóng nến quay vào trong)",
  sweep: "quét",
  // order flow profile
  "taker buy volume": "khối lượng taker mua",
  "taker sell volume": "khối lượng taker bán",
  "POC; dotted = naked POC not yet touched":
    "POC; chấm = naked POC chưa bị chạm lại",
  "D/P/b/DD label = profile shape; number below = delta (buy − sell)":
    "nhãn D/P/b/DD = hình dạng profile; số bên dưới = delta (mua − bán)",
  // Wyckoff + Elliott
  "SC: selling climax; spring": "SC: cao trào bán; spring",
  "BC: buying climax; UT: upthrust": "BC: cao trào mua; UT: upthrust",
  "trading range (Wyckoff)": "vùng đi ngang (Wyckoff)",
  "zigzag {pct}; 1–5 = best Elliott impulse by Fibonacci fit":
    "zigzag {pct}; 1–5 = sóng đẩy Elliott khớp Fibonacci nhất",
  "A-B-C correction after the impulse; C? = not finished yet":
    "A-B-C = sóng điều chỉnh sau sóng đẩy; C? = chưa kết thúc",
  "zigzag (A-B-C)": "zigzag",
  "flat (A-B-C)": "flat",
  "expanded flat (A-B-C)": "flat mở rộng",
  // indicators
  "EMA 200; pane 1: RSI 14": "EMA 200; khung phụ 1: RSI 14",
  "pane 2: MACD histogram; pane 3: delta per candle":
    "khung phụ 2: histogram MACD; khung phụ 3: delta mỗi nến",
  // L/S
  "▲ LONG / ▼ SHORT boxes: entry zone, SL, TP1, TP2 from the plan below":
    "Hộp ▲ LONG / ▼ SHORT: vùng vào, SL, TP1, TP2 theo kế hoạch bên dưới",
  "Wyckoff trading range; purple: zigzag, 1–5 Elliott; orange: A-B-C":
    "vùng đi ngang Wyckoff; tím: zigzag, sóng 1–5 Elliott; cam: A-B-C",
  "dashed BSL / SSL: nearest {n} untaken highs above / lows below":
    "BSL / SSL nét đứt: {n} đỉnh trên / đáy dưới gần nhất chưa bị lấy",
  // derivatives
  "pane {n}: funding rate (%)": "khung phụ {n}: funding rate (%)",
  "pane {n}: open interest ({asset})": "khung phụ {n}: open interest ({asset})",
  "pane {n}: long/short account ratio":
    "khung phụ {n}: tỉ lệ tài khoản long/short",
  "pane {n}: CVD from taker buy volume":
    "khung phụ {n}: CVD từ khối lượng taker mua",
  "no funding/OI/long-short data for this range":
    "không có dữ liệu funding/OI/long-short cho khoảng này",
  // projection
  "projection for the next {n} candles: bands hold 50% / 80% / 90% of outcomes":
    "dự phóng {n} nến tới: các dải chứa 50% / 80% / 90% kết quả",
  "solid line = median path (not a direction call)":
    "đường liền = đường trung vị (không phải dự đoán hướng)",
  "dashed levels: probability price touches them within the projection window":
    "mức nét đứt: xác suất giá chạm tới trong khung dự phóng",
  "need more history to project ({n}+ candles)":
    "cần thêm lịch sử để dự phóng ({n}+ nến)",
}
