# LOSTPROJECT — Automotive Culture & Knowledge

LOSTPROJECT là thư viện nội dung và dự án xoay quanh lốp xe, chăm sóc xe, bảo dưỡng và trải nghiệm ô tô. Website sử dụng Astro và được triển khai tĩnh bằng GitHub Pages.

## Điểm bắt đầu cho ChatGPT / người tiếp quản

Đọc [`PROJECT-HANDOFF.md`](PROJECT-HANDOFF.md) trước khi thay đổi mã nguồn hoặc nội dung. Tài liệu này ghi nhận repository/branch chính, kiến trúc, trạng thái Knowledge, pipeline hình ảnh, tiêu chuẩn biên tập, quy trình build và các giới hạn vận hành tại 25/12/2026.

## Bộ nhận diện thương hiệu

Bộ nhận diện chính thức được quản lý độc lập tại [`brand-kit/`](brand-kit/). Bắt đầu từ [Brand Kit README](brand-kit/README.md) để lấy logo, avatar, cover, social template, token màu và quy chuẩn sử dụng.

## Khu vực chính

- **Kiến thức:** https://madmandd.github.io/lostproject/knowledge/
- **Lốp xe:** https://madmandd.github.io/lostproject/tires/
- **Chăm sóc xe:** https://madmandd.github.io/lostproject/autocare/
- **Bảo dưỡng & kỹ thuật:** https://madmandd.github.io/lostproject/maintenance/
- **Tìm kiếm:** https://madmandd.github.io/lostproject/search/

## Biên tập Knowledge

Bài viết được lưu dưới dạng Markdown tại `lostproject-site/src/content/articles/`. Mỗi bài khai báo:

- `title`, `slug`, `description`
- `category`, `topicGroup`, `status`
- `pubDate`, `coverImage`, `coverAlt`
- `tags`, `facebookCopy` và `sources`

Các danh mục, nhóm chủ đề và nhãn được định nghĩa trong `lostproject-site/src/data/knowledge-taxonomy.ts`. Trang Knowledge tự động thống kê bài đã xuất bản; bộ lọc hỗ trợ từ khóa, danh mục, nhóm chủ đề và tag. Trang tìm kiếm toàn website sử dụng chỉ mục được sinh trong quá trình build.

## Chạy local

```bash
cd lostproject-site
npm install
npm run dev
```

## Build và kiểm tra

```bash
npm run build
npm run verify
```

Workflow `.github/workflows/pages.yml` triển khai từ nhánh `main`. Website chính được xuất bản ở thư mục gốc của repository; các route nội dung nằm dưới base path `/lostproject/`.

## Nguyên tắc biên tập

- Ưu tiên tài liệu nhà sản xuất, tiêu chuẩn và tổ chức thử nghiệm độc lập.
- Không xếp hạng hai sản phẩm từ các bài thử khác kích thước hoặc khác điều kiện.
- Ghi rõ giới hạn dữ liệu; phân biệt tuyên bố của hãng với phép đo độc lập.
- Không công bố giá, tồn kho, xuất xứ, bảo hành hoặc tính tương thích nếu chưa xác minh tại thời điểm đăng.
