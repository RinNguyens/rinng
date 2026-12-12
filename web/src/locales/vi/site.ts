// Vietnamese for the site strings: English source text (exactly as passed to t()) -> Vietnamese.
// Keep {placeholders} as they are.
export default {
  // landing: page head
  "rinng: open-source quant analysis for crypto perpetuals":
    "rinng: phân tích định lượng mã nguồn mở cho futures crypto",
  "rinng reads every USDT perpetual on Binance and OKX through market structure, Smart Money Concepts, liquidity, volume profile, order flow and Wyckoff, on your own machine, from public data.":
    "rinng đọc mọi cặp USDT perpetual trên Binance và OKX qua cấu trúc thị trường, Smart Money Concepts, thanh khoản, volume profile, dòng lệnh và Wyckoff, ngay trên máy của bạn, từ dữ liệu công khai.",
  // landing: header and hero
  Pipeline: "Quy trình",
  Modules: "Mô-đun",
  Combos: "Bộ biểu đồ",
  "Wallet check": "Kiểm tra ví",
  "Quick start": "Bắt đầu nhanh",
  "Skip to content": "Đến nội dung chính",
  "rinng, back to top": "rinng, về đầu trang",
  "Quant\nAnalysis\nToolkit": "Bộ công cụ\nPhân tích\nĐịnh lượng",
  "Reading crypto perpetuals\nthrough structure, liquidity\nand order flow.":
    "Đọc futures crypto\nqua cấu trúc, thanh khoản\nvà dòng lệnh.",
  "Reading crypto\nperpetuals through\nstructure and flow.":
    "Đọc futures crypto\nqua cấu trúc\nvà dòng lệnh.",
  Main: "Chính",
  Mobile: "Di động",
  "Close menu": "Đóng menu",
  "Open menu": "Mở menu",
  "Pause motion": "Dừng chuyển động",
  "Play motion": "Bật chuyển động",
  "Quant analysis for\ncrypto perpetuals.":
    "Phân tích định lượng\ncho futures crypto.",
  "rinng reads all ~790 USDT perps on Binance and OKX for structure, liquidity and order flow, on your machine.":
    "rinng đọc trọn ~790 cặp USDT perp trên Binance và OKX: cấu trúc, thanh khoản, dòng lệnh. Ngay trên máy của bạn.",
  "Open the terminal": "Mở terminal",
  "What does rinng do?": "rinng làm gì?",
  "One toolkit for\nreading the tape": "Một bộ công cụ\nđể đọc thị trường",
  "An open-source quant toolkit for USDT perpetuals. It collects public market data, keeps it on your disk, and shows its work on every chart. No API keys, and it never places an order.":
    "Bộ công cụ định lượng mã nguồn mở cho USDT perpetual. Thu thập dữ liệu thị trường công khai, lưu ngay trên ổ đĩa của bạn và cho thấy cách tính trên từng biểu đồ. Không cần API key, không bao giờ đặt lệnh.",
  Collect: "Thu thập",
  Analyse: "Phân tích",
  "Check a wallet": "Kiểm tra ví",
  // landing: pipeline
  "One pipeline from exchange data to a full market read":
    "Một quy trình, từ dữ liệu sàn đến bức tranh toàn cảnh thị trường",
  "How the collector works": "Bộ thu thập hoạt động thế nào",
  "Pause the flow": "Dừng luồng",
  "Play the flow": "Chạy luồng",
  Store: "Lưu trữ",
  Read: "Đọc",
  "Backfill years of history, then a 24/7 collector keeps every bar, funding print and liquidation.":
    "Nạp lại nhiều năm lịch sử, rồi bộ thu thập chạy 24/7 giữ lại từng nến, từng kỳ funding và từng lệnh thanh lý.",
  "Bars land as Parquet on your disk, queried with DuckDB and checked against the other exchange.":
    "Nến được lưu dạng Parquet ngay trên ổ đĩa của bạn, truy vấn bằng DuckDB và đối chiếu với sàn còn lại.",
  "Nine modules write features and events for every timeframe from 15m to 1w.":
    "Chín mô-đun tính đặc trưng và sự kiện cho mọi khung thời gian, từ 15m đến 1w.",
  "The terminal streams the forming bar; heavier reads refresh when a bar closes.":
    "Terminal cập nhật nến đang chạy theo thời gian thực; các phân tích nặng hơn làm mới khi nến đóng.",
  "USDT perps": "USDT perp",
  Collector: "Bộ thu thập",
  "Local store": "Kho cục bộ",
  Analysis: "Phân tích",
  "9 modules": "9 mô-đun",
  "Live charts": "Biểu đồ live",
  Backtests: "Backtest",
  "Fees, slippage": "Phí, trượt giá",
  "Binance and OKX feed the rinng collector, a local Parquet and DuckDB store and nine analysis modules, which serve the web terminal, backtests and Pine Script indicators.":
    "Binance và OKX cấp dữ liệu cho bộ thu thập của rinng, kho Parquet và DuckDB cục bộ và chín mô-đun phân tích, phục vụ web terminal, backtest và chỉ báo Pine Script.",
  // landing: analysis modules
  "Analysis modules": "Mô-đun phân tích",
  "Nine analysis lenses on one chart, each computed on your machine":
    "Chín góc nhìn phân tích trên một biểu đồ, tất cả tính ngay trên máy bạn",
  "It describes the market\nIt does not trade it":
    "Mô tả thị trường\nKhông giao dịch thay bạn",
  "Open source": "Mã nguồn mở",
  "Local-first": "Chạy cục bộ",
  "Read-only": "Chỉ đọc",
  "Lens {n}": "Góc nhìn {n}",
  Play: "Chạy",
  Pause: "Dừng",
  "Market structure": "Cấu trúc thị trường",
  Liquidity: "Thanh khoản",
  "Order flow": "Dòng lệnh",
  Derivatives: "Phái sinh",
  "Elliott waves": "Sóng Elliott",
  Forecast: "Dự báo",
  "Swing highs and lows, the trend they make and every break of structure.":
    "Đỉnh và đáy swing, xu hướng chúng tạo nên và mọi lần phá cấu trúc.",
  "Order blocks, fair value gaps, BOS and CHoCH, drawn where they formed.":
    "Order block, FVG, BOS và CHoCH, vẽ đúng nơi chúng hình thành.",
  "Equal highs and lows, and the pools of stops resting beyond them.":
    "Đỉnh bằng, đáy bằng và những cụm lệnh cắt lỗ nằm chờ phía sau.",
  "Where volume traded: point of control, value area, high and low nodes.":
    "Khối lượng khớp ở đâu: POC, value area, các node cao và thấp.",
  "Buy and sell delta for every bar and its running total against price.":
    "Delta mua bán của từng nến và tổng luỹ kế so với giá.",
  "Funding, open interest and long/short ratios from Binance and OKX.":
    "Funding, open interest (OI) và tỷ lệ long/short từ Binance và OKX.",
  "Accumulation and distribution phases, springs and upthrusts.":
    "Các pha tích luỹ và phân phối, Spring và Upthrust.",
  "Impulse and correction counts on confirmed swings.":
    "Đếm sóng impulse và điều chỉnh trên các swing đã xác nhận.",
  "A probability cone for the next bars and the odds of touching each level.":
    "Nón xác suất cho các nến kế tiếp và khả năng chạm từng mức giá.",
  "EQL · stops": "EQL · cắt lỗ",
  "{name}, drawn as a diagram": "{name}, minh hoạ dạng sơ đồ",
  // landing: chart combos
  "Chart combos": "Bộ biểu đồ",
  "Seven chart combos, each built to answer one question":
    "Bảy bộ biểu đồ, mỗi bộ trả lời một câu hỏi",
  "Each opens as a tab of linked charts with a suggested reading order.":
    "Mỗi bộ mở thành một tab biểu đồ liên kết, kèm thứ tự đọc gợi ý.",
  "In the terminal": "Trong terminal",
  "Open a combo from the chart library": "Mở một bộ biểu đồ từ thư viện",
  // landing: quick start
  "From clone to live charts in six commands":
    "Từ clone đến biểu đồ live chỉ với sáu lệnh",
  "Runs on": "Chạy trên",
  "macOS or Linux": "macOS hoặc Linux",
  Needs: "Cần",
  Data: "Dữ liệu",
  "Public Binance and OKX": "Binance và OKX công khai",
  Licence: "Giấy phép",
  "rinng only analyses and backtests. It never places an order, and nothing it shows is investment advice.":
    "rinng chỉ phân tích và backtest. rinng không bao giờ đặt lệnh, và không gì nó hiển thị là lời khuyên đầu tư.",
  Copied: "Đã sao chép",
  "Copy commands": "Sao chép lệnh",
  "install Python 3.12 and dependencies": "cài Python 3.12 và các thư viện",
  "download history": "tải dữ liệu lịch sử",
  "build timeframes, run the modules":
    "dựng các khung thời gian, chạy các mô-đun",
  "build the web terminal": "build web terminal",
  "open http://127.0.0.1:8000": "mở http://127.0.0.1:8000",
  "every command: {cmd}": "mọi lệnh: {cmd}",
  "test both exchanges": "kiểm tra kết nối hai sàn",
  "download dumps and REST data": "tải bản dump và dữ liệu REST",
  "1m to 15m, 1h, 4h, 1d, 1w": "1m thành 15m, 1h, 4h, 1d, 1w",
  "missing and duplicate bars": "nến thiếu và nến trùng",
  "write features and events": "ghi đặc trưng và sự kiện",
  "train/test backtests": "backtest train/test",
  "realtime collector": "bộ thu thập thời gian thực",
  "collector + web app": "bộ thu thập + web app",
  // landing: closing and footer
  "Start reading": "Bắt đầu đọc",
  "Read the next bar with the whole market in view":
    "Đọc cây nến tiếp theo với toàn cảnh thị trường trong tầm mắt",
  "Star rinng on GitHub": "Star rinng trên GitHub",
  Product: "Sản phẩm",
  Project: "Dự án",
  "Data sources": "Nguồn dữ liệu",
  "Realtime plan": "Kế hoạch realtime",
  Forecasting: "Dự báo",
  "Binance public data": "Dữ liệu công khai Binance",
  "OKX public API": "API công khai OKX",
  "DefiLlama prices": "Giá DefiLlama",
  "dRPC public nodes": "Node công khai dRPC",
  "Read this first": "Đọc trước khi dùng",
  "© 2026 rinng contributors · MIT licence":
    "© 2026 các tác giả rinng · giấy phép MIT",
  "Back to top ↑": "Về đầu trang ↑",
  // landing: wallet check
  "A read-only check of any wallet, on any of its chains":
    "Kiểm tra mọi ví, trên mọi chain, chỉ đọc",
  "Paste any address your wallet shows: EVM, Tron, Solana, Bitcoin or Stellar. rinng picks the network from the address, reads who can move the funds (approvals, delegates, signers, EIP-7702) and the traps planted around it (dust, look-alike addresses), then grades the exposure. Nothing to connect, nothing to sign.":
    "Dán bất kỳ địa chỉ nào ví của bạn hiển thị: EVM, Tron, Solana, Bitcoin hay Stellar. rinng tự nhận mạng từ địa chỉ, đọc xem ai có thể di chuyển tiền (quyền chi tiêu, uỷ quyền, người ký, EIP-7702) và những cái bẫy gài quanh ví (dust, địa chỉ giả mạo), rồi chấm điểm mức rủi ro. Không cần kết nối, không cần ký.",
  Network: "Mạng",
  "Wallet address": "Địa chỉ ví",
  Checking: "Đang kiểm tra",
  "Check this wallet": "Kiểm tra ví này",
  "Use {address}": "Dùng {address}",
  "Use my wallet, read-only": "Dùng ví của tôi, chỉ đọc",
  "The address is read through {source}; token prices come from DefiLlama, which sees only token contracts. The last 200,000 blocks are scanned.":
    "Địa chỉ được đọc qua {source}; giá token lấy từ DefiLlama, nơi chỉ thấy hợp đồng token. Quét 200.000 block gần nhất.",
  "The address is read through {source}, with no key and no signature.":
    "Địa chỉ được đọc qua {source}, không cần key, không cần ký.",
  "wallet check": "kiểm tra ví",
  "{address} on {network}": "{address} trên {network}",
  "Revoke on {explorer}": "Thu hồi trên {explorer}",
  "Open in {explorer}": "Mở trên {explorer}",
  "Previous step": "Bước trước",
  "Next step": "Bước sau",
  "The node refused the scan: {error}.": "Node từ chối lượt quét: {error}.",
  "Solana is read through rinng’s server (Solana’s public RPC refuses browsers): make sure `rinng web` is running, then try again.":
    "Solana được đọc qua server của rinng (RPC công khai của Solana chặn trình duyệt): hãy chắc chắn `rinng web` đang chạy rồi thử lại.",
  "Try again in a minute, or pick another network.":
    "Thử lại sau một phút, hoặc chọn mạng khác.",
  "Paste an address and press Check this wallet: the route fills in, step by step.":
    "Dán một địa chỉ rồi bấm Kiểm tra ví này: lộ trình sẽ hiện dần từng bước.",
  "Reading the account": "Đang đọc tài khoản",
  "Pricing what is at risk": "Đang định giá tài sản có rủi ro",
  "Pricing what is at risk…": "Đang định giá tài sản có rủi ro…",
  "A plain account (EOA): one private key controls it.":
    "Tài khoản thường (EOA): một private key kiểm soát.",
  "An account running EIP-7702 delegated code.":
    "Tài khoản đang chạy code uỷ quyền EIP-7702.",
  "A Safe multisig.": "Ví đa chữ ký Safe.",
  "A smart contract account.": "Tài khoản hợp đồng thông minh.",
  "The account type could not be read.": "Không đọc được loại tài khoản.",
  "{threshold} of {owners} signers.": "Cần {threshold}/{owners} người ký.",
  Delegation: "Uỷ quyền",
  "+ {n} more on revoke.cash": "+ {n} mục nữa trên revoke.cash",
  "+ {n} more": "+ {n} mục nữa",
  "No key and no signature: every call was a public read through dRPC’s {network} node.":
    "Không cần key, không cần ký: mọi lệnh gọi đều là đọc công khai qua node {network} của dRPC.",
  "No key and no signature: every call was a public read through {source}.":
    "Không cần key, không cần ký: mọi lệnh gọi đều là đọc công khai qua {source}.",
  "No EIP-7702 delegation on this account.":
    "Tài khoản này không có uỷ quyền EIP-7702.",
  "No open ERC-20 allowances or NFT operators in the scanned window.":
    "Không có quyền chi tiêu ERC-20 hay NFT operator nào đang mở trong khoảng đã quét.",
  "No live Permit2 allowances.":
    "Không có quyền chi tiêu Permit2 nào còn hiệu lực.",
  imitates: "giả mạo",
  "planted {n}×": "gài {n} lần",
  ", {n} zero-value": ", {n} lần giá trị 0",
  "No look-alike addresses in the transfer history ({n} real counterparties checked).":
    "Không có địa chỉ giả mạo nào trong lịch sử chuyển tiền (đã kiểm tra {n} đối tác thật).",
  "Every source was read in full, then each allowance was re-read on-chain today.":
    "Mọi nguồn đã được đọc đầy đủ, rồi từng quyền chi tiêu được đọc lại on-chain hôm nay.",
  "Part of the history could not be read from the public node, so the score is provisional.":
    "Một phần lịch sử không đọc được từ node công khai, nên điểm chỉ là tạm tính.",
  "Part of this could not be read from the public source, so the score is provisional.":
    "Một phần dữ liệu không đọc được từ nguồn công khai, nên điểm chỉ là tạm tính.",
  Provisional: "Tạm tính",
  "Exposure score": "Điểm rủi ro",
  High: "Cao",
  Medium: "Trung bình",
  Low: "Thấp",
  "At risk": "Có rủi ro",
  // TrustTrade (the original wording was Vietnamese)
  "Research · arXiv 2603.22567": "Nghiên cứu · arXiv 2603.22567",
  "{n} runs in TrustTrade/runs": "{n} lượt chạy trong TrustTrade/runs",
  "No runs in TrustTrade/runs yet. Run {cmd} first.":
    "Chưa có lượt chạy nào trong TrustTrade/runs. Chạy {cmd} trước.",
  "TrustTrade replicated on crypto with Claude Haiku. Every day 3 analysts read market and derivatives data and break it into claims; the consensus filter keeps only claims that several analysts make. The trader decides BUY/SELL/HOLD at 00:00 UTC, fills at the open, 10 bps fees, long only. The variants add one component at a time:":
    "Tái lập TrustTrade trên crypto với Claude Haiku. Mỗi ngày 3 analyst đọc dữ liệu market và derivatives, tách thành các claim; bộ lọc đồng thuận chỉ giữ claim được nhiều analyst cùng nêu. Trader quyết định BUY/SELL/HOLD lúc 00:00 UTC, khớp ở giá mở cửa, phí 10 bps, chỉ long. Các biến thể thêm dần từng thành phần:",
  "All runs · mean of 5 coins": "Tất cả lượt chạy · trung bình 5 coin",
  "Return (CR)": "Lợi nhuận (CR)",
  Strategy: "Chiến lược",
  "Mean of runs ≥{n}d": "TB các lượt ≥{n}d",
  "Click a run name for its details. Sampling noise between two runs (normal vs blind) is about 0.8 percentage points on the 5-coin mean; smaller differences are not reliable.":
    "Bấm vào tên lượt chạy để xem chi tiết. Mức nhiễu giữa hai lần lấy mẫu (bản thường so với blind) khoảng 0,8 điểm % cho trung bình 5 coin; chênh lệch nhỏ hơn mức này không đáng tin.",
  "up {pct}": "tăng {pct}",
  "down {pct}": "giảm {pct}",
  "Loading {name}…": "Đang tải {name}…",
  "Results by strategy": "Kết quả theo chiến lược",
  "Mean of {n} coins": "TB {n} coin",
  Period: "Giai đoạn",
  Allocation: "Phân bổ",
  "all-in": "toàn bộ",
  Mode: "Chế độ",
  "blind (name, dates and prices hidden)": "blind (ẩn tên, ngày, giá)",
  normal: "thường",
  Cost: "Chi phí",
  "{cost} · {n} new calls": "{cost} · {n} lượt gọi mới",
  "Claims kept": "Claim được giữ",
  "Average share of equity held in the coin":
    "Tỷ lệ vốn nằm trong coin, trung bình",
  "In coin": "Cầm coin",
  Trades: "Số lệnh",
  "No equity curve.": "Không có đường equity.",
  "Cumulative return": "Lợi nhuận tích luỹ",
  "(equal-weight portfolio of the coins)": "(danh mục chia đều các coin)",
  "show all": "hiện tất cả",
  default: "mặc định",
  "Trader behaviour": "Hành vi của trader",
  "B{buy} · S{sell} · HOLD {hold}% · conf {conf} · in coin {held}% of days":
    "B{buy} · S{sell} · HOLD {hold}% · conf {conf} · cầm coin {held}% số ngày",
  "Haiku is a very cautious trader: most days are HOLD, even in rising periods.":
    "Haiku làm trader rất thận trọng: phần lớn các ngày là HOLD, kể cả trong giai đoạn tăng.",
  "Do the analysts really differ?": "Analyst có thật sự khác nhau?",
  "same stance {same}% of days · bull vs bear {split}%":
    "cùng stance {same}% số ngày · bull vs bear {split}%",
  "The three analysts are all Haiku, so they almost always agree and the consensus filter has very little to drop. That is why consensus shows no effect of its own yet.":
    "Ba analyst cùng là Haiku nên gần như luôn đồng ý; bộ lọc đồng thuận vì vậy có rất ít thứ để loại. Đây là lý do chưa thấy được tác dụng riêng của consensus.",
  "Each decision": "Từng quyết định",
  "Daily fill price{blind}; arrows are buys and sells with the % of equity, the bars below are the share of equity held in the coin. Click a day on the chart to see what the trader and analysts relied on.":
    "Giá khớp mỗi ngày{blind}, mũi tên là lệnh mua/bán và % vốn, cột dưới là tỷ lệ vốn đang cầm coin. Bấm một ngày trên biểu đồ để xem trader và analyst đã dựa vào đâu.",
  " (rebased to 100, as the model saw it)": " (rebase 100 như model thấy)",
  "← previous day": "← ngày trước",
  "next day →": "ngày sau →",
  "Trade days:": "Ngày có lệnh:",
  "none (HOLD throughout)": "không có (HOLD suốt giai đoạn)",
  "Loading day {day}…": "Đang tải ngày {day}…",
  "the model saw “{label}”, prices rebased to 100":
    "model thấy: “{label}”, giá rebase 100",
  "{n}% in coin": "{n}% coin",
  "fill {price}": "giá khớp {price}",
  "kept {kept}% of claims · {high} strong groups / {low} weak":
    "giữ {kept}% claim · {high} nhóm mạnh / {low} yếu",
  "Hide {n} dropped groups": "Ẩn {n} nhóm bị loại",
  "Show {n} dropped groups": "Xem {n} nhóm bị loại",
  "Analysts who made this claim": "Số analyst cùng nêu claim này",
  "{k}/{n} analysts": "{k}/{n} analyst",
  "Each analyst's report": "Báo cáo của từng analyst",
  "{n} claims": "{n} claim",
  "3 analysts, equal weight": "3 analyst, tin đều",
  "+ consensus filter": "+ lọc đồng thuận",
  "+ temporal signals": "+ tín hiệu thời gian",
} satisfies Record<string, string>
