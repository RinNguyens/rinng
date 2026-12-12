// Vietnamese for the wallet strings: English source text (exactly as passed to t()) -> Vietnamese.
// Keep {placeholders} as they are.
export default {
  // toolbar and tabs
  Scan: "Quét",
  Watchlist: "Danh sách theo dõi",
  "Send check": "Kiểm tra trước khi gửi",
  Lock: "Khoá",
  "Wallet sections": "Các mục của Ví",
  "Read-only · rinng never asks you to sign":
    "Chỉ đọc · rinng không bao giờ yêu cầu bạn ký",

  // scan panel
  "0x… address (ENS names are not resolved yet)":
    "Địa chỉ 0x… (chưa hỗ trợ tên ENS)",
  "Not a wallet address rinng can read. Paste a 0x…, T…, Solana, bc1/1/3… or G… address.":
    "Đây không phải địa chỉ ví rinng đọc được. Hãy dán địa chỉ 0x…, T…, Solana, bc1/1/3… hoặc G….",
  "All EVM": "Mọi mạng EVM",
  "Checking {step}": "Đang kiểm tra: {step}",
  "Scan complete: grade {grade}": "Quét xong: hạng {grade}",
  "{n} high-risk finding": "{n} phát hiện rủi ro cao",
  "{n} high-risk findings": "{n} phát hiện rủi ro cao",
  "dollar amounts unknown": "chưa rõ giá trị USD",
  "{n} dollars at risk": "{n} USD có rủi ro",
  "partial scan": "quét chưa đầy đủ",
  "Could not read {name} ({error})": "Không đọc được {name} ({error})",
  "Wallet address": "Địa chỉ ví",
  Network: "Mạng",
  "Use my wallet": "Dùng ví của tôi",
  "Scanning…": "Đang quét…",
  "Your wallet switched account. Scan the new one?":
    "Ví của bạn đã chuyển tài khoản. Quét tài khoản mới?",
  "Scan the new one": "Quét tài khoản mới",
  "Since the last scan": "Từ lần quét trước",
  "Nothing changed.": "Không có gì thay đổi.",
  "New HIGH": "CAO mới",
  New: "Mới",
  Gone: "Đã hết",
  "This is the saved result. Press Scan to read the wallet again.":
    "Đây là kết quả đã lưu. Bấm Quét để đọc lại ví.",
  "Step {n}/{total} · {title}": "Bước {n}/{total} · {title}",
  "Combined score": "Điểm tổng hợp",
  "Nothing can move this wallet's tokens right now.":
    "Hiện không ai có thể chuyển token của ví này.",
  "Some networks could not be fully read, so nothing can be marked Verified.":
    "Một số mạng chưa đọc được đầy đủ, nên chưa thể đánh dấu mục nào là Đã xác minh.",
  "All EVM needs a 0x… address.": "Mọi mạng EVM cần một địa chỉ 0x….",

  // scan steps (the route on the left)
  "Read-only": "Chỉ đọc",
  "This page holds no key and asks for no signature.":
    "Trang này không giữ khoá nào và không yêu cầu chữ ký.",
  "Account & 7702": "Tài khoản & 7702",
  "EOA, Safe or smart account, and any EIP-7702 delegate.":
    "EOA, Safe hay smart account, và mọi uỷ quyền EIP-7702.",
  Approvals: "Quyền chi tiêu",
  "ERC-20 allowances and NFT operators the wallet granted.":
    "Hạn mức ERC-20 và quyền NFT operator mà ví đã cấp.",
  "Off-chain Permit2 signatures still live.":
    "Chữ ký Permit2 off-chain còn hiệu lực.",
  Poisoning: "Đầu độc địa chỉ",
  "Look-alike addresses planted in the transfer history.":
    "Địa chỉ giả mạo được cài vào lịch sử chuyển tiền.",
  "Live allowances": "Hạn mức còn hiệu lực",
  "Re-read on-chain today, spenders profiled.":
    "Đọc lại on-chain hôm nay, xác định từng bên được chi.",
  "Exposure & score": "Mức phơi nhiễm & điểm",
  "Dollars reachable now, and a grade.":
    "Số USD có thể bị lấy ngay, kèm một hạng.",
  "A grade, with every point it lost explained.":
    "Một hạng, giải thích từng điểm bị trừ.",
  waiting: "đang chờ",
  checking: "đang kiểm tra",
  read: "đã đọc",
  pass: "đạt",
  review: "cần xem lại",
  risk: "rủi ro",
  WAITING: "CHỜ",
  CHECKING: "KIỂM TRA",
  DONE: "XONG",
  PASS: "ĐẠT",
  REVIEW: "XEM LẠI",
  RISK: "RỦI RO",
  "Step {n}, {title}: {status}": "Bước {n}, {title}: {status}",

  // scan progress labels
  "Reading the account": "Đang đọc tài khoản",
  "Account type and EIP-7702 delegation": "Loại tài khoản và uỷ quyền EIP-7702",
  "ERC-20 approvals": "Quyền chi tiêu ERC-20",
  "NFT approvals": "Quyền chi tiêu NFT",
  "Permit2 approvals": "Quyền chi tiêu Permit2",
  "Permit2 signatures": "Chữ ký Permit2",
  "Transfers in": "Tiền chuyển vào",
  "Transfers out": "Tiền chuyển ra",
  "Re-reading live allowances": "Đọc lại các hạn mức còn hiệu lực",
  "Profiling spenders": "Xác định các bên được chi",
  "Measuring what is at risk": "Đo phần tài sản có rủi ro",
  "Pricing what is at risk": "Đang định giá tài sản có rủi ro",

  // who serves the reads
  "dRPC’s public {name} node": "node {name} công khai của dRPC",
  "TronGrid’s public API": "API công khai của TronGrid",
  "rinng’s own read-only relay to Solana’s public RPC":
    "relay chỉ đọc của rinng tới RPC công khai của Solana",
  "the Stellar Development Foundation’s Horizon API":
    "API Horizon của Stellar Development Foundation",

  // score card
  Score: "Điểm",
  "Grade {grade}": "Hạng {grade}",
  "{usd} can be taken today": "{usd} có thể bị lấy ngay hôm nay",
  "provisional ⓘ": "tạm tính ⓘ",
  "Part of the scan did not finish or approvals older than the lookback window were not read. The real score can only be lower.":
    "Một phần lượt quét chưa xong hoặc các quyền chi tiêu cũ hơn khoảng thời gian quét chưa được đọc. Điểm thật chỉ có thể thấp hơn.",
  "Token prices could not be loaded, so dollar amounts are not shown.":
    "Không tải được giá token, nên không hiển thị giá trị USD.",

  // score items
  "Wallet delegated (EIP-7702) to an unrecognised contract":
    "Ví đã uỷ quyền (EIP-7702) cho một hợp đồng không xác định",
  "Wallet delegated to {label}": "Ví đã uỷ quyền cho {label}",
  "Wallet delegated to a smart account": "Ví đã uỷ quyền cho một smart account",
  "{n} high-risk approval (EOA spenders)":
    "{n} quyền chi tiêu rủi ro cao (bên được chi là EOA)",
  "{n} high-risk approvals (EOA spenders)":
    "{n} quyền chi tiêu rủi ro cao (bên được chi là EOA)",
  "{n} unlimited or long-lived approval":
    "{n} quyền chi tiêu không giới hạn hoặc dài hạn",
  "{n} unlimited or long-lived approvals":
    "{n} quyền chi tiêu không giới hạn hoặc dài hạn",
  "{n} low-risk approvals: revoke the ones you no longer use":
    "{n} quyền chi tiêu rủi ro thấp: thu hồi những quyền bạn không còn dùng",
  "Over $100k reachable by risky approvals":
    "Hơn $100k nằm trong tầm các quyền chi tiêu rủi ro",
  "Over $10k reachable by risky approvals":
    "Hơn $10k nằm trong tầm các quyền chi tiêu rủi ro",
  "Over $1k reachable by risky approvals":
    "Hơn $1k nằm trong tầm các quyền chi tiêu rủi ro",
  "Targeted by address poisoning ({n} look-alike address in your history)":
    "Bị nhắm bởi đầu độc địa chỉ ({n} địa chỉ giả mạo trong lịch sử của bạn)",
  "Targeted by address poisoning ({n} look-alike addresses in your history)":
    "Bị nhắm bởi đầu độc địa chỉ ({n} địa chỉ giả mạo trong lịch sử của bạn)",
  "Safe with a 1-signer threshold: one key can still move everything":
    "Safe với ngưỡng 1 người ký: một khoá vẫn có thể chuyển mọi thứ",
  "Safe multisig, {k} of {n} signers: strong setup":
    "Safe multisig, {k}/{n} người ký: thiết lập an toàn",
  "Part of the history could not be read: score is provisional":
    "Không đọc được một phần lịch sử: điểm là tạm tính",
  "{count}: clean up the ones you no longer need":
    "{count}: dọn những mục bạn không còn cần",
  "{n} low-risk note": "{n} ghi chú rủi ro thấp",
  "{n} low-risk notes": "{n} ghi chú rủi ro thấp",

  // severity
  HIGH: "CAO",
  MED: "TB",
  LOW: "THẤP",
  "High {n}": "Cao {n}",
  "Medium {n}": "Trung bình {n}",
  "Low {n}": "Thấp {n}",
  "high risk": "rủi ro cao",
  "medium risk": "rủi ro trung bình",
  "low risk": "rủi ro thấp",

  // findings table
  "7702 delegate": "Uỷ quyền 7702",
  none: "không",
  spender: "bên được chi",
  network: "mạng",
  Sev: "Mức",
  Kind: "Loại",
  Asset: "Tài sản",
  Spender: "Bên được chi",
  Allowance: "Hạn mức",
  "At risk": "Có rủi ro",
  Copied: "Đã sao chép",
  "Copy failed": "Sao chép thất bại",
  "Copy address": "Sao chép địa chỉ",
  proxy: "proxy",
  unknown: "không rõ",
  "No price for this token": "Token này chưa có giá",
  "Open on {name}": "Mở trên {name}",
  Findings: "Phát hiện",
  "Findings ({n})": "Phát hiện ({n})",
  All: "Tất cả",
  "group: {by}": "nhóm: {by}",
  Link: "Liên kết",
  "at risk": "có rủi ro",
  "Show all {n}": "Hiện cả {n}",
  "Approvals granted before block {block} on {name} were not read.":
    "Chưa đọc các quyền chi tiêu cấp trước block {block} trên {name}.",
  "Approvals granted before block {block} were not read.":
    "Chưa đọc các quyền chi tiêu cấp trước block {block}.",
  "Check on revoke.cash for the full history.":
    "Xem toàn bộ lịch sử trên revoke.cash.",
  delegated: "đã uỷ quyền",
  "all items": "mọi item",
  unlimited: "không giới hạn",
  limited: "có giới hạn",
  some: "một phần",

  // revoke plan
  "Revoke plan": "Kế hoạch thu hồi",
  "I revoked this": "Tôi đã thu hồi mục này",
  "Revoke {what} → {spender} on {network}":
    "Thu hồi {what} → {spender} trên {network}",
  Verified: "Đã xác minh",
  "Still live": "Vẫn còn hiệu lực",
  "Re-scan to verify": "Quét lại để xác minh",
  "Copy as Markdown": "Sao chép dạng Markdown",
  "Download JSON": "Tải JSON",
  "NFT approval": "Quyền chi tiêu NFT",
  "Revoke plan ({net})": "Kế hoạch thu hồi ({net})",
  "Nothing to revoke.": "Không có gì để thu hồi.",
  "Could not read any network. Check your connection, then retry a network below.":
    "Không đọc được mạng nào. Kiểm tra kết nối rồi thử lại từng mạng bên dưới.",

  // network picker
  "EVM · one 0x address": "EVM · một địa chỉ 0x",
  "Other chains": "Chuỗi khác",

  // lock
  Locked: "Đã khoá",
  "window.ethereum points at rinng's lock and cannot be reassigned.":
    "window.ethereum trỏ vào khoá của rinng và không thể gán lại.",
  "Partly locked": "Khoá một phần",
  "Your wallet pinned window.ethereum. rinng's own requests are locked; other scripts on this page are not.":
    "Ví của bạn đã ghim window.ethereum. Các yêu cầu của chính rinng đã bị khoá; các script khác trên trang thì chưa.",
  "No wallet in this browser": "Trình duyệt này không có ví",
  "Nothing to lock. Scans read public data.":
    "Không có gì để khoá. Các lượt quét chỉ đọc dữ liệu công khai.",
  "rinng blocked a request to {method} ({n} blocked this session)":
    "rinng đã chặn một yêu cầu {method} ({n} lần chặn trong phiên này)",
  "Signature lock": "Khoá chữ ký",
  "Wallet {address}": "Ví {address}",
  "No wallet connected": "Chưa kết nối ví",
  "Allowed requests": "Yêu cầu được phép",
  "What this covers / what it does not": "Phạm vi bảo vệ / ngoài phạm vi",
  "Covers rinng's own code and every script that reaches the wallet through window.ethereum. It is not a sandbox: a script could still find the raw provider through EIP-6963 announcements. The wallet's own confirmation screen is the last line of defence.":
    "Bảo vệ mã của chính rinng và mọi script gọi tới ví qua window.ethereum. Đây không phải sandbox: một script vẫn có thể tìm ra provider gốc qua thông báo EIP-6963. Màn hình xác nhận của chính ví là lớp phòng thủ cuối cùng.",
  "Blocked this session ({n})": "Đã chặn trong phiên này ({n})",
  "Nothing has tried to sign. Requests other than reads would be listed here.":
    "Chưa có gì cố gắng ký. Mọi yêu cầu không phải đọc sẽ được liệt kê ở đây.",
  "No wallet extension found": "Không tìm thấy tiện ích ví",
  Rejected: "Đã bị từ chối",

  // send check
  None: "Không chọn",
  "Connected {address}": "Đã kết nối {address}",
  "Checking…": "Đang kiểm tra…",
  "Your transfer history was not compared: only format checks are available for this network.":
    "Chưa so sánh lịch sử chuyển tiền của bạn: mạng này chỉ hỗ trợ kiểm tra định dạng.",
  "Only format checks are available for this network.":
    "Mạng này chỉ hỗ trợ kiểm tra định dạng.",
  "Your From wallet is not an EVM wallet, so the history and on-chain reads were skipped.":
    "Ví gửi không phải ví EVM, nên đã bỏ qua phần đọc lịch sử và đọc on-chain.",
  "Reading your transfer history…": "Đang đọc lịch sử chuyển tiền của bạn…",
  "Your transfer history was incomplete; the look-alike check may have missed something.":
    "Lịch sử chuyển tiền chưa đầy đủ; bước dò địa chỉ giả mạo có thể đã bỏ sót.",
  "Could not read your transfer history; the look-alike check did not run.":
    "Không đọc được lịch sử chuyển tiền; bước dò địa chỉ giả mạo chưa chạy.",
  "Reading the address on-chain…": "Đang đọc địa chỉ on-chain…",
  "Could not read this address on-chain, so contract and token checks did not run.":
    "Không đọc được địa chỉ này on-chain, nên chưa kiểm tra hợp đồng và token.",
  To: "Đến",
  "Paste the address you are about to send to": "Dán địa chỉ bạn sắp gửi tới",
  From: "Từ",
  "From wallet": "Ví gửi",
  "Pick your wallet to compare against your transfer history":
    "Chọn ví của bạn để so với lịch sử chuyển tiền",
  Check: "Kiểm tra",
  "{address}, differs from the address you used before":
    "{address}, khác với địa chỉ bạn từng dùng",
  "Do not send to this address": "Đừng gửi tới địa chỉ này",
  "Review before sending": "Xem lại trước khi gửi",
  "No problems found": "Không thấy vấn đề",
  "This address is the {symbol} token contract. Sending funds to it usually loses them.":
    "Địa chỉ này là hợp đồng token {symbol}. Gửi tiền vào đây thường sẽ mất.",
  "This address is a contract, not a personal wallet. Make sure it is meant to receive funds.":
    "Địa chỉ này là một hợp đồng, không phải ví cá nhân. Hãy chắc chắn nó được dùng để nhận tiền.",
  "You are sending from a {from} wallet to a {to} address. Funds sent across address types are usually lost.":
    "Bạn đang gửi từ ví {from} tới địa chỉ {to}. Tiền gửi khác loại địa chỉ thường sẽ mất.",

  // address checks
  "An address has 40 hex characters after 0x; this has {n}. Characters went missing when copying.":
    "Địa chỉ có 40 ký tự hex sau 0x; địa chỉ này có {n}. Đã mất ký tự khi sao chép.",
  "Not an EVM address (0x followed by 40 hex characters).":
    "Không phải địa chỉ EVM (0x và 40 ký tự hex).",
  "The checksum (the pattern of capital letters) is wrong: a character was changed. Do not send.":
    "Checksum (cách viết hoa các chữ cái) sai: một ký tự đã bị đổi. Đừng gửi.",
  "This is a burn address. Anything sent here is gone for good.":
    "Đây là địa chỉ đốt. Mọi thứ gửi tới đây sẽ mất vĩnh viễn.",
  "This is your own address.": "Đây là địa chỉ của chính bạn.",
  "Poisoned address: it was planted in your history to imitate {address}. Do not send.":
    "Địa chỉ đầu độc: nó được cài vào lịch sử của bạn để giả mạo {address}. Đừng gửi.",
  "Looks like {address}, an address you have sent to, but it is a different address. Classic address poisoning.":
    "Trông giống {address}, một địa chỉ bạn từng gửi tới, nhưng là địa chỉ khác. Kiểu đầu độc địa chỉ điển hình.",
  "You have sent tokens to this exact address before.":
    "Bạn đã từng gửi token tới đúng địa chỉ này.",
  "This is {name}, a contract. Sending tokens straight to it usually loses them.":
    "Đây là {name}, một hợp đồng. Gửi token thẳng vào đây thường sẽ mất.",
  "Nothing wrong offline. Compare every character with the source, not just the start and end.":
    "Kiểm tra offline không thấy lỗi. Hãy so từng ký tự với nguồn, không chỉ phần đầu và cuối.",
  "Paste a wallet address to check.": "Dán một địa chỉ ví để kiểm tra.",
  "An EVM address has 40 hex characters after 0x; this has {n}. Characters went missing when copying.":
    "Địa chỉ EVM có 40 ký tự hex sau 0x; địa chỉ này có {n}. Đã mất ký tự khi sao chép.",
  "Not an EVM address: 0x and 40 hex characters.":
    "Không phải địa chỉ EVM: 0x và 40 ký tự hex.",
  "The checksum (the pattern of capital letters) is wrong: a character was changed.":
    "Checksum (cách viết hoa các chữ cái) sai: một ký tự đã bị đổi.",
  "Looks like a Bitcoin address, but its checksum fails: a character was changed or lost.":
    "Trông như địa chỉ Bitcoin nhưng sai checksum: một ký tự đã bị đổi hoặc mất.",
  "Looks like a Stellar address (G… and 56 characters), but its checksum fails.":
    "Trông như địa chỉ Stellar (G… và 56 ký tự) nhưng sai checksum.",
  "This is a muxed Stellar address (M…). Paste the account's G… address instead.":
    "Đây là địa chỉ Stellar dạng muxed (M…). Hãy dán địa chỉ G… của tài khoản.",
  "Looks like a Tron address, but its checksum fails: a character was changed.":
    "Trông như địa chỉ Tron nhưng sai checksum: một ký tự đã bị đổi.",
  "Looks like a Bitcoin address, but its checksum fails: a character was changed.":
    "Trông như địa chỉ Bitcoin nhưng sai checksum: một ký tự đã bị đổi.",
  "Not an address rinng knows: EVM 0x…, Bitcoin bc1…/1…/3…, Solana, Tron T… or Stellar G….":
    "Không phải địa chỉ rinng nhận ra: EVM 0x…, Bitcoin bc1…/1…/3…, Solana, Tron T… hoặc Stellar G….",

  // EVM findings
  "an EOA running EIP-7702 code (someone's wallet, not a protocol)":
    "một EOA chạy mã EIP-7702 (ví của ai đó, không phải giao thức)",
  "a plain wallet (EOA), not a contract":
    "một ví thường (EOA), không phải hợp đồng",
  "It is an upgradeable proxy: whoever controls the upgrade can change what it does with your allowance.":
    "Đây là proxy nâng cấp được: ai nắm quyền nâng cấp có thể đổi cách nó dùng hạn mức của bạn.",
  "Delegated (EIP-7702) to {label}. Fine if you turned on this smart account in its own wallet app; revoke it if you didn't.":
    "Đã uỷ quyền (EIP-7702) cho {label}. Không sao nếu bạn tự bật smart account này trong ứng dụng ví của nó; nếu không, hãy thu hồi.",
  "This wallet's code is delegated (EIP-7702) to a contract rinng doesn't recognise. It can act for the wallet and move everything. Revoke it unless you set up this smart account yourself.":
    "Mã của ví này đã uỷ quyền (EIP-7702) cho một hợp đồng rinng không nhận ra. Nó có thể thay ví hành động và chuyển mọi thứ. Hãy thu hồi trừ khi bạn tự thiết lập smart account này.",
  "Allowance to {who}. Drainers use this. Revoke.":
    "Hạn mức cấp cho {who}. Drainer hay dùng cách này. Hãy thu hồi.",
  "Approval to the Permit2 router. What matters are the Permit2 allowances below.":
    "Quyền chi tiêu cho router Permit2. Điều cần xem là các hạn mức Permit2 bên dưới.",
  "Limited allowance to a contract.": "Hạn mức có giới hạn cho một hợp đồng.",
  "Unlimited allowance to {label}. Normal while you use it; revoke if you don't.":
    "Hạn mức không giới hạn cho {label}. Bình thường khi bạn còn dùng; không dùng nữa thì thu hồi.",
  "Unlimited allowance to {label}: if it is hacked or upgraded, the whole balance can go.":
    "Hạn mức không giới hạn cho {label}: nếu nó bị hack hoặc nâng cấp, toàn bộ số dư có thể mất.",
  "Unlimited allowance to an unrecognised contract: if it is hacked or upgraded, the whole balance can go.":
    "Hạn mức không giới hạn cho một hợp đồng không xác định: nếu nó bị hack hoặc nâng cấp, toàn bộ số dư có thể mất.",
  "{who} may move every NFT in this collection. Revoke.":
    "{who} có thể chuyển mọi NFT trong bộ sưu tập này. Hãy thu hồi.",
  "{label} may move every NFT in this collection. Normal for a marketplace you use.":
    "{label} có thể chuyển mọi NFT trong bộ sưu tập này. Bình thường với sàn NFT bạn đang dùng.",
  "Operator may move every NFT in this collection. Keep only marketplaces you use.":
    "Operator có thể chuyển mọi NFT trong bộ sưu tập này. Chỉ giữ lại các sàn NFT bạn dùng.",
  "Permit2 allowance to {who}: typical of a phishing signature. Revoke.":
    "Hạn mức Permit2 cấp cho {who}: dấu hiệu điển hình của chữ ký lừa đảo. Hãy thu hồi.",
  "Large or long-lived Permit2 allowance to {label}. It was granted by a signature, not a transaction.":
    "Hạn mức Permit2 lớn hoặc dài hạn cho {label}. Nó được cấp bằng một chữ ký, không phải giao dịch.",
  "Large or long-lived Permit2 allowance. It was granted by a signature, not a transaction.":
    "Hạn mức Permit2 lớn hoặc dài hạn. Nó được cấp bằng một chữ ký, không phải giao dịch.",
  "Short, limited Permit2 allowance.": "Hạn mức Permit2 ngắn hạn, có giới hạn.",

  // other chains: plans and sections
  Permissions: "Quyền ký",
  "Who can sign for the account: owner and active keys.":
    "Ai có thể ký cho tài khoản: khoá owner và active.",
  "TRC-20 approvals": "Quyền chi tiêu TRC-20",
  "Allowances the wallet granted, re-read on-chain.":
    "Các hạn mức ví đã cấp, đọc lại on-chain.",
  "Look-alike addresses planted in the TRC-20 history.":
    "Địa chỉ giả mạo được cài vào lịch sử TRC-20.",
  "Account owner": "Chủ sở hữu tài khoản",
  "Still a wallet owned by the System Program.":
    "Vẫn là ví thuộc System Program.",
  "Token delegates": "Uỷ quyền token",
  "SPL delegates and close authorities on token accounts.":
    "Uỷ quyền SPL và quyền đóng trên các tài khoản token.",
  "Look-alike addresses in recent transactions.":
    "Địa chỉ giả mạo trong các giao dịch gần đây.",
  "Address & reuse": "Địa chỉ & tái sử dụng",
  "Address type and how often it was reused.":
    "Loại địa chỉ và số lần được dùng lại.",
  Dust: "Dust",
  "Tiny outputs sent to link and track the wallet.":
    "Các output rất nhỏ gửi tới để liên kết và theo dõi ví.",
  Signers: "Người ký",
  "Who can sign for the account, and the thresholds.":
    "Ai có thể ký cho tài khoản, và các ngưỡng.",
  "Assets & claims": "Tài sản & khoản nhận",
  "Trustlines and unsolicited claimable balances.":
    "Trustline và các khoản claimable không mời mà đến.",
  "Look-alike senders in recent payments.":
    "Người gửi giả mạo trong các khoản thanh toán gần đây.",
  "{host} answered {status}": "{host} trả về {status}",
  "Solana RPC has no {method}": "RPC Solana không có {method}",

  // other chains: poisoning
  "{count} planted in {read}. Never copy an address from your history.":
    "{count} được cài vào {read}. Đừng bao giờ sao chép địa chỉ từ lịch sử.",
  "{n} look-alike address": "{n} địa chỉ giả mạo",
  "{n} look-alike addresses": "{n} địa chỉ giả mạo",
  "No look-alike addresses in {read} ({count} checked).":
    "Không có địa chỉ giả mạo trong {read} (đã kiểm tra {count}).",
  "{n} real counterparty": "{n} đối tác thật",
  "{n} real counterparties": "{n} đối tác thật",
  "{address} imitates {target}": "{address} giả mạo {target}",
  "Same start and end as an address you paid, planted {n}×, {zero} zero-value. Do not send to it.":
    "Phần đầu và cuối giống một địa chỉ bạn từng trả tiền, được cài {n}×, {zero} lần giá trị 0. Đừng gửi tới nó.",
  "Same start and end as an address you paid, planted {n}×. Do not send to it.":
    "Phần đầu và cuối giống một địa chỉ bạn từng trả tiền, được cài {n}×. Đừng gửi tới nó.",

  // other chains: keys and signers
  "{name}: another key can sign alone": "{name}: một khoá khác có thể tự ký",
  "{key} can sign for this account without you (threshold {threshold}). Unless you added it yourself, the account is compromised: move funds to a fresh wallet.":
    "{key} có thể ký cho tài khoản này mà không cần bạn (ngưỡng {threshold}). Trừ khi bạn tự thêm nó, tài khoản đã bị xâm phạm: hãy chuyển tiền sang một ví mới.",
  "Your own key can no longer sign; {key} controls the account (threshold {threshold}). This is how permission-hijack scams take wallets. Do not deposit here.":
    "Khoá của bạn không còn ký được; {key} đang kiểm soát tài khoản (ngưỡng {threshold}). Đây là cách các vụ lừa chiếm quyền ký cướp ví. Đừng nạp tiền vào đây.",
  "{name}: other keys can sign without you":
    "{name}: các khoá khác có thể ký mà không cần bạn",
  "{who} together reach the threshold of {threshold} without your key. Unless you set up this multisig yourself, move funds to a fresh wallet.":
    "{who} cùng nhau đạt ngưỡng {threshold} mà không cần khoá của bạn. Trừ khi bạn tự thiết lập multisig này, hãy chuyển tiền sang một ví mới.",
  "{name}: run by other keys": "{name}: do các khoá khác điều hành",
  "{n} other keys ({who}) sign together; your key alone is not enough. Normal for an organisation's multisig; if this is your personal wallet, it is no longer yours.":
    "{n} khoá khác ({who}) cùng ký; riêng khoá của bạn là không đủ. Bình thường với multisig của tổ chức; nếu đây là ví cá nhân, nó không còn là của bạn.",
  "{n} other keys ({who}) sign together; your own key has no weight. Normal for an organisation's multisig; if this is your personal wallet, it is no longer yours.":
    "{n} khoá khác ({who}) cùng ký; khoá của bạn không có trọng số. Bình thường với multisig của tổ chức; nếu đây là ví cá nhân, nó không còn là của bạn.",
  "{name}: no key can sign": "{name}: không khoá nào ký được",
  "Weights never reach the threshold of {threshold}: the account is locked.":
    "Tổng trọng số không bao giờ đạt ngưỡng {threshold}: tài khoản bị khoá.",
  "{name}: multisig": "{name}: multisig",
  "You need co-signers ({who}) to reach the threshold of {threshold}. Fine if you set this up yourself.":
    "Bạn cần người đồng ký ({who}) để đạt ngưỡng {threshold}. Không sao nếu bạn tự thiết lập.",
  "{name}: extra key": "{name}: khoá thừa",
  "{who} was added but cannot sign alone. Remove it if you don't know it.":
    "{who} đã được thêm nhưng không thể tự ký. Hãy gỡ nếu bạn không biết nó.",
  "Owner permission": "Quyền owner",
  "Active permission “{name}”": "Quyền active “{name}”",

  // Tron
  "Account not activated on Tron yet: nothing to hijack.":
    "Tài khoản chưa kích hoạt trên Tron: không có gì để chiếm.",
  "Someone other than this address appears in its permissions.":
    "Có người khác ngoài địa chỉ này trong danh sách quyền ký.",
  "Only this address's own key can sign for it.":
    "Chỉ khoá của chính địa chỉ này có thể ký cho nó.",
  "Allowance to a plain wallet, not a contract. Drainers use this. Revoke it on Tronscan.":
    "Hạn mức cấp cho một ví thường, không phải hợp đồng. Drainer hay dùng cách này. Hãy thu hồi trên Tronscan.",
  "Unlimited allowance to a contract: if it is hacked, the whole balance can go. Revoke it if you no longer use it.":
    "Hạn mức không giới hạn cho một hợp đồng: nếu nó bị hack, toàn bộ số dư có thể mất. Hãy thu hồi nếu bạn không còn dùng.",
  "{n} outgoing transaction": "{n} giao dịch gửi đi",
  "{n} outgoing transactions": "{n} giao dịch gửi đi",
  "{live} out of {all} found in {txs}.":
    "{live} trong số {all} tìm thấy trong {txs}.",
  "{n} live allowance": "{n} hạn mức còn hiệu lực",
  "{n} live allowances": "{n} hạn mức còn hiệu lực",
  "{n} approval": "{n} quyền chi tiêu",
  "{n} approvals": "{n} quyền chi tiêu",
  "No live TRC-20 allowances in {txs}.":
    "Không có hạn mức TRC-20 nào còn hiệu lực trong {txs}.",
  "the last {n} TRC-20 transfer": "{n} giao dịch TRC-20 gần nhất",
  "the last {n} TRC-20 transfers": "{n} giao dịch TRC-20 gần nhất",

  // Solana
  "This is a token account, not a wallet":
    "Đây là tài khoản token, không phải ví",
  "Paste the wallet (owner) address instead: a token account holds one token for a wallet.":
    "Hãy dán địa chỉ ví (owner): một tài khoản token chỉ giữ một loại token cho một ví.",
  "Account reassigned to a program": "Tài khoản đã bị gán cho một program",
  "It is owned by {owner}, not the System Program. Drainers trick wallets into signing an “assign”, after which the program, not your key, decides what happens to it. Stop using it.":
    "Tài khoản thuộc {owner}, không phải System Program. Drainer lừa ví ký lệnh “assign”, sau đó program, chứ không phải khoá của bạn, quyết định mọi thứ với tài khoản. Hãy ngừng dùng nó.",
  "No SOL account on-chain yet (never funded).":
    "Chưa có tài khoản SOL on-chain (chưa từng nạp tiền).",
  "A plain wallet, owned by the System Program: only its key can sign.":
    "Một ví thường thuộc System Program: chỉ khoá của nó ký được.",
  "{mint} → delegate {delegate}": "{mint} → uỷ quyền {delegate}",
  "{delegate} can move all of this token without asking you (balance {balance}). Revoke it in your wallet unless an app you trust needs it right now.":
    "{delegate} có thể chuyển toàn bộ token này mà không cần hỏi bạn (số dư {balance}). Hãy thu hồi trong ví trừ khi một ứng dụng bạn tin cần nó ngay lúc này.",
  "{delegate} can move this much of this token without asking you (balance {balance}). Revoke it in your wallet unless an app you trust needs it right now.":
    "{delegate} có thể chuyển chừng này token mà không cần hỏi bạn (số dư {balance}). Hãy thu hồi trong ví trừ khi một ứng dụng bạn tin cần nó ngay lúc này.",
  "{mint}: close authority {authority}": "{mint}: quyền đóng {authority}",
  "Someone else can close this token account once it is empty and keep its rent deposit.":
    "Người khác có thể đóng tài khoản token này khi nó trống và giữ tiền cọc rent.",
  "{mint}: frozen": "{mint}: bị đóng băng",
  "The token's issuer froze this account; it cannot be moved.":
    "Bên phát hành token đã đóng băng tài khoản này; không thể chuyển.",
  "{n} token account": "{n} tài khoản token",
  "{n} token accounts": "{n} tài khoản token",
  "Checked {count}.": "Đã kiểm tra {count}.",
  "No delegates or foreign authorities on {count}.":
    "Không có uỷ quyền hay quyền của bên ngoài trên {count}.",
  "the last {n} transaction": "{n} giao dịch gần nhất",
  "the last {n} transactions": "{n} giao dịch gần nhất",

  // Bitcoin
  "Script hash (3…), often a multisig or wrapped SegWit":
    "Script hash (3…), thường là multisig hoặc SegWit bọc",
  "Legacy (1…): works, but pays the highest fees":
    "Legacy (1…): vẫn dùng được, nhưng phí cao nhất",
  "Address reused": "Địa chỉ bị dùng lại",
  "{n}× received": "nhận {n}×",
  "Every payment to the same address can be linked to you. Most wallets give a fresh receive address each time; use it.":
    "Mọi khoản nhận vào cùng một địa chỉ đều có thể liên kết tới bạn. Đa số ví tạo địa chỉ nhận mới mỗi lần; hãy dùng nó.",
  "{type}. {count} on record.": "{type}. Có {count} được ghi nhận.",
  "{n} transaction": "{n} giao dịch",
  "{n} transactions": "{n} giao dịch",
  "{n} unspent output": "{n} output chưa tiêu",
  "{n} unspent outputs": "{n} output chưa tiêu",
  "{n} dust output": "{n} output dust",
  "{n} dust outputs": "{n} output dust",
  "Tiny outputs (≤1,000 sats) are sent so that spending them together with your other coins links your addresses. Freeze them with coin control instead of spending them.":
    "Các output rất nhỏ (≤1,000 sats) được gửi tới để khi bạn tiêu chung với coin khác, các địa chỉ của bạn bị liên kết. Hãy đóng băng chúng bằng coin control thay vì tiêu.",
  "{count}, none of them dust-sized.": "{count}, không cái nào cỡ dust.",
  "Too many unspent outputs to list from the public node.":
    "Quá nhiều output chưa tiêu để liệt kê từ node công khai.",
  "{count} checked.": "Đã kiểm tra {count}.",

  // Stellar
  "Account not funded on Stellar yet: nothing to take over.":
    "Tài khoản chưa được nạp tiền trên Stellar: không có gì để chiếm.",
  "Only this account's own key can sign for it.":
    "Chỉ khoá của chính tài khoản này có thể ký cho nó.",
  "{n} unclaimed airdrop": "{n} airdrop chưa nhận",
  "{n} unclaimed airdrops": "{n} airdrop chưa nhận",
  "Unsolicited claimable balances are a common scam lure. Don't claim assets you don't know, and never follow links in their memos.":
    "Các khoản claimable không mời mà đến là mồi lừa phổ biến. Đừng nhận tài sản bạn không biết, và đừng bao giờ mở link trong memo của chúng.",
  "{count} besides XLM.": "{count} ngoài XLM.",
  "{n} trustline": "{n} trustline",
  "{n} trustlines": "{n} trustline",
  "the last {n} payment": "{n} khoản thanh toán gần nhất",
  "the last {n} payments": "{n} khoản thanh toán gần nhất",

  // watchlist
  "Already in your watchlist": "Đã có trong danh sách theo dõi",
  "20 wallets is the limit": "Tối đa 20 ví",
  "Paste a wallet address.": "Dán một địa chỉ ví.",
  Label: "Nhãn",
  Address: "Địa chỉ",
  Grade: "Hạng",
  "New since last": "Mới từ lần trước",
  Scanned: "Đã quét",
  "Add wallet": "Thêm ví",
  "Saved in this browser only.": "Chỉ lưu trong trình duyệt này.",
  "Address (required)": "Địa chỉ (bắt buộc)",
  "Label (optional)": "Nhãn (không bắt buộc)",
  Add: "Thêm",
  "Re-scan all": "Quét lại tất cả",
  "Your browser is not saving data; this list will be gone when you close the tab.":
    "Trình duyệt của bạn không lưu dữ liệu; danh sách này sẽ mất khi bạn đóng tab.",
  "No saved wallets yet. Add one to re-check it later.":
    "Chưa có ví nào được lưu. Thêm một ví để kiểm tra lại sau.",
  Actions: "Thao tác",
  "+{n} HIGH": "+{n} CAO",
  Scanning: "Đang quét",
  "could not read": "không đọc được",
  partial: "chưa đầy đủ",
  never: "chưa bao giờ",
  "Actions for {label}": "Thao tác cho {label}",
  "Scan now": "Quét ngay",
  Rename: "Đổi tên",
  Remove: "Xoá",
  "Rename wallet": "Đổi tên ví",
  "Remove {label}?": "Xoá {label}?",
  "It leaves this browser's list. Nothing on-chain changes.":
    "Ví sẽ rời khỏi danh sách trong trình duyệt này. Không có gì on-chain thay đổi.",
} satisfies Record<string, string>
