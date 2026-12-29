---
title: "Đo công suất ô tô: công suất tại bánh xe (WHP), công suất động cơ (BHP) và cách đọc kết quả băng thử (dyno)"
slug: "do-cong-suat-o-to-whp-bhp-dyno"
description: "Phân biệt băng thử động cơ (engine dyno) và băng thử tại bánh xe (chassis dyno), máy đo quán tính và máy kiểm soát tải; hiểu đường công suất/mô-men, hệ số hiệu chỉnh, sai số và cách so sánh trước–sau có thể lặp lại."
category: maintenance
topicGroup: performance
status: published
pubDate: 2026-12-25
updatedAt: "2026-12-25T22:22:00+07:00"
coverImage: "assets/images/knowledge/photography/engine-bay-detail.webp"
coverAlt: "Khoang động cơ ô tô mở, nhìn thấy các chi tiết cơ khí và đường ống"
author: "LostProject Editorial"
readingTime: "11 phút đọc"
tags: ["đo công suất", "dyno", "WHP", "mô-men xoắn", "hiệu năng động cơ"]
featured: false
facebookCopy: |
  Một phiếu đo công suất có con số lớn chưa đủ chứng minh xe đã mạnh hơn.
  
  Cần biết công suất được đo ở trục động cơ hay tại bánh xe, máy đo dùng quán tính hay có kiểm soát tải, kết quả được hiệu chỉnh theo tiêu chuẩn nào và các lần chạy có lặp lại được không.
  
  So sánh có ý nghĩa phải dùng cùng xe, cùng máy, cùng cách cố định, điều kiện gần tương đương và có dữ liệu vận hành đi kèm.
  
  #LOSTPROJECT #DoCongSuat #Dyno
sources:
  - title: "SAE International – J1349_202511 Engine Power Test Code"
    url: "https://saemobilus.sae.org/standards/j1349_202511-engine-power-test-code-spark-ignition-compression-ignition-installed-net-power-torque-rating"
    supports: "Phạm vi phương pháp xác định công suất và mô-men xoắn động cơ lắp trên xe theo điều kiện thử có kiểm soát; không được tự động coi là quy tắc quy đổi WHP sang công suất trục khuỷu."
  - title: "Energies – Engine dynamometer and chassis dynamometer measurements"
    url: "https://www.mdpi.com/1996-1073/15/7/2402"
    supports: "Khác biệt giữa đo động cơ trên engine dyno và đo công suất truyền tới con lăn thông qua bánh xe, cùng những yếu tố ảnh hưởng kết quả."
  - title: "Dynojet – Two-Wheel Drive Automotive Dynamometers"
    url: "https://www.dynojet.com/dynamometers/automotive/two-wheel-drive-2wd/"
    supports: "Chức năng dyno quán tính và cấu hình load-control; các phép thử tải dạng step, sweep và profile do người dùng thiết lập."
  - title: "Dynojet – Power Core User Guide, Dyno Control"
    url: "https://www.dynojet.com/amfile/file/download/file/137/category/284/"
    supports: "Cấu hình dải lấy mẫu và điều khiển lượt dyno; cơ sở để giữ dải chạy và cách ghi dữ liệu nhất quán khi so sánh."
  - title: "Garrett Motion – Turbo System Optimization"
    url: "https://www.garrettmotion.com/racing-and-performance/choosing-a-turbocharger/turbo-system-optimization/"
    supports: "Các thông số cần theo dõi khi thử tải hệ thống tăng áp, gồm áp suất dầu, nhiệt độ dầu/nước, tỷ lệ hòa khí, áp suất đường nạp, áp suất trước turbine và EGT."
---

## Không có một con số công suất nếu thiếu mô tả phép đo

Khi một chiếc xe được giới thiệu là đạt 250 hp, con số đó chưa đủ để kết luận xe mạnh ở mức nào. Cần biết công suất được đo tại trục ra động cơ hay tại bánh xe, bằng loại băng thử nào, theo chuẩn hiệu chỉnh gì, trong điều kiện nào và kết quả có lặp lại được hay không.

Hai bản dyno có cùng đơn vị hp nhưng khác vị trí đo không phải hai phép đo cùng đại lượng. Một kết quả không có trang thông tin phép thử chỉ thích hợp để tham khảo, không phải bằng chứng so sánh chính xác.

<figure class="article-photo-collage">
  <img src="/lostproject/assets/images/knowledge/editorial/do-cong-suat-o-to-whp-bhp-dyno.webp" alt="Khoang động cơ và môi trường xưởng kỹ thuật dùng để minh họa việc đánh giá hiệu năng ô tô." width="1600" height="900" loading="lazy" />
  <figcaption>Ảnh tư liệu minh họa về khoang động cơ và khu vực kỹ thuật; không phải hình ảnh một phép đo dyno hoặc kết quả thử nghiệm của LOSTPROJECT. Ảnh: <a href="https://unsplash.com/photos/a-detailed-view-of-an-open-car-engine-bay-GIPcinVIG7U" target="_blank" rel="noopener noreferrer">Bharat Vishawakarma</a> · <a href="https://unsplash.com/photos/mechanic-repairing-car-in-workshop-e-szzgHNNCs" target="_blank" rel="noopener noreferrer">Xalo Mustafa</a> · <a href="https://unsplash.com/photos/car-oil-dipstick-with-white-cloth-wqvimijWut0" target="_blank" rel="noopener noreferrer">Erik Mclean</a> / Unsplash.</figcaption>
</figure>

## Engine dyno, chassis dyno và WHP/BHP

**Engine dynamometer** đo mô-men xoắn và tốc độ quay ở đầu ra động cơ trong cấu hình thử. Động cơ thường được tháo khỏi xe hoặc ghép vào bệ thử theo một cấu hình kỹ thuật cụ thể. Kết quả cần ghi rõ phụ kiện, hệ thống nạp–xả và điều kiện thử vì những yếu tố này ảnh hưởng công suất đo.

**Chassis dynamometer** đo lực hoặc mô-men truyền tới con lăn từ bánh xe chủ động của chiếc xe hoàn chỉnh. Kết quả đã đi qua các thành phần của hệ truyền động và tiếp xúc lốp–con lăn. Vì vậy, wheel horsepower (WHP) không đồng nghĩa với công suất động cơ đo trực tiếp trên engine dyno.

BHP, CHP và WHP thường bị dùng lẫn trong quảng cáo. Cách ghi an toàn là đọc chính xác tên đại lượng và định nghĩa của phần mềm/đơn vị đo trên báo cáo. Đừng mặc định BHP luôn mang một nghĩa duy nhất trong mọi tài liệu hoặc thị trường.

Không nên lấy WHP cộng một tỷ lệ tổn hao truyền động cố định để tự suy ra công suất trục khuỷu. Tổn hao chịu ảnh hưởng của hộp số, vi sai, hệ dẫn động, dầu truyền động, tốc độ quay, lốp, nhiệt độ và cả cách thực hiện phép đo coast-down nếu có.

## Dyno quán tính và dyno kiểm soát tải khác nhau ra sao?

Trên chassis dyno, hai kiểu thường gặp là:

- **Inertia dyno:** xác định khả năng tăng tốc của khối quán tính đã biết khi bánh xe kéo con lăn. Kiểu thử này phù hợp với các lượt sweep theo dải tốc độ đã định, nhưng phép đo ngắn có thể không tái tạo đầy đủ tình huống xe phải duy trì tải lâu.
- **Load-control / eddy-current dyno:** bổ sung cơ cấu hấp thụ và điều khiển tải. Thiết bị có thể giữ tải hoặc thực hiện các bài thử step, sweep và profile tải đã thiết lập. Nó hữu ích khi cần quan sát phản ứng của động cơ ở điểm tải hoặc trạng thái ổn định, không chỉ một lần tăng tốc nhanh.

Một máy có khả năng load-control không tự động làm mọi kết quả chính xác hơn. Độ tin cậy vẫn phụ thuộc hiệu chuẩn, cảm biến lực/tốc độ, cấu hình xe, cách khóa bánh, quạt làm mát, người vận hành và quy trình lặp lại. Báo cáo cần ghi loại dyno và chế độ test thay vì chỉ ghi tên thương hiệu máy.

## Đọc biểu đồ theo thứ tự

**1. Xác định trục và dải vòng tua.** Kiểm tra trục ngang là RPM động cơ hay tốc độ con lăn/xe, đơn vị công suất là hp, PS hay kW, và phần mềm lấy RPM bằng tín hiệu nào. Nếu RPM bị suy ra sai tỷ số truyền hoặc tín hiệu đọc không ổn định, đường mô-men và công suất có thể sai.

**2. Đọc mô-men trước công suất.** Mô-men cho biết lực quay theo tốc độ động cơ. Công suất là tốc độ thực hiện công; quan hệ vật lý là P = T × ω, trong đó T là mô-men và ω là tốc độ góc. Vì thế, mức mô-men cao ở vùng vòng tua thấp không tự nói lên công suất cực đại, còn công suất đỉnh không nói hết cảm giác kéo ở vùng sử dụng hàng ngày.

**3. Xem hình dạng đường cong.** Chú ý vùng mô-men bắt đầu tăng, vùng duy trì, điểm suy giảm và các đoạn gợn bất thường. Đường cong có bước nhảy, tụt đột ngột hoặc dao động cần được đối chiếu với log misfire, điều khiển bướm ga, giới hạn mô-men, nhiệt độ, áp suất nhiên liệu và tín hiệu cảm biến. Không được kết luận lỗi cơ khí chỉ từ một vết lõm trên đồ thị.

**4. Đọc nhiều lượt chạy.** Lượt cao nhất không nhất thiết là lượt đại diện. Xem độ phân tán giữa các lượt, tình trạng nhiệt, thời gian nghỉ làm mát và lý do hủy lượt. Nếu kết quả chỉ tăng ở lượt đầu rồi giảm nhanh, heat soak hoặc chiến lược bảo vệ nhiệt có thể là yếu tố cần điều tra.

## Correction factor không phải phép quy đổi WHP sang BHP

Không khí có nhiệt độ, áp suất và độ ẩm khác nhau sẽ ảnh hưởng khả năng nạp khí của động cơ. Một số phương pháp thử dùng hệ số hiệu chỉnh để quy kết quả về điều kiện tham chiếu. Báo cáo phải nêu giá trị raw hay corrected, chuẩn hiệu chỉnh và phiên bản áp dụng.

SAE J1349 là tiêu chuẩn cho phép đo công suất/mô-men động cơ theo phạm vi của nó; không được trích tên tiêu chuẩn này để ngụ ý mọi phép đo chassis dyno đều đã được quy đổi đúng hoặc để chứng minh một tỷ lệ drivetrain loss cố định. Hệ số hiệu chỉnh khí quyển cũng không phải công cụ biến công suất tại bánh xe thành công suất trục khuỷu.

Khi hai xưởng dùng loại dyno, cách hiệu chỉnh hoặc phương pháp lấy dữ liệu khác nhau, không nên lấy hiệu hai con số làm mức tăng chính xác của xe. So sánh đáng tin hơn là trước–sau trên cùng thiết bị, cùng chế độ thử và có ghi rõ điều kiện.

## Quy trình trước–sau để đánh giá một thay đổi

| Nhóm dữ liệu | Cần ghi | Vì sao quan trọng |
|---|---|---|
| Cấu hình xe | Mã động cơ, hộp số, hệ dẫn động, phần cứng, nhiên liệu | Xác định đúng đối tượng so sánh. |
| Thiết bị | Loại dyno, chế độ tải, ngày hiệu chuẩn, phần mềm | Tránh so sánh hai phương pháp khác nhau. |
| Điều kiện xe | Lốp, áp suất, nhiệt độ lốp, cách cố định, cấp số | Giảm thay đổi do tiếp xúc và thao tác. |
| Môi trường | Nhiệt độ, áp suất khí quyển, độ ẩm, luồng gió làm mát | Hiểu ảnh hưởng điều kiện thử. |
| Kết quả | Đồ thị gốc, raw/corrected, công suất, mô-men, RPM | Giữ lại dữ liệu có thể kiểm tra. |
| Trạng thái vận hành | Nhiệt độ nước/dầu/nạp, lambda, boost, áp suất dầu và dữ liệu liên quan | Kiểm tra động cơ có đang hoạt động trong giới hạn phù hợp. |

Trước thử tải, phải xử lý lỗi đang hoạt động, rò rỉ nhiên liệu/khí nạp, misfire, quá nhiệt, áp suất dầu bất thường hoặc dấu hiệu hư hỏng truyền động. Với động cơ tăng áp, Garrett khuyến nghị theo dõi dầu, nước, tỷ lệ hòa khí, áp suất nạp, áp suất trước turbine và nhiệt độ khí xả. Thông số thực tế phụ thuộc loại động cơ và cảm biến xe có trang bị.

Khi so sánh, giữ cùng loại nhiên liệu, mức nhiên liệu, cấp số, thiết lập quạt, cách cố định xe và trình tự warm-up. Lưu toàn bộ lượt chạy, gồm lượt không đạt và lý do loại bỏ. Không chọn duy nhất đường cong đẹp nhất để công bố.

## Một tờ dyno đạt yêu cầu tối thiểu cần có gì?

Một báo cáo nên thể hiện tên cơ sở đo, ngày thử, thông tin xe, loại dyno, cấu hình dẫn động, đơn vị, trục đồ thị, dải RPM, loại kết quả raw/corrected, phương pháp hiệu chỉnh và các lượt chạy. Nếu có chỉnh ECU hoặc thay phần cứng, cần lưu cả log dữ liệu vận hành, mã lỗi và cấu hình trước–sau.

**Kết luận:** Hãy hỏi ba điều trước khi tin một con số dyno: đo ở đâu, bằng phương pháp nào và điều kiện có lặp lại không. Một biểu đồ có dữ liệu và thông tin phép thử có giá trị hơn một tấm ảnh chỉ có con số horsepower lớn.

*Giới hạn: bài viết giải thích phương pháp đo và đọc kết quả, không đưa ra mức công suất mục tiêu hay tỷ lệ tổn hao dùng chung cho mọi xe. Quy trình và tiêu chí chính thức phải theo thiết bị, tiêu chuẩn áp dụng và hướng dẫn của nhà sản xuất.*
