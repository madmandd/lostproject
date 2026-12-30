# LOSTPROJECT — 100 chủ đề kiến thức và marketing có giá trị

Phiên bản 1.0 · 23/12/2026

## Cách dùng

Đây là bản đồ biên tập và tăng trưởng nội dung, không phải lịch tự động xuất bản 100 bài. Thư viện hiện có 49 bài `published` (38 bài về lốp, 8 bài bảo dưỡng và 3 bài chăm sóc xe). Bản roadmap vẫn là khung ưu tiên, không phải lịch xuất bản hàng loạt; các chủ đề đã có bài tương ứng được ghi nhận bên dưới. Mỗi bài mới phải qua nghiên cứu nguồn, đối chiếu đúng ứng dụng và CI trước khi chuyển sang `published`.

**Mã ý định:** A = thu hút người có vấn đề/câu hỏi; T = xây niềm tin bằng giải thích và bằng chứng; C = hỗ trợ quyết định mua/sửa/chọn dịch vụ; R = chăm sóc sau mua/sau dịch vụ và quay lại.

**Ưu tiên:** P0 = rủi ro an toàn/chi phí lớn hoặc nhu cầu quyết định cao; P1 = giá trị rõ nhưng ít cấp bách hơn; P2 = chủ đề ngách, chỉ triển khai khi có nguồn và bối cảnh phù hợp.

Không dùng marketing để tạo nỗi sợ giả, tự khen dịch vụ, dựng review, bịa giá hoặc biến bài kiến thức thành quảng cáo. CTA tốt là bước kiểm tra, tài liệu cần xem, câu hỏi cần hỏi xưởng hoặc tiêu chí ra quyết định.

### Trạng thái triển khai tại 26/12/2026

Cụm bổ sung về hiệu năng động cơ và hệ thống xả được phát triển ngoài 100 chủ đề ban đầu do phát hiện khoảng trống nội dung kỹ thuật. Năm bài đã xuất bản được ghi nhận ở mục bổ sung sau danh mục, không thay đổi thứ tự hoặc số hiệu của roadmap gốc.

| Mục đã triển khai | Bài viết |
|---|---|
| Kiểm tra và chọn lốp mới | `kiem-tra-lop-moi-truoc-khi-lap` |
| Vá lốp đúng vùng và giới hạn sửa chữa | `va-lop-o-to-dung-quy-trinh` |
| Cân bằng động và góc đặt bánh | `can-bang-dong-va-can-chinh-goc-dat-banh` |
| TPMS sau khi thay lốp | `tpms-sau-khi-thay-lop` |
| Lắp directional và asymmetric | `lop-directional-va-asymmetric-lap-dung-chieu` |
| Kiểm tra sau va chạm ổ gà | `sau-khi-sap-o-ga-can-kiem-tra-gi` |
| Thay một/cặp lốp, vị trí lắp cặp mới | `thay-hai-lop-moi-lap-o-truc-sau` |
| Áp suất, mã kích thước, OE, run-flat, mòn và aquaplaning | Các bài hiện có trong nhóm `tires` |

Tình trạng hình ảnh: 41/41 bài có một ảnh nội dung riêng, khác cover, lưu cục bộ và có alt text/chú thích; gồm sơ đồ kỹ thuật biên tập và ảnh Unsplash đã lưu WebP với tác giả/trang nguồn trong asset register. Bộ xác minh kiểm tra ảnh không lặp, đủ nguồn và đường dẫn ảnh tồn tại trước khi build được chấp nhận.

## Danh mục 100 chủ đề

### Nền tảng đã rà soát và viết lại (1–7)

| # | Chủ đề | Ưu tiên | Vai trò |
|---:|---|:---:|:---:|
| 1 | Lốp đắt tiền có đáng tiền? Cách so sánh trước khi mua | P0 | T |
| 2 | Chọn lốp theo thương hiệu hay theo đúng mã sản phẩm? | P0 | T |
| 3 | Lốp mòn, lão hóa hay hư hỏng: khi nào phải thay? | P0 | A |
| 4 | Bơm lốp bao nhiêu PSI? Lấy đúng áp suất trên xe | P0 | A |
| 5 | Chọn dầu động cơ: 5W-30 chưa đủ để biết có đúng dầu | P0 | C |
| 6 | DOT 3, DOT 4, DOT 5 và DOT 5.1: khác nhau ở đâu? | P0 | T |
| 7 | Chọn nước làm mát: màu sắc không cho biết có tương thích | P0 | A |

### Mua lốp, thay lốp và fitment (8–20)

| # | Chủ đề | Ưu tiên | Vai trò |
|---:|---|:---:|:---:|
| 8 | Thay hai lốp hay cả bốn: quyết định theo độ mòn và hệ dẫn động | P0 | T |
| 9 | Chỉ thay một lốp: khi nào có thể và khi nào rủi ro | P0 | T |
| 10 | Đọc mã 205/55 R16: từng con số thực sự có nghĩa gì | P1 | A |
| 11 | Chỉ số tải 91, 94, 98: chọn sai có hậu quả gì | P0 | T |
| 12 | Chỉ số tốc độ H, V, W: không phải tốc độ nên chạy | P1 | A |
| 13 | XL, Reinforced và HL: khác nhau ở tải trọng và cấu trúc nào | P1 | T |
| 14 | Dấu MO, star, AO, N và dấu OE khác gì nhau | P1 | T |
| 15 | Mã DOT tuần/năm: lốp tồn kho bao lâu thì cần cân nhắc | P0 | C |
| 16 | Lốp run-flat và lốp thường: xe cần trang bị gì đi kèm | P1 | T |
| 17 | Touring, Comfort, Sport và UHP: chọn theo đường chạy nào | P1 | T |
| 18 | Lốp mùa mưa và all-season: có phù hợp điều kiện Việt Nam không | P2 | T |
| 19 | Một báo giá thay lốp cần bao gồm những hạng mục nào | P0 | C |
| 20 | Nhận lốp mới tại xưởng: checklist kiểm tra trước khi lắp | P0 | C |

### Bảo dưỡng, sửa chữa và tuổi thọ lốp (21–35)

| # | Chủ đề | Ưu tiên | Vai trò |
|---:|---|:---:|:---:|
| 21 | Có phải xe nào cũng cần đảo lốp định kỳ | P1 | R |
| 22 | Lốp directional và asymmetric: lắp sai chiều gây vấn đề gì | P1 | A |
| 23 | Cân bằng động và căn chỉnh góc đặt bánh: khác nhau thế nào | P0 | A |
| 24 | Mòn hai vai, mòn giữa, mòn một bên: đọc dấu vết đúng cách | P0 | A |
| 25 | Mòn mặt trong bánh trước: khi nào cần kiểm tra treo và alignment | P0 | T |
| 26 | Đo độ sâu gai lốp ở đâu và bằng dụng cụ nào | P1 | A |
| 27 | Cán đinh có vá được không: vùng sửa và giới hạn kỹ thuật | P0 | A |
| 28 | Phồng hông lốp sau khi sập ổ gà: có nên tiếp tục chạy | P0 | A |
| 29 | Nứt chân chim và lão hóa lốp: phân biệt bề mặt với hư hỏng sâu | P1 | A |
| 30 | Lốp mới chạy vài nghìn km đã mòn nhanh: kiểm tra gì trước | P1 | T |
| 31 | Áp suất lốp giảm qua đêm: van, mép tanh hay vết thủng | P0 | A |
| 32 | Sau khi cán ổ gà hoặc va lề cần kiểm tra những gì | P0 | A |
| 33 | Bảo quản lốp tháo khỏi xe: nhiệt, ánh sáng và tư thế lưu kho | P2 | R |
| 34 | Lốp dự phòng full-size và space-saver: giới hạn dùng khác nhau | P1 | A |
| 35 | TPMS báo lỗi sau khi thay lốp: cảm biến hay cần reset | P1 | C |

### An toàn, mặt đường và hiệu năng lốp (36–48)

| # | Chủ đề | Ưu tiên | Vai trò |
|---:|---|:---:|:---:|
| 36 | Aquaplaning xảy ra như thế nào và vì sao gai lốp quan trọng | P0 | A |
| 37 | Phanh ướt: đọc kết quả test lốp sao cho không hiểu sai | P0 | T |
| 38 | Rãnh gai thoát nước không đồng nghĩa lốp nào cũng chống trượt nước tốt | P1 | T |
| 39 | Lốp bám tốt có rút ngắn mọi tình huống phanh không | P1 | A |
| 40 | Lốp ảnh hưởng đến ABS, ESC và kiểm soát ổn định thế nào | P1 | T |
| 41 | Áp suất tăng khi lốp nóng: khi nào không nên xả hơi | P0 | A |
| 42 | Thiếu áp suất làm tăng nhiệt và cản lăn ra sao | P1 | T |
| 43 | Tiếng ồn lốp: phân biệt tiếng gai, bạc đạn và mặt đường | P1 | A |
| 44 | Đường kính mâm lớn hơn: thay đổi gì ngoài ngoại hình | P1 | T |
| 45 | Lốp bản rộng hơn có luôn tăng độ bám | P1 | T |
| 46 | Lốp quá nhiệt hoặc có mùi cao su sau chạy nhanh: cần làm gì | P0 | A |
| 47 | Chở đủ người và hành lý: đọc bảng áp suất theo tải như thế nào | P1 | C |
| 48 | Lốp vành mỏng chạy đường xấu: rủi ro cho hông và mâm | P1 | T |

### Mâm, nâng cấp và chơi xe có kiểm soát (49–58)

| # | Chủ đề | Ưu tiên | Vai trò |
|---:|---|:---:|:---:|
| 49 | Offset ET và độ rộng mâm: kiểm tra trước khi đổi mâm | P0 | T |
| 50 | Center bore và hub-centric ring: khi nào cần vòng định tâm | P1 | T |
| 51 | Wheel spacer: tác động đến tải ổ bi và khoảng hở | P1 | T |
| 52 | Đổi size lốp: tính đường kính lăn và sai số đồng hồ tốc độ | P0 | T |
| 53 | Lốp cạ vè khi đánh lái hết: kiểm tra theo thứ tự nào | P0 | A |
| 54 | Hạ gầm bằng lò xo hay coilover: ảnh hưởng tới hình học treo | P1 | T |
| 55 | Phanh lớn có chắc chắn dừng xe ngắn hơn | P1 | T |
| 56 | Má phanh street và track: khác compound, nhiệt và tiếng ồn | P1 | T |
| 57 | Lốp street và semi-slick: điều kiện nóng/ướt và cách dùng | P1 | T |
| 58 | Sau khi thay treo/mâm/lốp cần kiểm tra lại những gì | P0 | C |

### Động cơ, dầu, lọc và hệ thống làm mát (59–73)

| # | Chủ đề | Ưu tiên | Vai trò |
|---:|---|:---:|:---:|
| 59 | Dầu cho động cơ turbo và phun xăng trực tiếp: cần đọc tiêu chuẩn nào | P1 | T |
| 60 | Hao dầu động cơ: đo đúng trước khi kết luận mức tiêu thụ | P0 | A |
| 61 | Dầu trên mức MAX: vì sao châm quá tay cũng có hại | P0 | A |
| 62 | Đèn áp suất dầu đỏ khác cảnh báo mức dầu thấp như thế nào | P0 | A |
| 63 | Lọc dầu: bypass valve, độ lọc và mã phụ tùng phù hợp | P1 | T |
| 64 | Chu kỳ thay dầu trong điều kiện severe service là gì | P1 | R |
| 65 | Hao dầu do rò rỉ hay đốt dầu: phân biệt bằng dấu hiệu nào | P0 | A |
| 66 | PCV và thông hơi cácte: liên quan gì đến rò rỉ/hao dầu | P1 | T |
| 67 | Mất nước làm mát: dùng pressure test để tìm rò rỉ | P0 | A |
| 68 | Động cơ quá nhiệt: dừng xe và xử lý an toàn theo thứ tự | P0 | A |
| 69 | Nắp két nước/nắp bình phụ: van áp suất làm việc như thế nào | P2 | T |
| 70 | Thermostat kẹt mở/kẹt đóng: nhiệt độ và sưởi thay đổi ra sao | P1 | A |
| 71 | Bơm nước rò rỉ hoặc có tiếng: dấu hiệu và kiểm tra | P1 | A |
| 72 | Quạt két nước chạy liên tục hoặc không chạy: cần xem gì | P1 | A |
| 73 | Lọc gió động cơ bẩn: đo/kiểm tra hay thay theo cảm giác | P2 | R |

### Phanh, truyền động và chẩn đoán hệ thống (74–87)

| # | Chủ đề | Ưu tiên | Vai trò |
|---:|---|:---:|:---:|
| 74 | DOT 4 LV và ISO 4925 Class 6: vì sao ABS/ESC quan tâm độ nhớt | P0 | T |
| 75 | Kiểm tra dầu phanh: bút đo độ ẩm và máy đo điểm sôi khác gì | P0 | T |
| 76 | Xả gió ABS/ESC: vì sao một số xe cần kích hoạt bằng máy chẩn đoán | P1 | T |
| 77 | Bàn đạp phanh mềm: phân loại nguyên nhân trước khi thay dầu | P0 | A |
| 78 | Má phanh mòn: đo chiều dày và kiểm tra mòn lệch thế nào | P1 | A |
| 79 | Đĩa phanh có rãnh, gờ hoặc đảo: khi nào cần thay | P1 | A |
| 80 | Vô-lăng rung khi phanh: phân biệt đĩa, moay-ơ và treo | P0 | A |
| 81 | Cùm phanh bó: dấu hiệu nhiệt, mòn lệch và kéo xe | P1 | A |
| 82 | Ống dầu phanh nứt/phồng: kiểm tra bằng mắt có đủ không | P0 | A |
| 83 | ATF, CVT và DCT: tuyệt đối không gọi chung là dầu hộp số | P0 | T |
| 84 | Thay dầu hộp số theo km hay theo điều kiện vận hành | P1 | R |
| 85 | Ắc quy AGM, EFB và thường: xe Start-Stop cần loại nào | P1 | T |
| 86 | Điện áp ắc quy tĩnh có đủ kết luận ắc quy khỏe | P1 | A |
| 87 | Máy phát, dòng rò và ắc quy hết sau một đêm | P0 | A |

### Chăm sóc xe, trải nghiệm và quyết định dịch vụ (88–100)

| # | Chủ đề | Ưu tiên | Vai trò |
|---:|---|:---:|:---:|
| 88 | Điều hòa thiếu gas hay bị rò: vì sao nạp thêm chưa phải sửa chữa | P0 | A |
| 89 | Lọc cabin bẩn và dàn lạnh bẩn: dấu hiệu nào thực sự cần vệ sinh | P1 | R |
| 90 | Vệ sinh nội thất da, nhựa mềm và màn hình: hóa chất nào cần tránh | P1 | R |
| 91 | Mâm và bụi phanh: làm sạch mà không hại bề mặt | P2 | R |
| 92 | Đánh bóng sơn: đo độ dày trước khi hiệu chỉnh có ý nghĩa gì | P0 | T |
| 93 | Phủ ceramic và PPF: bảo vệ khác nhau ở điểm nào | P1 | T |
| 94 | Sau detailing cần chăm xe thế nào để giữ kết quả | P1 | R |
| 95 | Ghi lịch bảo dưỡng theo hạng mục: giúp tránh thay trùng và bỏ sót | P1 | R |
| 96 | Checklist xem xe cũ: kiểm tra gì trước khi đặt cọc | P0 | C |
| 97 | Đọc báo giá sửa xe: tách chẩn đoán, phụ tùng, công và phát sinh | P0 | C |
| 98 | Xe rung khi nổ cầm chừng: phân biệt chân máy, misfire và lọt khí | P0 | A |
| 99 | Xe lâu ngày không chạy: lốp, ắc quy, phanh và nhiên liệu cần kiểm tra gì | P1 | R |
| 100 | Đèn cảnh báo nào cần dừng xe ngay và đèn nào cần đặt lịch kiểm tra | P0 | A |

### Cụm bổ sung: hiệu năng động cơ và hệ thống xả (ngoài roadmap 1–100)

| Mã bổ sung | Chủ đề | Nhóm | Vai trò |
|---:|---|---|---|
| 101 | Đo công suất ô tô: WHP, BHP và cách đọc biểu đồ dyno | performance | T |
| 102 | Remap ECU và Stage 1: kiểm tra trước khi tăng công suất | performance | T |
| 103 | Cấu trúc hệ thống xả: catalytic, resonator và muffler | exhaust | T |
| 104 | Thiết kế bầu giảm thanh: âm học, áp suất ngược và chất lượng gia công | exhaust | T |
| 105 | Kiểm định khí thải 2027: kiểm tra hệ thống xả | exhaust | A |

Các chủ đề này tập trung vào phép đo, quy trình xác minh, chất lượng thiết kế và yêu cầu phát thải. Không dùng số công suất chung cho mọi động cơ; không khuyến khích tháo hoặc vô hiệu hóa catalyst, DPF, SCR, cảm biến lambda, OBD hay chức năng bảo vệ.

## Cụm Autocare bổ sung — ưu tiên triển khai từ 26/12/2026

Các bài dưới đây mở rộng Knowledge sang kỹ thuật chăm sóc xe thực tế. Đây là cụm chuyên môn riêng, không gộp với bảo dưỡng cơ khí hoặc bài quảng cáo dịch vụ.

| Chủ đề | Topic group | Ưu tiên | Ý định | Trạng thái |
|---|---|:---:|:---:|---|
| Rửa xe đúng quy trình: giảm nguy cơ xước sơn từ bước đầu tiên | washing | P0 | A/T | Đã xuất bản: `rua-xe-dung-quy-trinh-tranh-xuoc-son` |
| Bọt tuyết nhiều có làm sạch tốt hơn? Surfactant, pha loãng và dwell time | washing | P1 | T | Đã xuất bản: `bot-tuyet-surfactant-ty-le-pha-dwell-time` (bài chuyên sâu bổ sung cho bài rửa xe nền tảng) |
| Water spot: cặn khoáng trên bề mặt hay clearcoat đã bị etching? | paint | P0 | A | Đã xuất bản: `water-spot-can-khoang-vs-clearcoat-etching` |
| Phân chim, xác côn trùng và nhựa cây: xử lý trước khi ăn mòn sơn | washing | P0 | A | Đã xuất bản: `phan-chim-xac-con-trung-nhua-cay-xu-ly-son` |
| Đo độ dày sơn ô tô: máy đo đang đọc lớp nào trên thép, nhôm và nhựa? | paint | P0 | T | Đã xuất bản: `do-do-day-son-o-to-thep-nhom-nhua` |
| Swirl, haze, hologram và xước sâu: nhận diện trước khi đánh bóng | paint | P1 | A/T | Backlog |
| Đánh bóng sơn: chọn pad, compound và mức correction theo phép test spot | paint | P0 | T | Backlog |
| Ceramic coating, wax, sealant và PPF: chức năng và giới hạn bảo vệ | protection | P1 | C | Backlog |
| Vệ sinh nội thất: phân biệt coated leather, vinyl, PU, textile và soft-touch | interior | P0 | A/T | Backlog |
| Vệ sinh mâm và bụi phanh: chọn hóa chất theo loại finish | wheels | P1 | A/T | Backlog |

Quy tắc hình ảnh: mỗi bài có cover riêng, collage nội dung riêng gồm ba ảnh nguồn riêng và social thumbnail riêng; không tái sử dụng cùng ảnh giữa các bài. Không dùng ảnh stock làm bằng chứng trước/sau hoặc nhận là ca thi công của LOSTPROJECT.

## Quy tắc triển khai theo đợt

1. **Đợt 1 — P0:** ưu tiên an toàn, lỗi gây phát sinh lớn, lựa chọn phụ tùng/chất lỏng, fitment và quyết định thay/sửa. Mỗi bài cần nguồn từ nhà sản xuất/tiêu chuẩn và nguồn độc lập hoặc nhà cung cấp kỹ thuật có trách nhiệm khi phù hợp.
2. **Đợt 2 — P1:** xuất bản khi có dữ liệu đúng ứng dụng; gộp bài trùng intent thành cụm liên kết thay vì tách nhỏ để tăng URL.
3. **Đợt 3 — P2:** chỉ triển khai khi có nguồn đáng tin, người đọc thực sự cần và có giá trị khác với bài hiện hành.

## Cấu trúc bài chuẩn

- **Câu hỏi/quyết định:** người đọc muốn làm gì hoặc tránh lỗi gì?
- **Kết luận thực dụng:** trả lời trực tiếp và nêu điều kiện áp dụng.
- **Cách xác minh:** tem, mã phụ tùng, phép đo, dữ liệu chẩn đoán hoặc tài liệu cần đối chiếu.
- **Ngưỡng hành động:** điều gì tự kiểm tra được, điều gì phải dừng xe hoặc giao kỹ thuật viên.
- **Ngoại lệ và giới hạn:** xe/động cơ/thị trường/phiên bản nào không thể suy rộng.
- **Nguồn tham khảo:** nguồn gốc, URL trực tiếp và claim cụ thể được hỗ trợ.
- **CTA tự nhiên:** kiểm tra thông số, lưu checklist, chuẩn bị câu hỏi hoặc yêu cầu báo giá minh bạch — không tự tạo giá/khả năng sẵn có.

## Chỉ số đánh giá nội dung

Không chỉ đo pageview. Theo dõi truy vấn tìm kiếm có intent đúng, click sang bài liên quan, lưu/chia sẻ checklist, câu hỏi có chất lượng và tỷ lệ chuyển sang bước kiểm tra/báo giá khi có kênh tiếp nhận thật. Gộp hoặc loại bài trùng lặp, intent sai hoặc không giúp ra quyết định.

## Không xuất bản nếu

- Không có nguồn gốc đủ tin cậy cho claim cốt lõi.
- Khái quát thông số từ một xe/một size/một năm sang mọi xe.
- Chủ đề chỉ là định nghĩa hoặc từ khóa nhưng không giúp người đọc hành động.
- Có số liệu, chu kỳ, giá, review, kết quả test hoặc công dụng chưa xác minh.
- Nội dung khuyến khích thao tác nguy hiểm với phanh, lái, nhiên liệu, điện cao áp hoặc hệ thống đang nóng/áp suất.
