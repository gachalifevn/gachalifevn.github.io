# 🎀 Landing page – Gacha Life Community Vietnam

Trang giới thiệu server Discord, viết bằng **React + Vite**, chạy trên **GitHub Pages**, có sẵn các phần SEO cơ bản.

## Phần SEO đã làm sẵn
- **Prerender HTML lúc build:** nội dung nằm sẵn trong `index.html`, Google đọc được ngay không cần chờ JavaScript (tắt JS vẫn thấy đủ nội dung).
- Thẻ `title`, `description` (160 ký tự), `canonical`, Open Graph, Twitter Card, ảnh chia sẻ `og-image.png` 1200×630.
- **JSON-LD** (`WebSite`, `Organization`), `sitemap.xml` và `robots.txt` tự sinh theo địa chỉ web của bạn.
- Cấu trúc chuẩn: 1 thẻ `h1`, các `h2/h3` rõ ràng, trang dùng tiếng Việt (`lang="vi"`), đọc tốt trên điện thoại, có chế độ tối, hỗ trợ bàn phím.
- Không dùng số liệu, đánh giá hay lời hứa nào chưa có thật. Có tuyên bố **không thuộc Lunime Inc.** và ghi rõ **13+** ở chân trang.

## Cài đặt từng bước

### 1. Chạy thử trên máy
```bash
cp .env.example .env     # điền 3 giá trị (xem bên dưới)
npm install
npm run dev              # xem thử
npm run build            # build thật (có prerender)
npm run preview          # xem bản build
```

### 2. Ba giá trị cần điền
| Biến | Ví dụ | Dùng để |
|---|---|---|
| `VITE_SITE_URL` | `https://tenban.github.io/ten-repo/` | canonical, sitemap, ảnh chia sẻ. **Có dấu `/` ở cuối** |
| `VITE_DISCORD_INVITE` | `https://discord.gg/xxxx` | nút "Tham gia". Nên là link **không hết hạn** |
| `VITE_GSC_TOKEN` | `abc123...` | (tùy chọn) mã xác minh Google Search Console |

### 3. Deploy lên GitHub Pages
1. Tạo repo, đẩy mã lên nhánh `main`.
2. Repo → **Settings → Secrets and variables → Actions → tab Variables**, thêm 3 biến trên (đây là thông tin công khai nên dùng *Variables*).
3. Repo → **Settings → Pages → Source: GitHub Actions**.
4. Mỗi lần đẩy code, tab **Actions** tự build và deploy.

> Nếu đặt tên repo là `tenban.github.io` thì web nằm ở gốc `https://tenban.github.io/` (địa chỉ gọn và tốt hơn cho SEO). Nếu repo tên khác thì web nằm ở `https://tenban.github.io/ten-repo/`.

## Để Google tìm thấy trang (làm sau khi deploy)
1. Vào [Google Search Console](https://search.google.com/search-console), thêm trang (loại *URL prefix*) bằng đúng địa chỉ web của bạn.
2. Xác minh quyền sở hữu: dùng mã `VITE_GSC_TOKEN` (thẻ meta), build lại rồi bấm xác minh.
3. Mục **Sitemaps**: nhập `sitemap.xml` và gửi.
4. Mục **Kiểm tra URL**: dán địa chỉ trang chủ, bấm **Yêu cầu lập chỉ mục**.
5. Chờ vài ngày đến vài tuần. Không có cách nào ép Google lập chỉ mục tức thì.

## Cần biết để kỳ vọng đúng
- **Trang mới hầu như không thể lên top từ khóa lớn** như "Gacha Life" hay "Gacha Club". Mục tiêu thực tế là xuất hiện khi người ta tìm **đúng tên** ("Gacha Life Community Vietnam") và các cụm cụ thể như "server Discord Gacha Life Việt Nam".
- **`robots.txt` chỉ có tác dụng ở gốc tên miền.** Nếu web nằm ở `tenban.github.io/ten-repo/` thì Google không đọc file này, nhưng sitemap gửi trong Search Console vẫn hoạt động bình thường.
- Thứ giúp xếp hạng nhiều nhất là **liên kết từ nơi khác trỏ về trang**: đặt link trong mô tả Facebook page, TikTok, YouTube, bài đăng group (nếu được phép), kênh Discord. Hãy làm đều và tự nhiên, đừng mua link hay spam.
- Có thêm nội dung thật (bài viết ngắn như "Cách làm OC Gacha", "Hướng dẫn share code") sẽ giúp nhiều hơn là chỉ một trang. Có thể thêm sau.
- Trang là **tĩnh**, không thu thập dữ liệu người dùng và không dùng analytics hay cookie.

## Chỉnh nội dung
Toàn bộ chữ nằm trong `src/App.jsx` (mảng `features`, `steps`, `safety`, `faqs`). Màu sắc ở đầu `src/styles.css`. Thay ảnh `public/icon.svg`, rồi chạy lại script tạo `og-image.png` nếu đổi icon (hoặc tự thay file PNG 1200×630).

## Chế độ sáng / tối (light · dark · auto)

Nút ở góc phải header có 3 lựa chọn:

- **light**: luôn sáng.
- **dark**: luôn tối.
- **auto**: tự đổi theo **giờ trên thiết bị của người xem**: tối từ 18:00 đến 06:00, sáng còn lại. Trang tự kiểm tra lại mỗi phút và khi quay lại tab, nên đúng 18:00 / 06:00 sẽ đổi mà không cần tải lại. (Auto theo đồng hồ máy, không theo cài đặt sáng/tối của hệ điều hành.)

Lựa chọn được nhớ trong `localStorage` (khóa `glc-theme`); mặc định là auto. Một script nhỏ trong `<head>` của `index.html` đặt theme trước khi trang vẽ nên không bị nháy màu.

Muốn đổi khung giờ tối: sửa `DARK_FROM` / `DARK_UNTIL` trong `src/theme.js` **và** hai con số `18` / `6` trong script ở `index.html`. Màu của từng chế độ nằm ở `:root` và `:root[data-theme='dark']` trong `src/styles.css`.

## Widget Discord (thành viên đang online)

1. Discord: **Cài đặt server → Công cụ máy chủ → Bật Công Cụ Máy Chủ**, chọn kênh mời (Invite channel) rồi lưu.
2. Lấy ID server: bật Chế độ nhà phát triển (Cài đặt → Nâng cao), chuột phải vào icon server → **Sao chép ID máy chủ**.
3. GitHub: thêm biến `VITE_DISCORD_SERVER_ID` (tab Variables) rồi chạy lại Deploy.

Không có biến này thì widget tự ẩn, trang vẫn bình thường. Màu widget tự theo light/dark của trang.
