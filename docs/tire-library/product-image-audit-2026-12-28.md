# Kiểm toán hình ảnh sản phẩm lốp — 2026-12-28

## Trạng thái

**Kết quả:** kiểm toán đối chiếu metadata và object R2 hoàn tất ở cấp đường dẫn, định danh và fingerprint ETag. Chưa hoàn tất kiểm duyệt thị giác toàn bộ ảnh; chưa thay đổi metadata, ảnh nguồn hoặc object R2. Không được coi danh mục ảnh hiện tại là đã đạt kiểm duyệt hình ảnh cuối cùng.

Phạm vi chỉ là LOSTPROJECT. Báo cáo được tạo trên nhánh `audit/tire-product-images-2026-12-28`; production `main` không bị sửa.

Bảng kiểm từng sản phẩm (924 dòng), gồm Product ID, brand/model, kích thước, thư mục nguồn, số ảnh, object R2, ảnh chính, toàn bộ gallery path, source filename, cờ review và trạng thái duyệt thị giác: [product-image-audit-2026-12-28.csv](./product-image-audit-2026-12-28.csv). Trạng thái ảnh trong CSV được đặt rõ là `NOT_VISUALLY_REVIEWED`; số object khớp không đồng nghĩa ảnh đã được xác nhận đúng sản phẩm.

## Nguồn và phương pháp

- Metadata R2: `assets/data/lostproject-tire-library-v2.json.gz`.
- Object prefix: `assets/images/tires/catalog/` trong bucket `lostproject-assets`.
- Inventory người dùng: `CATALOG_TIRES_LOSTPROJECT_PRICE_AUDIT.xlsx`, các sheet `Products` và `Images`.
- Logic tải thư viện: `lostproject-site/src/data/tire-library.ts`.
- Trang chi tiết: `lostproject-site/src/pages/tires/[slug].astro`.

Đã giải nén metadata, lấy toàn bộ danh sách object R2 qua phân trang, so sánh tập đường dẫn metadata với key thật, kiểm tra ID ảnh, đếm ảnh theo sản phẩm, so khớp ETag giữa các object, rồi đối chiếu SKU/kích thước trong tên file với record sản phẩm.

**Giới hạn:** kiểm tra tên file, thông số và ETag không thay thế được việc mở từng ảnh để đọc thành lốp, marking, logo, góc chụp và chất lượng hình. Chưa có lượt duyệt thị giác đầy đủ 6.235 ảnh và chưa xác minh độc lập toàn bộ ảnh trên CDN công khai. Vì vậy các kết luận “ảnh sai model” dưới đây là phát hiện có độ tin cậy cao từ tên file/SKU/kích thước hoặc ETag, chưa phải biên bản duyệt bằng mắt.

## 1. Đối soát metadata và R2

| Kiểm tra | Kết quả |
|---|---:|
| Hồ sơ sản phẩm trong metadata | 924 |
| ID sản phẩm duy nhất | 924 |
| Đường dẫn ảnh trong metadata | 6.235 |
| Image ID duy nhất | 6.235 |
| Đường dẫn metadata duy nhất | 6.235 |
| Object thực tế trong R2 prefix | 6.235 |
| Object WebP | 6.235 |
| Đường dẫn metadata không có object | 0 |
| Object R2 không có trong metadata | 0 |
| Sản phẩm có 1 ảnh | 0 |
| Ảnh ít nhất / nhiều nhất mỗi sản phẩm | 4 / 24 |
| Số ảnh trung bình mỗi sản phẩm | 6,75 |

Tổng dung lượng object được liệt kê: **1.047.565.932 byte (~999,04 MiB)**. Không phát hiện image ID trùng. Ở cấp lưu trữ và liên kết metadata, toàn bộ 6.235 đường dẫn đang khớp 1–1.

Kết quả này chỉ xác nhận object tồn tại và được metadata tham chiếu; không chứng minh nội dung object là đúng model.

## 2. Đối soát chênh lệch 925 và 924

Inventory có 925 dòng ở sheet `Products`, nhưng đây không phải grain đáng tin cậy để suy ra số thư mục sản phẩm gốc:

- Sheet `Images` có 6.235 đường dẫn ảnh và 926 thư mục ảnh phân biệt.
- Hai thư mục trong số đó là thư mục con `New folder`, mỗi thư mục chứa 5 ảnh:
  - `BRIDGESTONE/Bridgestone 235 80 R16 109S JP Dueler D689 BST000079/New folder`
  - `KUMHO/Kumho 215 45 ZR18 93W VN PS31 KUH2267913/New folder`
- Hai nhóm ảnh con đã được đưa vào gallery của hồ sơ cha tương ứng:
  - `bridgestone-bst000079-8f2d6523`: 11 ảnh, gồm 5 ảnh từ `New folder`.
  - `kumho-kuh2267913-c9fe82bc`: 24 ảnh, gồm 5 ảnh từ `New folder`.
- Sau khi loại hai thư mục con khỏi grain thư mục sản phẩm, còn 924 thư mục nguồn cấp sản phẩm; 924 đường dẫn `source_folder_path` trong metadata khớp với 924 thư mục này. Không có đường dẫn metadata nào nằm ngoài inventory ảnh.
- Sheet `Products` có hai nhóm dòng trùng `Preserved Product Folder` cho hai trường hợp tên sản phẩm chứa cả Bridgestone và Firestone: `BST000010 / Firestone FS10` và `BST000040 / Firestone CV40`. Đây là hai trường hợp phân loại nhiều thương hiệu, không phải bằng chứng về hai SKU độc lập.

**Kết luận có điều kiện:** inventory hiện có không cho thấy một thư mục sản phẩm có ảnh nào bị bỏ khỏi 924 hồ sơ R2; hai thư mục `New folder` đã được gộp vào đúng hồ sơ cha theo dấu vết đường dẫn. Tuy nhiên, chưa có quyền đọc trực tiếp danh sách thư mục OneDrive gốc ngoài workbook, nên chưa thể loại trừ một thư mục rỗng/không có ảnh bị bỏ qua trong lần xuất inventory. Không nên tuyên bố đã chứng minh tuyệt đối nguồn có đúng 924 hay 925 thư mục gốc.

## 3. Gallery có dấu hiệu gán nhầm ảnh

### Mức ưu tiên cao — cần cách ly khỏi việc hiển thị như ảnh thật của sản phẩm

| Product ID | Định danh trên metadata | Bằng chứng trong gallery | Đánh giá |
|---|---|---|---|
| `kumho-kuh2267913-c9fe82bc` | Kumho PS31, SKU `KUH2267913`, 215/45 ZR18 93W, 24 ảnh | Có 9 file mang tên SKU `KUH2273963`, model HS51, kích thước 235/45 R18 94V: `(1)`–`(4)` và `(14)`–`(18)`. Metadata có hồ sơ riêng `kumho-kuh2273963-29567b0f` cho HS51 235/45 R18. | Gallery đang trộn ít nhất hai SKU/kích thước. Chưa tự chuyển ảnh vì cần đối chiếu bản gốc và xác nhận toàn bộ nhóm ảnh. |
| `michelin-mcl384716-eff085af` | Michelin Primacy 5, SKU `MCL384716`, 225/65 R17 106V, 5 ảnh | Cả 5 file đều mang tên `MCL670871`, kích thước 225/60 R16 102W. Cả 5 ETag trùng lần lượt với 5 object trong gallery `michelin-mcl670871-3e6653f5`. | Bộ ảnh thuộc một định danh khác; chưa tìm thấy ảnh đúng model trong gallery hiện tại. Không dùng bộ ảnh này làm ảnh thật của MCL384716. |

Đáng lưu ý: hai sản phẩm trên hiện có `review_required=false` trong metadata, mặc dù tên file và kích thước ảnh đã thể hiện xung đột. Quy tắc kiểm duyệt hiện tại chưa bắt được đầy đủ lỗi gán gallery; cần bổ sung kiểm tra SKU/kích thước ảnh vào pipeline và chuyển trạng thái các record này sang chờ duyệt khi cập nhật metadata.

### Hồ sơ có xung đột thư mục thương hiệu

Ba record có tên thương hiệu sản phẩm không khớp thư mục thương hiệu cấp cao nhất của đường dẫn nguồn:

- Goodyear `GOY20-26550` nằm trong thư mục `YOKOHAMA/`.
- Michelin `MCL036314` nằm trong thư mục `KUMHO/`.
- Michelin `MCL703681` nằm trong thư mục `KUMHO/`.

Các trường hợp này trùng với ba cặp record có cùng SKU/định danh sản phẩm được liệt kê ở mục 4. Không đổi brand hoặc đường dẫn tự động chỉ dựa trên tên thư mục; cần xác minh ảnh hông lốp và hồ sơ nhà sản xuất.

### Thương hiệu Firestone trong thư mục Bridgestone

Hai hồ sơ sau cần duyệt lại thương hiệu từ ảnh hông lốp hoặc chứng từ sản phẩm:

- `bridgestone-bst000010-9f22f853` — Firestone FS10, mã trong tên thư mục `BST000010`, 7 ảnh.
- `bridgestone-bst000040-67a4d25c` — Firestone CV40, mã trong tên thư mục `BST000040`, 7 ảnh.

Metadata đang xếp cả hai vào Bridgestone và có cảnh báo tên chứa đồng thời `bridgestone` và `firestone`. Giữ trạng thái chờ xác minh; không suy ra thương hiệu chính xác từ folder name.

## 4. Tám nhóm định danh SKU bị trùng

Đối chiếu theo khóa `brand + SKU + tire size + load index + speed symbol` phát hiện 8 nhóm, tổng 16 record. Đây là nhóm cần review, không mặc định là 8 lỗi cần xóa:

| Nhóm | Product IDs | Kết quả đối chiếu ảnh / dữ liệu |
|---|---|---|
| Bridgestone `BST000060`, 205/65 R16 95H | `bridgestone-bst000060-6db6d49b`, `bridgestone-bst000060-387f09b4` | Một record ghi `IN`, record còn lại `VN` và chứa mã phụ `BST000061`. Không có ETag ảnh trùng giữa hai gallery. Có thể là khác biệt thị trường/phiên bản; cần xác minh SKU và model. |
| Goodyear `GOY20-26550`, 265/50 R20 107T | `goodyear-goy20-26550-7fe20f7c`, `goodyear-goy20-26550-5f4853ff` | Cùng tên, 5/5 file giống tên và 5/5 cặp object có ETag trùng. Một nguồn nằm dưới `GOODYEAR/`, nguồn kia dưới `YOKOHAMA/`. Ứng viên trùng hồ sơ nguồn rất mạnh. |
| Kumho `KUH2285693`, 235/60 R18 103H | `kumho-kuh2285693-9dee48ca`, `kumho-kuh2285693-0ef011d6` | Một record mang model TA51a nhưng ảnh có tên VN SOLUS; record còn lại mang VN SOLUS nhưng ảnh có tên TA51a. Hai gallery khác file và không có ETag chung. Có dấu hiệu đảo hoặc phân loại chéo hai tập ảnh trong cùng cây thư mục. |
| Michelin `MCL703681`, 235/60 R17 102V | `michelin-mcl703681-e7da2b66`, `michelin-mcl703681-0dcbde7a` | Cùng tên, 5/5 file giống tên và 5/5 cặp object có ETag trùng. Một nguồn nằm dưới `KUMHO/`, nguồn kia dưới `MICHELIN/`. Ứng viên trùng hồ sơ nguồn rất mạnh. |
| Michelin `MCL036314`, 255/55 R20 110V | `michelin-mcl036314-ad08a0a7`, `michelin-mcl036314-53088905` | Cùng tên, 5/5 file giống tên và 5/5 cặp object có ETag trùng. Một nguồn nằm dưới `KUMHO/`, nguồn kia dưới `MICHELIN/`. Ứng viên trùng hồ sơ nguồn rất mạnh. |
| Michelin `MCL172962`, 225/55 R18 102V | `michelin-mcl172962-f5b37642`, `michelin-mcl172962-cb5a75bd` | Model ghi Primacy 3 và Primacy 3 ST. Không có ETag ảnh trùng ngoài tên cover chung. Có thể là hai phiên bản thực; không gộp nếu chưa xác minh mã nhà sản xuất. |
| Michelin `MCL670871`, 225/60 R16 102W | `michelin-mcl670871-2a309e23`, `michelin-mcl670871-3e6653f5` | Hai thư mục có cùng 5 tên file nhưng 0 ETag trùng. Có thể là hai bộ ảnh xuất lại/khác nhau; cần xem ảnh và nguồn gốc trước khi hợp nhất. |
| Michelin `MCL669466`, 235/55 R19 105W | `michelin-mcl669466-808c514e`, `michelin-mcl669466-e26308ab` | Một record có SKU phụ `MCL969727`, gallery khác nhau, không có ETag chung. Cần xác minh biến thể Acoustic GOE và tính chất mã phụ. |

Trong 8 nhóm, **3 nhóm có cả 5 ảnh trùng ETag giữa hai record** (Goodyear GOY20-26550; Michelin MCL703681; Michelin MCL036314). Không xóa object hoặc gộp record trong giai đoạn kiểm toán vì cần giữ đường dẫn nguồn và lịch sử.

Một quan hệ trùng ETag thứ tư là giữa gallery sai của MCL384716 và gallery MCL670871; đây là xung đột chéo hai định danh khác nhau, không tính vào 8 nhóm trùng SKU.

## 5. Cách website đang sử dụng ảnh

Trong `lostproject-site/src/pages/tires/[slug].astro`:

- `getStaticPaths()` tạo route chi tiết từ từng record sản phẩm trong thư viện.
- Gallery lấy toàn bộ `product.images`, sắp xếp theo `display_order`, và hiển thị từng ảnh qua thumbnail.
- Ảnh có `display_order === 1` được chọn làm ảnh chính; danh sách ảnh cũng được đưa vào Product JSON-LD.
- Ghi chú hiện trên trang nói rõ ảnh đầu tiên là ảnh đại diện dự kiến, **chưa được duyệt bằng kiểm tra thị giác**.

Vì vậy các lỗi mapping ở mục 3 không chỉ là lỗi metadata nội bộ: chúng có thể xuất hiện trong gallery, ảnh đại diện và dữ liệu structured data của trang sản phẩm.

## 6. Việc cần làm trước khi đóng Giai đoạn 1

1. Lấy lại quyền đọc thư mục OneDrive gốc hoặc manifest thư mục đầy đủ để xác nhận tuyệt đối số product directory và giải quyết mọi thư mục rỗng/không có ảnh.
2. Đối chiếu bằng mắt toàn bộ ảnh 6.235 object, ưu tiên các hồ sơ có tên SKU/kích thước xung đột, folder-brand mismatch, duplicate ETag và 80 record đang được đánh dấu review.
3. Cách ly ảnh sai khỏi gallery được trình bày như ảnh thật; không thay bằng ảnh model gần giống. Nếu thiếu ảnh đúng, chuyển trạng thái hiển thị thành “chưa có ảnh thật” hoặc dùng ảnh minh họa có nhãn/metadata rõ ràng theo hợp đồng ảnh.
4. Sửa pipeline để kiểm tra SKU, kích thước, LI/SI trong tên ảnh khi có dữ liệu; cảnh báo khi brand folder không khớp; không tự động merge các SKU collision.
5. Sau khi có nguồn xác thực, tạo lại metadata v2 và đồng bộ theo cơ chế có kiểm tra, backup và đối chiếu checksum; giữ nguyên object gốc đến khi việc thay đổi được kiểm thử.
6. Chạy build, verify, kiểm tra tất cả URL ảnh được sinh ra, Product JSON-LD và các trang sản phẩm bị ảnh hưởng. Chỉ chuyển tiếp sang giai đoạn giá/thiết kế lại sau khi báo cáo ảnh được duyệt.

## Kết luận

Lớp lưu trữ và tính toàn vẹn đường dẫn ảnh hiện đạt: **6.235/6.235 object khớp metadata, không thiếu object, không có object mồ côi**. Nhưng mức độ đúng của nội dung ảnh chưa đạt điều kiện hoàn thành: đã phát hiện ít nhất 2 gallery có dấu hiệu gán sai model, 3 nhóm record trùng hoàn toàn cả bộ ảnh, thêm các SKU collision cần review và hai hồ sơ Firestone mơ hồ về brand. Không được coi “đủ số lượng ảnh” là “đủ ảnh đúng sản phẩm”.

**Trạng thái Giai đoạn 1: kiểm toán kỹ thuật hoàn tất; kiểm duyệt thị giác và sửa mapping còn mở.** Chưa triển khai thay đổi dữ liệu sản phẩm, giá, trang Product, SEO hoặc UI.
