// Vietnamese for the charts strings: English source text (exactly as passed to t()) -> Vietnamese.
// Keep {placeholders} as they are.
export default {
  // workspace header (routes/terminal/charts/$tabId.tsx)
  "Sync crosshair across charts": "Đồng bộ con trỏ giữa các biểu đồ",
  sync: "đồng bộ",
  "Chart library": "Thư viện biểu đồ",
  "Hide chart library": "Ẩn thư viện biểu đồ",
  "Show chart library": "Hiện thư viện biểu đồ",
  "Hide steps": "Ẩn các bước",
  "How to read": "Cách đọc",
  "Dismiss reading guide": "Tắt hướng dẫn đọc",

  // chart library
  Combos: "Bộ biểu đồ",
  Charts: "Biểu đồ",
  "Charts that answer one question together. Same-timeframe charts share crosshair and time.":
    "Các biểu đồ cùng trả lời một câu hỏi. Biểu đồ cùng khung thời gian dùng chung con trỏ và trục thời gian.",
  "Drag a card into a slot. Drag the handle on a chart header to swap slots.":
    "Kéo thẻ vào một ô. Kéo tay nắm trên tiêu đề biểu đồ để đổi chỗ các ô.",
  "Drag onto the grid to load here": "Kéo vào lưới để mở tại đó",
  "Open {name} in a new tab": "Mở {name} trong tab mới",
  "New tab": "Tab mới",
  "Daily profile": "Profile ngày",
  Liquidity: "Thanh khoản",
  Profile: "Profile",
  Derivatives: "Phái sinh",
  Indicators: "Chỉ báo",
  Projection: "Dự phóng",

  // projection strip (chart-view)
  "Backtest · {n} past projections": "Backtest · {n} lần dự phóng trước",
  "80% band held {held} · 50% band {half} · median direction right {hit} · skill vs. no-context baseline {skill}%":
    "Dải 80% giữ được {held} · dải 50% {half} · hướng trung vị đúng {hit} · kỹ năng so với mốc không ngữ cảnh {skill}%",
  "Next {n} candles": "{n} nến tới",
  "80% range {lo} – {hi} · median {mid} · from {analogs} closest of {pool} past setups":
    "Biên độ 80% {lo} – {hi} · trung vị {mid} · từ {analogs} mẫu gần nhất trong {pool} mẫu quá khứ",

  // drawing tools
  Crosshair: "Con trỏ",
  "Trend line": "Đường xu hướng",
  "Horizontal line (price)": "Đường ngang (giá)",
  "Fibonacci retracement": "Fibonacci thoái lui",
  Zone: "Vùng",
  "Date & price range": "Khoảng thời gian & giá",
  "Ruler (measure)": "Thước (đo)",
  Text: "Chữ",
  Brush: "Bút vẽ",
  "Auto Fibonacci (major swing, 0.618)": "Fibonacci tự động (sóng lớn, 0.618)",
  "Magnet on (snap to OHLC)": "Nam châm bật (bám OHLC)",
  "Magnet off": "Nam châm tắt",
  "Remove all drawings": "Xoá mọi hình vẽ",
  "Remove all drawings?": "Xoá mọi hình vẽ?",
  "Auto Fib · major swing": "Fib tự động · sóng lớn",
  "{n} bars": "{n} nến",

  // structure events
  "Higher high": "Đỉnh cao hơn",
  "Higher low": "Đáy cao hơn",
  "Lower high": "Đỉnh thấp hơn",
  "Lower low": "Đáy thấp hơn",
  "Bullish {label}": "{label} tăng",
  "Bearish {label}": "{label} giảm",
  "closed above {price}: trend turned up":
    "đóng trên {price}: xu hướng chuyển tăng",
  "closed above {price}: uptrend continues":
    "đóng trên {price}: xu hướng tăng tiếp diễn",
  "closed below {price}: trend turned down":
    "đóng dưới {price}: xu hướng chuyển giảm",
  "closed below {price}: downtrend continues":
    "đóng dưới {price}: xu hướng giảm tiếp diễn",
  "demand {lo} – {hi}": "cầu {lo} – {hi}",
  "supply {lo} – {hi}": "cung {lo} – {hi}",
  "at {price}": "tại {price}",
  All: "Tất cả",
  "▲ Bullish": "▲ Tăng",
  "▼ Bearish": "▼ Giảm",
  "Structure events": "Sự kiện cấu trúc",
  "newest first": "mới nhất trước",
  "No event in this window.": "Không có sự kiện nào trong khoảng dữ liệu này.",
  "now {move}": "hiện {move}",

  // Long / Short plan (trade-plan, position-overlay)
  Swings: "Swing",
  Range: "Biên độ",
  Event: "Sự kiện",
  range: "biên độ",
  "breakout retest": "retest sau breakout",
  "Fib pullback": "hồi về Fib",
  Both: "Cả hai",
  Off: "Tắt",
  "price is in the entry zone": "giá đang trong vùng điểm vào",
  "wait: needs {move} to reach the zone": "chờ: cần {move} để tới vùng",
  "past the zone ({move} back), stop still holds":
    "đã qua vùng (cách {move}), cắt lỗ vẫn giữ",
  "used up: price already past TP1, no pullback":
    "đã hết: giá đã qua TP1, không hồi lại",
  "invalid: price is past the stop": "vô hiệu: giá đã qua cắt lỗ",
  "▲ LONG": "▲ LONG",
  "▼ SHORT": "▼ SHORT",
  "At the live price. At the last close: {status}":
    "Theo giá live. Theo giá đóng gần nhất: {status}",
  "At the last closed candle": "Theo nến đã đóng gần nhất",
  Entry: "Điểm vào",
  "mid {price}": "giữa {price}",
  "risk {pct}%": "rủi ro {pct}%",
  "({move} now)": "({move} từ giá hiện tại)",
  "Long / Short plan": "Kế hoạch Long / Short",
  "Sum of the four readings: ≥ +2 long, ≤ −2 short, otherwise wait":
    "Tổng của bốn tín hiệu: ≥ +2 long, ≤ −2 short, còn lại chờ",
  WAIT: "CHỜ",
  "close {price}": "đóng {price}",
  "live {price}": "live {price}",
  "on chart": "trên biểu đồ",
  "Zones, stops and targets come from the last closed candle and are recomputed when the next one closes. Wyckoff / Elliott edges are unverified. A plan to check, not advice: size the position from the stop.":
    "Vùng, cắt lỗ và mục tiêu lấy từ nến đã đóng gần nhất và được tính lại khi nến kế tiếp đóng. Lợi thế của Wyckoff / Elliott chưa được kiểm chứng. Đây là kế hoạch để kiểm tra, không phải lời khuyên: tính khối lượng vị thế từ mức cắt lỗ.",
  "Zones, stops and targets come from the last closed candle and are recomputed when the next one closes; ● status and % moves follow the live price. Wyckoff / Elliott edges are unverified. A plan to check, not advice: size the position from the stop.":
    "Vùng, cắt lỗ và mục tiêu lấy từ nến đã đóng gần nhất và được tính lại khi nến kế tiếp đóng; trạng thái ● và % biến động theo giá live. Lợi thế của Wyckoff / Elliott chưa được kiểm chứng. Đây là kế hoạch để kiểm tra, không phải lời khuyên: tính khối lượng vị thế từ mức cắt lỗ.",
  "in zone": "trong vùng",
  wait: "chờ",
  "past zone": "qua vùng",
  invalid: "vô hiệu",
  "used up": "đã hết",
  "Bias: sum of the four readings in the plan below":
    "Thiên hướng: tổng của bốn tín hiệu trong kế hoạch bên dưới",
  "{basis}. Click to draw only this side.": "{basis}. Bấm để chỉ vẽ phía này.",
  "ENTRY {lo} – {hi}": "ĐIỂM VÀO {lo} – {hi}",
  "(used)": "(đã hết)",

  // live desk
  Structure: "Cấu trúc",
  Setups: "Setup",
  "Live desk": "Bàn live",
  "closes in {time}": "đóng sau {time}",
  Buy: "Mua",
  Sell: "Bán",
  Wait: "Chờ",
  "Leaning long": "Nghiêng về long",
  "Leaning short": "Nghiêng về short",
  "No clear edge": "Chưa rõ lợi thế",
  "Agent consensus · 5m": "Đồng thuận của agent · 5m",
  "candle {time}": "nến {time}",
  "{n} sell": "{n} bán",
  "{n} wait": "{n} chờ",
  "{n} buy": "{n} mua",
  "Setups if price gets there": "Setup nếu giá tới đó",
  "Rule-based readings of closed 5m candles, refreshed at every candle close. Touch odds come from the projection and are measured from the current price over the next {n} candles. Not trading advice.":
    "Đánh giá theo quy tắc trên các nến 5m đã đóng, cập nhật mỗi khi nến đóng. Xác suất chạm lấy từ dự phóng, tính từ giá hiện tại trong {n} nến tới. Không phải lời khuyên giao dịch.",
  "conf {pct}%": "tin cậy {pct}%",
  "Long setup": "Setup long",
  "Short setup": "Setup short",
  "with the lean · {favor}/{total} agents":
    "thuận chiều nghiêng · {favor}/{total} agent",
  "against the lean · {favor}/{total} agents":
    "ngược chiều nghiêng · {favor}/{total} agent",
  "Entry zone": "Vùng điểm vào",
  Invalidation: "Vô hiệu",
  Target: "Mục tiêu",
  "touch {p}": "chạm {p}",
  "{label} · touch {p}": "{label} · chạm {p}",
  "({p} chance price gets there).": "({p} khả năng giá tới đó).",
} satisfies Record<string, string>
