// Vietnamese for the terminal strings: English source text (exactly as passed to t()) -> Vietnamese.
// Keep {placeholders} as they are.
export default {
  // Shell
  Market: "Thị trường",
  Coin: "Coin",
  Charts: "Biểu đồ",
  Wallet: "Ví",
  "Cannot reach the rinng API: {error}":
    "Không kết nối được API rinng: {error}",
  "Start the backend:": "Khởi động backend:",
  "Could not open {coin}: {message}.": "Không mở được {coin}: {message}.",
  "rinng home": "Trang chủ rinng",
  "Terminal sections": "Các mục terminal",
  "{n} blocked request": "{n} yêu cầu bị chặn",
  "{n} blocked requests": "{n} yêu cầu bị chặn",
  Exchange: "Sàn",
  "Showing {name} instead. Reload to try again, or pick a coin.":
    "Đang hiển thị {name} thay thế. Tải lại để thử lại, hoặc chọn coin khác.",
  Static: "Tĩnh",
  "Stored data only. Run `rinng live` for realtime.":
    "Chỉ dữ liệu đã lưu. Chạy `rinng live` để có dữ liệu thời gian thực.",
  Connecting: "Đang kết nối",
  "Opening the live connection…": "Đang mở kết nối live…",
  Live: "Live",
  "Exchange feed updated within the last 5 seconds.":
    "Dữ liệu sàn cập nhật trong 5 giây qua.",
  Delayed: "Trễ",
  "No exchange update for 5–60 seconds.":
    "Không có cập nhật từ sàn trong 5–60 giây.",
  Offline: "Mất kết nối",
  "No live data; reconnecting automatically.":
    "Không có dữ liệu live; đang tự kết nối lại.",
  "Signing is blocked: window.ethereum is locked by rinng.":
    "Đã chặn ký: window.ethereum bị rinng khoá.",
  "rinng guards its own wallet calls; the wallet pinned window.ethereum.":
    "rinng bảo vệ các lệnh gọi ví của chính nó; ví đã ghim window.ethereum.",
  "No browser wallet found.": "Không tìm thấy ví trình duyệt.",
  "Chain {id} · not supported": "Chain {id} · không hỗ trợ",
  "Use my wallet": "Dùng ví của tôi",

  // Market
  All: "Tất cả",
  Watchlist: "Danh sách theo dõi",
  "Top volume": "Khối lượng cao nhất",
  bullish: "tăng",
  bearish: "giảm",
  neutral: "trung lập",
  "request failed": "yêu cầu thất bại",
  "{pct} / yr": "{pct} / năm",
  Up: "Tăng",
  Down: "Giảm",
  Highest: "Cao nhất",
  Lowest: "Thấp nhất",
  "Movers 24h": "Biến động 24h",
  "Funding extremes": "Funding cực trị",
  "Crowding (L/S)": "Mức đông (L/S)",
  "News outlook": "Triển vọng tin tức",
  "News outlook unavailable": "Chưa có triển vọng tin tức",
  "Filter coins…": "Lọc coin…",
  "Filter coins": "Lọc coin",
  "updated {ago}": "cập nhật {ago}",
  "Could not refresh market data: {error}. Showing data from {ago}.":
    "Không làm mới được dữ liệu thị trường: {error}. Đang hiển thị dữ liệu từ {ago}.",
  "Could not load market data: {error}. No coins are shown.":
    "Không tải được dữ liệu thị trường: {error}. Không có coin nào được hiển thị.",
  "No coin matches “{q}”.": "Không có coin nào khớp “{q}”.",
  "Clear filter": "Xoá bộ lọc",
  "Star a coin to add it here.": "Gắn sao cho coin để thêm vào đây.",
  "No coins.": "Không có coin.",
  Price: "Giá",
  "Vol 24h": "KL 24h",
  "Funding / 8h": "Funding / 8h",
  "Not collected for this coin. Add it to configs/instruments.yaml.":
    "Chưa thu thập cho coin này. Thêm nó vào configs/instruments.yaml.",
  "Star {coin}": "Gắn sao {coin}",
  "Open {coin}": "Mở {coin}",
  "≈ {pct} / year": "≈ {pct} / năm",

  // Coin dashboard
  "Remove from watchlist": "Bỏ khỏi danh sách theo dõi",
  "Add to watchlist": "Thêm vào danh sách theo dõi",
  "1H candle closed {ago}": "Nến 1H đóng {ago}",
  "24h low {price}": "Thấp 24h {price}",
  "24h high {price}": "Cao 24h {price}",
  "Funding (per 8h)": "Funding (mỗi 8h)",
  predicted: "dự kiến",
  "last settled": "kỳ đã chốt",
  "7d avg {pct}%": "TB 7 ngày {pct}%",
  "Positive: longs pay shorts.": "Dương: bên long trả cho bên short.",
  "no data": "không có dữ liệu",
  "Open interest": "Open interest (OI)",
  "Long / short accounts": "Tài khoản long / short",
  "long {pct}%": "long {pct}%",
  "short {pct}%": "short {pct}%",
  "Ratio of accounts, not position size.":
    "Tỷ lệ số tài khoản, không phải quy mô vị thế.",
  "24h taker delta": "Delta taker 24h",
  "Volume 24h {vol}": "Khối lượng 24h {vol}",
  "Aggressive buys − aggressive sells ({pct}% volume)":
    "Mua chủ động − bán chủ động ({pct}% khối lượng)",
  "Figures describe market state from closed candles; not trading advice.":
    "Số liệu mô tả trạng thái thị trường từ các nến đã đóng; không phải lời khuyên giao dịch.",
  "next in {time}": "kỳ tới sau {time}",
  Projection: "Dự phóng",
  "4H · next {n} candles": "4H · {n} nến tới",
  "Median after 7 days": "Trung vị sau 7 ngày",
  "{p}% range": "Biên độ {p}%",
  "Chance of touching within 7 days": "Xác suất chạm trong 7 ngày",
  "No key level inside the projection window.":
    "Không có mức giá quan trọng nào trong khung dự phóng.",
  "How reliable is this?": "Độ tin cậy ra sao?",
  "Re-run on {n} past moments using only data available then: the 80% band contained the real outcome {c80}% of the time, the 50% band {c50}%.":
    "Chạy lại tại {n} thời điểm trong quá khứ chỉ với dữ liệu có lúc đó: dải 80% chứa kết quả thực {c80}% số lần, dải 50% là {c50}%.",
  "The median got the direction right {hit} of the time, so treat the bands as a range of likely outcomes, not a direction call.":
    "Trung vị đoán đúng hướng {hit} số lần, nên hãy xem các dải là biên độ kết quả có thể xảy ra, không phải dự báo hướng.",

  // News
  Bullish: "Tăng",
  Bearish: "Giảm",
  Neutral: "Trung lập",
  "no tag": "không có thẻ",
  NEW: "MỚI",
  "Market news": "Tin thị trường",
  "24h news sentiment {score} from {n} headlines (keyword rules)":
    "Tâm lý tin tức 24h {score} từ {n} tiêu đề (quy tắc từ khoá)",
  "News · {label}": "Tin tức · {label}",
  "{n} in 24h": "{n} trong 24h",
  "Market-moving news": "Tin tác động thị trường",
  "keyword-scored · updated {ago} ago":
    "chấm điểm theo từ khoá · cập nhật {ago} trước",
  "No important news for {coin} yet.": "Chưa có tin quan trọng cho {coin}.",

  // Coin search
  watchlist: "theo dõi",
  "Instrument: {coin}. Search coins": "Mã: {coin}. Tìm coin",
  "Search coins": "Tìm coin",
  "Any USDT perpetual listed on Binance or OKX":
    "Mọi hợp đồng perpetual USDT trên Binance hoặc OKX",
  "Search any coin: XRP, DOGE, PEPE…": "Tìm coin bất kỳ: XRP, DOGE, PEPE…",
  "Searching…": "Đang tìm…",
  "No USDT perpetual matches.": "Không có perpetual USDT nào khớp.",
  "Binance & OKX perpetuals": "Perpetual Binance & OKX",
  Recent: "Gần đây",
  "Open as chart tab": "Mở thành tab biểu đồ",

  // Workspaces
  Workspaces: "Không gian làm việc",
  "Tab name": "Tên tab",
  "Close tab {name}": "Đóng tab {name}",
  "Add chart tab": "Thêm tab biểu đồ",
  "Tab actions": "Thao tác tab",
  Rename: "Đổi tên",
  Duplicate: "Nhân bản",
  "Restore default tabs…": "Khôi phục tab mặc định…",
  "Restore the 4 default tabs? Your {n} tab will be replaced.":
    "Khôi phục 4 tab mặc định? {n} tab hiện có sẽ bị thay thế.",
  "Restore the 4 default tabs? Your {n} tabs will be replaced.":
    "Khôi phục 4 tab mặc định? {n} tab hiện có sẽ bị thay thế.",
  "This cannot be undone.": "Không thể hoàn tác.",
  Restore: "Khôi phục",
  Overview: "Tổng quan",
  "{name} copy": "{name} (bản sao)",
  "Tab {n}": "Tab {n}",
  "Drop to load this combo into the tab": "Thả để nạp combo này vào tab",
  "Drop into slot {n}": "Thả vào ô {n}",
  "Slot {n} is empty": "Ô {n} đang trống",
  "Drag a chart from the library on the left":
    "Kéo một biểu đồ từ thư viện bên trái",
  "{n} days": "{n} ngày",
  "Weekly profile": "Profile tuần",
  "Daily profile": "Profile ngày",
  "Drag slot {n} to another slot": "Kéo ô {n} sang ô khác",
  "Drag to swap with another slot": "Kéo để đổi chỗ với ô khác",
  Lens: "Góc nhìn",
  Timeframe: "Khung thời gian",
  Days: "Số ngày",
  "Profile period": "Chu kỳ profile",
  "Zigzag threshold": "Ngưỡng zigzag",
  "loading…": "đang tải…",
  error: "lỗi",
  "live REST": "REST live",
  curated: "đã lưu",
  Maximize: "Phóng to",
  "Maximize this slot": "Phóng to ô này",
  "Remove chart from slot": "Gỡ biểu đồ khỏi ô",

  // Layouts
  Single: "Một ô",
  "2 columns": "2 cột",
  "2 rows": "2 hàng",
  "1 large + 2": "1 lớn + 2",
  "1 + 2 halves": "1 + 2 nửa",
  "3 columns": "3 cột",
  "1 top + 3": "1 trên + 3",

  // Chart presets
  "SMC structure": "Cấu trúc SMC",
  "Swing, BOS/CHoCH, OB, FVG, premium/discount":
    "Swing, BOS/CHoCH, OB, FVG, premium/discount",
  "SMC structure 1M": "Cấu trúc SMC 1M",
  "Monthly swings, BOS/CHoCH, OB, FVG over the whole history":
    "Swing tháng, BOS/CHoCH, OB, FVG trên toàn bộ lịch sử",
  Liquidity: "Thanh khoản",
  "BSL/SSL, EQH/EQL, sweep": "BSL/SSL, EQH/EQL, sweep",
  "Weekly volume profile": "Volume profile tuần",
  "Buy/sell profile, POC, D/P/b/DD, naked POC":
    "Profile mua/bán, POC, D/P/b/DD, naked POC",
  "Weekly volume profile (1D)": "Volume profile tuần (1D)",
  "One profile per week on 1D candles": "Mỗi tuần một profile trên nến 1D",
  "Wyckoff / Elliott": "Wyckoff / Elliott",
  "SC/BC, spring/UT, trading range, zigzag":
    "SC/BC, spring/UT, trading range, zigzag",
  "Derivatives & CVD": "Phái sinh & CVD",
  "Funding, OI, long/short, CVD": "Funding, OI, long/short, CVD",
  "Probability cone, median path, touch odds for key levels":
    "Nón xác suất, đường trung vị, xác suất chạm các mức quan trọng",
  Indicators: "Chỉ báo",
  "EMA 21/50/200, RSI, MACD, delta": "EMA 21/50/200, RSI, MACD, delta",

  // Chart combos
  "Structure on the left; value and Wyckoff/Elliott phase on the right.":
    "Cấu trúc bên trái; vùng giá trị và pha Wyckoff/Elliott bên phải.",
  "SMC structure: trend, last BOS/CHoCH and the major-swing Fibonacci (0.618 golden pocket).":
    "Cấu trúc SMC: xu hướng, BOS/CHoCH gần nhất và Fibonacci của swing lớn (golden pocket 0.618).",
  "Volume profile: is the 0.618 level backed by a POC or value-area edge?":
    "Volume profile: mức 0.618 có được POC hoặc mép value area củng cố không?",
  "Wyckoff / Elliott: which phase or wave price is in, and whether a pullback to 0.618 fits it.":
    "Wyckoff / Elliott: giá đang ở pha hay sóng nào, và một nhịp hồi về 0.618 có phù hợp không.",
  "Top-down structure": "Cấu trúc từ trên xuống",
  "Which way is the higher-timeframe trend, and where is price inside it?":
    "Xu hướng khung lớn đi hướng nào, và giá đang ở đâu trong đó?",
  "1D: read the trend (HH/HL or LH/LL) and whether price sits in premium or discount.":
    "1D: đọc xu hướng (HH/HL hay LH/LL) và giá đang ở vùng premium hay discount.",
  "Check the last BOS/CHoCH; a lower-timeframe CHoCH against it is only a pullback until 1D breaks too.":
    "Xem BOS/CHoCH gần nhất; một CHoCH khung nhỏ ngược chiều chỉ là nhịp hồi cho đến khi 1D cũng phá.",
  "Liquidity: find the nearest BSL/SSL; with-trend moves usually run the liquidity on the far side first.":
    "Thanh khoản: tìm BSL/SSL gần nhất; nhịp đi theo xu hướng thường quét thanh khoản phía xa trước.",
  "Value vs. liquidity": "Giá trị và thanh khoản",
  "Where has the market accepted price, and where are the stops resting?":
    "Thị trường đã chấp nhận giá ở đâu, và các lệnh cắt lỗ đang nằm ở đâu?",
  "Profile: POC and value area show accepted prices; D = balance, P/b = one-sided, DD = value moved.":
    "Profile: POC và value area cho thấy vùng giá được chấp nhận; D = cân bằng, P/b = một chiều, DD = giá trị đã dịch chuyển.",
  "Liquidity: BSL/SSL outside value are the likely targets of a move out of balance.":
    "Thanh khoản: BSL/SSL ngoài vùng giá trị là mục tiêu khả dĩ khi giá thoát cân bằng.",
  "Naked POCs and untouched equal highs/lows act as magnets; both charts share the 1D time axis.":
    "Naked POC và các đỉnh/đáy bằng nhau chưa bị chạm đóng vai trò nam châm; hai biểu đồ dùng chung trục thời gian 1D.",
  "Trend health": "Sức khoẻ xu hướng",
  "Is the move backed by momentum, volume and positioning?":
    "Nhịp đi có được động lượng, khối lượng và vị thế ủng hộ không?",
  "Structure: confirm the trend and the last break.":
    "Cấu trúc: xác nhận xu hướng và lần phá gần nhất.",
  "Indicators: price vs. EMA 21/50/200, RSI divergence and MACD fading against new highs/lows.":
    "Chỉ báo: giá so với EMA 21/50/200, phân kỳ RSI và MACD yếu dần khi giá lập đỉnh/đáy mới.",
  "Derivatives: rising OI with price = new positions; CVD diverging from price = weak follow-through.":
    "Phái sinh: OI tăng cùng giá = vị thế mới; CVD phân kỳ với giá = lực đi tiếp yếu.",
  "Positioning & squeeze risk": "Vị thế & rủi ro squeeze",
  "Is leverage crowded on one side, and where would a squeeze run to?":
    "Đòn bẩy có dồn về một phía không, và một cú squeeze sẽ chạy tới đâu?",
  "Derivatives: high funding + rising OI + skewed long/short = crowded side.":
    "Phái sinh: funding cao + OI tăng + long/short lệch = phía đang đông.",
  "Liquidity: the crowded side's stops sit beyond the nearest BSL/SSL; that is where a squeeze ends.":
    "Thanh khoản: cắt lỗ của phía đông nằm sau BSL/SSL gần nhất; đó là nơi cú squeeze kết thúc.",
  "Daily profile: P/b days and delta show who was aggressive during the build-up.":
    "Profile ngày: các ngày P/b và delta cho thấy bên nào chủ động trong giai đoạn tích luỹ vị thế.",
  "Market cycle": "Chu kỳ thị trường",
  "Accumulation, markup, distribution or markdown?":
    "Tích luỹ, tăng giá, phân phối hay giảm giá?",
  "1D Wyckoff: SC/BC and trading ranges mark where the phase changed.":
    "Wyckoff 1D: SC/BC và các trading range đánh dấu nơi pha thay đổi.",
  "Weekly profile: value building inside a range supports accumulation/distribution.":
    "Profile tuần: giá trị hình thành trong range ủng hộ tích luỹ/phân phối.",
  "Wyckoff: spring or upthrust at the range edge is the trigger to watch.":
    "Wyckoff: spring hoặc upthrust ở mép range là tín hiệu kích hoạt cần theo dõi.",
  "Risk map": "Bản đồ rủi ro",
  "How far can price reasonably travel, and which levels are in reach?":
    "Giá có thể đi xa tới đâu một cách hợp lý, và những mức nào trong tầm với?",
  "Projection: the 80% band is a realistic range for the next 7 days; it does not call direction.":
    "Dự phóng: dải 80% là biên độ thực tế cho 7 ngày tới; nó không dự báo hướng.",
  "Liquidity and profile: levels inside the band are in reach; the touch odds are printed on the projection.":
    "Thanh khoản và profile: các mức trong dải là trong tầm với; xác suất chạm được ghi trên dự phóng.",
  "Levels outside the 90% band need a regime change (news, breakout) to be reached.":
    "Các mức ngoài dải 90% cần một thay đổi trạng thái (tin tức, breakout) mới tới được.",
  "Intraday plan": "Kế hoạch trong ngày",
  "What matters for the next 12–48 hours?":
    "Điều gì quan trọng trong 12–48 giờ tới?",
  "Daily profile: yesterday's POC/VA are today's reference levels.":
    "Profile ngày: POC/VA của hôm qua là mức tham chiếu của hôm nay.",
  "Liquidity and indicators: sweeps of local highs/lows with RSI divergence mark exhaustion.":
    "Thanh khoản và chỉ báo: quét đỉnh/đáy cục bộ kèm phân kỳ RSI báo hiệu cạn lực.",
  "Projection: keep plans inside the 80% band.":
    "Dự phóng: giữ kế hoạch trong dải 80%.",

  // Time
  "{n}s ago": "{n} giây trước",
  "{n}m ago": "{n} phút trước",
  "{n}h ago": "{n} giờ trước",
  "{n}d ago": "{n} ngày trước",
} satisfies Record<string, string>
