# TIRE HUB

Website tĩnh tiếng Việt về thương hiệu và kiến thức lốp ô tô. Phong cách JDM / Industrial, nền tối, điểm nhấn đỏ.

## Nội dung
- Trang chủ: 8 hồ sơ thương hiệu độc lập, không có bảng xếp hạng.
- Không có công cụ tìm lốp.
- Điều hướng mạng xã hội: Facebook và TikTok.
- Bài viết riêng theo URL tĩnh, kèm metadata SEO và bản Facebook để sao chép.
- Ngân hàng 120 chủ đề và Master Prompt trong `content/` và `docs/`.

## Chạy local
Mở `index.html` bằng trình duyệt hoặc chạy:
```bash
python3 -m http.server 8000
```

## GitHub Pages
Repository: https://github.com/madmandd/tire-hub
URL dự kiến: https://madmandd.github.io/tire-hub/

Workflow `.github/workflows/pages.yml` triển khai từ nhánh `main`. Vào Settings → Pages và chọn GitHub Actions nếu đây là lần đầu bật Pages.

## Cập nhật mạng xã hội
Trong `index.html`, `articles.html` và các trang trong `bai-viet/`, thay URL Facebook/TikTok mẫu bằng URL tài khoản chính thức.

## Biên tập bài mới
1. Tạo thư mục `bai-viet/<slug>/`.
2. Sao chép mẫu cấu trúc từ một bài hiện có.
3. Đặt title, description, canonical, Open Graph, Article JSON-LD.
4. Thêm thumbnail 1200×675 hoặc lớn hơn trong `assets/images/`.
5. Thêm card vào `articles.html` và cập nhật `sitemap.xml`.
6. Kiểm tra link và ảnh trước khi commit.

## Lưu ý biên tập
Thông tin thương hiệu là giới thiệu tổng quan; kết luận sản phẩm phải gắn với đúng dòng, kích thước và phiên bản. Chỉ công bố giá, tồn kho, xuất xứ, bảo hành và tương thích xe khi có dữ liệu từ nhà phân phối/nhà sản xuất.
