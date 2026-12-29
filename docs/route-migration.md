# LOSTPROJECT — Quy chuẩn chuyển đổi URL tiếng Việt

**Ngày triển khai:** 29/12/2026  
**Nhánh:** `feature/vietnamese-public-routes`  
**Phạm vi:** public routes của Astro site tại `lostproject-site/`.

## Nguyên tắc

- URL công khai dùng tiếng Việt không dấu, chữ thường, kebab-case và trailing slash.
- Các khóa nội bộ không đổi: `tires`, `autocare`, `maintenance`, `projects`; category, brand ID, SKU và mã kỹ thuật không bị Việt hóa.
- Slug bài viết hiện hữu tại `/bai-viet/{slug}/` được giữ ổn định để tránh đổi URL nội dung đã xuất bản.
- Slug chi tiết sản phẩm lốp giữ nguyên định danh được tạo từ dữ liệu hiện có; chỉ đổi namespace từ `tires` sang `lop-xe`.
- Sitemap và search index chỉ phát hành URL chuẩn mới; các URL tương thích cũ không được lập chỉ mục.

## Bản đồ URL

| URL cũ | URL chuẩn mới |
|---|---|
| `/tires/` | `/lop-xe/` |
| `/tires/brands/` | `/lop-xe/thuong-hieu/` |
| `/tires/brands/{brand}/` | `/lop-xe/thuong-hieu/{brand}/` |
| `/tires/catalog/` | `/lop-xe/thu-vien-san-pham/` |
| `/tires/{product}/` | `/lop-xe/{product}/` |
| `/autocare/` | `/cham-soc-xe/` |
| `/autocare/services/{slug}/` | `/cham-soc-xe/dich-vu/{slug-viet}/` |
| `/maintenance/` | `/bao-duong/` |
| `/maintenance/services/{slug}/` | `/bao-duong/dich-vu/{slug-viet}/` |
| `/projects/` | `/du-an/` |
| `/knowledge/` | `/kien-thuc/` |
| `/knowledge/tires/` | `/kien-thuc/lop-xe/` |
| `/knowledge/autocare/` | `/kien-thuc/cham-soc-xe/` |
| `/knowledge/maintenance/` | `/kien-thuc/bao-duong/` |
| `/knowledge/projects/` | `/kien-thuc/du-an/` |
| `/search/` | `/tim-kiem/` |
| `/about/` | `/gioi-thieu/` |
| `/contact/` | `/lien-he/` |
| `/privacy/` | `/chinh-sach-bao-mat/` |
| `/terms/` | `/dieu-khoan/` |
| `/bai-viet/{slug}/` | Giữ nguyên |

## Slug dịch vụ

| Slug dữ liệu nội bộ | Slug URL |
|---|---|
| `detail-wash` | `rua-xe-chi-tiet` |
| `interior-care` | `ve-sinh-noi-that` |
| `paint-correction` | `hieu-chinh-son` |
| `paint-protection` | `bao-ve-son` |
| `wheel-and-tire-care` | `cham-soc-mam-va-lop` |
| `engine-oil` | `dau-dong-co` |
| `filters` | `bo-loc` |
| `general-inspection` | `kiem-tra-tong-quat` |

## Tương thích URL cũ và giới hạn hosting

Website hiện là static output chạy trên GitHub Pages. Vì vậy, URL cũ được phát hành thành HTML compatibility page với:

1. `<link rel="canonical">` trỏ tới URL tiếng Việt tương ứng.
2. `<meta name="robots" content="noindex,follow">`.
3. `<meta http-equiv="refresh" content="0;url=...">` và liên kết thủ công dự phòng.
4. Loại khỏi sitemap và search index được tạo ở build.

Meta refresh là cơ chế chuyển tiếp ở phía trình duyệt, **không tương đương HTTP 301/308**. Không mô tả đây là redirect vĩnh viễn ở tầng HTTP. Khi cần tín hiệu chuyển hướng HTTP thực sự, phải triển khai qua máy chủ hoặc edge layer hỗ trợ redirect và được kiểm thử riêng.

## Kiểm định bắt buộc

- Mọi route mới quan trọng phải tồn tại trong output static.
- Route cũ phải tồn tại, noindex, canonical đúng và có meta-refresh đúng đích.
- Sitemap không chứa route alias cũ; mỗi trang indexable phải có canonical.
- Search index không chứa các URL alias noindex.
- 924 trang chi tiết lốp vẫn được tạo ở `/lop-xe/{slug}/`; trang cũ tương ứng phải được sinh làm alias.
- Thương hiệu, 6.235 ảnh, liên kết R2, dữ liệu giá, SKU và nội dung bài viết không bị thay đổi bởi việc đổi route.
- CI build + `verify-build` phải thành công trước khi merge. Sau merge, cần kiểm tra Pages deployment và URL production thực tế.

## Bản đồ triển khai

Logic slug công khai tập trung trong `src/data/routes.ts`. Không đổi trực tiếp các enum trong `src/content.config.ts` hoặc taxonomy key trong `src/data/knowledge-taxonomy.ts` chỉ để làm URL tiếng Việt.
