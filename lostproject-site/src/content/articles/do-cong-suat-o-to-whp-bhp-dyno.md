---
title: "Đo công suất ô tô: WHP, BHP và cách đọc biểu đồ dyno"
slug: "do-cong-suat-o-to-whp-bhp-dyno"
description: "Phân biệt công suất tại bánh xe và công suất động cơ, đọc đường mô-men xoắn trên dyno, hiểu sai số phép đo và cách so sánh trước – sau nâng cấp có cơ sở."
category: maintenance
topicGroup: performance
status: published
pubDate: 2026-12-25
coverImage: "assets/images/knowledge/photography/engine-bay-detail.webp"
coverAlt: "Khoang động cơ ô tô mở, nhìn thấy các chi tiết cơ khí và đường ống"
author: "LostProject Editorial"
readingTime: "7 phút đọc"
tags: ["đo công suất", "dyno", "WHP", "BHP", "mô-men xoắn", "hiệu năng động cơ"]
featured: false
facebookCopy: |
  Một tờ dyno có con số công suất lớn chưa đủ chứng minh xe đã mạnh hơn.

  Cần biết máy đo công suất tại bánh xe hay tại trục khuỷu, biểu đồ mô-men xoắn thay đổi ra sao, điều kiện đo có đồng nhất không và xe có lặp lại được kết quả hay không.

  So sánh đúng là cùng xe, cùng máy, cùng điều kiện và có dữ liệu trước – sau.

  #LOSTPROJECT #Dyno #WHP #EnginePerformance
sources:
  - title: "SAE International – J1349_202511 Engine Power Test Code"
    url: "https://saemobilus.sae.org/standards/j1349_202511-engine-power-test-code-spark-ignition-compression-ignition-installed-net-power-torque-rating"
    supports: "Tiêu chuẩn phương pháp đo công suất và mô-men xoắn động cơ lắp trên xe, hướng tới kết quả lặp lại và phản ánh điều kiện sử dụng thực tế; không cổ súy tối ưu điều kiện đo để tạo con số đẹp."
  - title: "Energies – Engine dynamometer and chassis dynamometer measurements"
    url: "https://www.mdpi.com/1996-1073/15/7/2402"
    supports: "Phân biệt phép đo trực tiếp trên băng thử động cơ và phép đo công suất truyền tới con lăn qua bánh xe; giải thích các khác biệt của cấu hình băng thử."
  - title: "Dynojet – WHP or CHP: Which Should You Trust?"
    url: "https://www.dynojet.com/blog/whp-or-chp-which-should-you-trust/"
    supports: "Phân biệt wheel horsepower và crank horsepower, nhấn mạnh không được coi hai loại kết quả là cùng một đại lượng."
  - title: "Garrett Motion – Turbo System Optimization"
    url: "https://www.garrettmotion.com/racing-and-performance/choosing-a-turbocharger/turbo-system-optimization/"
    supports: "Các dữ liệu vận hành cần theo dõi khi đánh giá một hệ thống tăng áp, gồm tỷ lệ hòa khí, áp suất nạp, áp suất trước turbine và nhiệt độ khí xả."
---

## Con số horsepower phải đi cùng phương pháp đo

Khi nói một chiếc xe đạt 250 hp, câu hỏi đầu tiên không phải là “mạnh bao nhiêu?” mà là **250 hp được đo ở đâu, bằng thiết bị nào và theo điều kiện nào?** Một kết quả không có thông tin phép đo rất dễ gây hiểu nhầm khi so sánh xe nguyên bản với xe đã nâng cấp.

<figure class="article-photo-collage">
  <img src="/lostproject/assets/images/knowledge/editorial/do-cong-suat-o-to-whp-bhp-dyno.webp" alt="Khoang động cơ và môi trường xưởng kỹ thuật dùng để minh họa việc đánh giá hiệu năng ô tô." width="1600" height="900" loading="lazy" />
  <figcaption>Ảnh tư liệu minh họa về khoang động cơ và khu vực kỹ thuật; không phải hình ảnh một phép đo dyno hoặc kết quả thử nghiệm của LOSTPROJECT. Ảnh: <a href="https://unsplash.com/photos/a-detailed-view-of-an-open-car-engine-bay-GIPcinVIG7U" target="_blank" rel="noopener noreferrer">Bharat Vishawakarma</a> · <a href="https://unsplash.com/photos/mechanic-repairing-car-in-workshop-e-szzgHNNCs" target="_blank" rel="noopener noreferrer">Xalo Mustafa</a> · <a href="https://unsplash.com/photos/car-oil-dipstick-with-white-cloth-wqvimijWut0" target="_blank" rel="noopener noreferrer">Erik Mclean</a> / Unsplash.</figcaption>
</figure>

## WHP và công suất động cơ không phải một con số

**Engine dyno** đo đầu ra của động cơ trên băng thử động cơ, thường tại trục ra theo cấu hình thử. **Chassis dyno** đo công suất truyền tới con lăn qua bánh xe chủ động. Vì kết quả chassis dyno đi qua lốp, bánh xe và hệ truyền động, nó không đồng nghĩa với công suất đo trực tiếp ở trục khuỷu.

- **WHP (wheel horsepower):** công suất tại bánh xe hoặc tại con lăn theo cách gọi của đơn vị đo.
- **BHP/CHP:** các cách gọi thường gặp cho công suất phanh/công suất động cơ, nhưng cần xem báo cáo định nghĩa cụ thể đang dùng.
- **Mô-men xoắn:** lực quay tại một tốc độ động cơ nhất định. Công suất được hình thành từ mô-men xoắn và tốc độ quay; vì vậy một đỉnh công suất không mô tả toàn bộ khả năng kéo của xe.

Không lấy một tỷ lệ tổn hao truyền động cố định để tự quy đổi WHP thành công suất trục khuỷu. Hộp số, hệ dẫn động, lốp, nhiệt độ, tình trạng xe và phương pháp đo đều có thể làm thay đổi kết quả.

## Đọc đường cong thay vì chỉ nhìn số đỉnh

Một bản dyno nên được đọc theo ít nhất ba lớp:

**1. Đường công suất.** Cho biết công suất biến đổi theo vòng tua. Cần chú ý vùng vòng tua mà công suất được duy trì, không chỉ điểm cực đại.

**2. Đường mô-men xoắn.** Cho biết cách động cơ tạo lực kéo trong dải vòng tua. Một cấu hình có thể tăng công suất đỉnh nhưng làm mô-men ở vùng sử dụng thường xuyên kém đi; điều đó không nhất thiết phù hợp xe đi phố.

**3. Độ lặp lại của các lần chạy.** Nếu nhiều lượt đo liên tiếp chênh lệch lớn, cần xem lại nhiệt độ nạp, nhiệt động cơ, điều kiện làm mát, độ bám lốp, cách cố định xe hoặc chiến lược bảo vệ của ECU. Không nên chọn duy nhất lượt có kết quả cao nhất để quảng bá.

## So sánh trước và sau nâng cấp thế nào cho có cơ sở?

Để đánh giá một thay đổi, nên giữ càng nhiều biến số càng tốt:

- Cùng một máy dyno, cùng loại cấu hình và cùng cách hiệu chỉnh dữ liệu.
- Cùng xe, cùng nhiên liệu, cùng loại lốp và áp suất lốp được kiểm soát.
- Ghi lại cấp số, dải vòng tua, nhiệt độ môi trường, nhiệt độ khí nạp và tình trạng làm mát.
- Lưu đồ thị gốc, không chỉ lưu ảnh con số cuối cùng.
- Chạy lặp lại theo quy trình an toàn của đơn vị đo; ghi rõ lượt nào bị hủy và lý do.

Các hệ thống dyno có thể áp dụng hệ số hiệu chỉnh khí quyển khác nhau. Vì thế, khi hai xưởng dùng thiết bị hoặc cách hiệu chỉnh khác nhau, không nên xem chênh lệch giữa hai tờ giấy là mức tăng công suất chính xác của chiếc xe.

## Dyno không thay thế việc kiểm tra sức khỏe động cơ

Trước khi đo tải lớn, cần xác nhận xe không có lỗi đang hoạt động, rò rỉ nhiên liệu hoặc khí nạp, dấu hiệu quá nhiệt, bất thường áp suất dầu, đánh lửa hoặc truyền động. Với động cơ tăng áp, dữ liệu như tỷ lệ hòa khí, áp suất nạp, áp suất phía turbine và nhiệt độ khí xả có ý nghĩa quan trọng khi đánh giá tải.

Nếu xe misfire, hụt nhiên liệu, có cảnh báo nhiệt hoặc hệ thống truyền động bất thường, ưu tiên chẩn đoán thay vì cố chạy dyno để lấy con số. Phép đo tải không phải bài kiểm tra thay thế cho sửa chữa.

**Kết luận:** Một kết quả dyno đáng tin phải trả lời được ba câu hỏi: đo đại lượng nào, đo trong điều kiện nào và kết quả có lặp lại được không. Khi so sánh nâng cấp, hãy giữ dữ liệu gốc và phương pháp đo nhất quán.

*Giới hạn: bài viết giải thích nguyên tắc đo và đọc kết quả, không đưa ra mức công suất mục tiêu hay mức tăng công suất chung cho mọi động cơ. Quy trình chính thức phụ thuộc thiết bị, loại động cơ và hướng dẫn của nhà sản xuất xe.*
