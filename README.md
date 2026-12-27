# Xưởng Nét v11 – mã nguồn website tĩnh

Ứng dụng dạy vẽ tiếng Việt: 8 bài hoàn chỉnh, 96 hình minh họa ChatGPT, 739 nét/thao tác hướng dẫn; mục tiêu thêm 100 bộ mới đã hoàn thành 4/100. 96 bộ mới còn lại chưa được soạn. Kho phác tự động cũ nằm trong phần lưu trữ, không được tính là bài hoàn chỉnh. Bản xuất này là bản v11, không phải bản 100 bộ hoàn thành.

## Chạy trên máy tính (Windows, macOS, Linux)

1. Giải nén ZIP. Mở thư mục có `index.html`, `art/`, các tệp `.js` và `.css`.
2. Nếu có Python, mở PowerShell hoặc Terminal tại thư mục đó và chạy:

```bash
python -m http.server 8080
```

Trên một số máy sử dụng `python3 -m http.server 8080`.
3. Mở `http://localhost:8080/`. Không cần Node.js, npm, API key, database hay trình biên dịch để chạy website. Nên dùng máy chủ HTTP, không nên chỉ mở `file://index.html`, vì thao tác đọc ảnh và lưu dữ liệu có thể bị giới hạn.

## Đưa website lên GitHub Pages

> **Trước khi chọn repository công khai:** kiểm tra quyền sử dụng ảnh gốc đảo (`art/island-photo/6.webp`, `art/island-photo/lesson.xuongnet` chứa cùng ảnh), những tài liệu minh họa có liên quan, và các nhân vật anime (fan-art học vẽ từ các thương hiệu có sẵn). Tệp ZIP không tự cấp quyền phát hành thương mại hay quyền đối với nhân vật/thương hiệu. Nếu chưa rõ quyền, giữ repository riêng tư hoặc thay ảnh/nhân vật tương ứng bằng tài nguyên do bạn có quyền công bố. GitHub Pages và quyền truy cập website công bố có thể khác quyền truy cập repository.

1. Tạo repository mới trên GitHub, theo chế độ riêng tư/công khai phù hợp với quyền của bạn.
2. Giải nén ZIP, đưa **nội dung bên trong thư mục** lên nhánh `main`. Bảo đảm `index.html`, `art/` và các tệp `.js`, `.css` nằm ở thư mục gốc repository, không nằm trong một thư mục ZIP lồng bên ngoài. Giữ `.nojekyll`.
3. Có thể dùng Git trên máy tính cho toàn bộ thư mục:

```bash
git init
git add .
git commit -m "Xuong Net v11"
git branch -M main
git remote add origin https://github.com/TEN_TAI_KHOAN/TEN_REPO.git
git push -u origin main
```

Thay hai phần `TEN_TAI_KHOAN` và `TEN_REPO` bằng thông tin của bạn. Không nhập mật khẩu/token vào mã nguồn. Nếu repository đã có commit, dùng quy trình clone/copy/commit/push thay vì ghi đè lịch sử.
4. Trên GitHub, mục **Settings → Pages → Build and deployment**, chọn **Deploy from a branch**, nhánh `main`, thư mục `/(root)`, rồi Save. Chờ GitHub Pages hiển thị địa chỉ website. Nếu gói tài khoản hoặc chế độ repo không hỗ trợ Pages, GitHub sẽ thông báo trong Settings.
5. Website sẽ chạy dưới đường dẫn project, ví dụ `https://TEN_TAI_KHOAN.github.io/TEN_REPO/` (đây chỉ là ví dụ, không phải một site đã phát hành). Tài liệu GitHub: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Cấu trúc và mở rộng

- `index.html`, các `.js`/`.css`: toàn bộ mã nguồn frontend, không minify hoặc phụ thuộc server từ bản v11.
- `art/`: ảnh nguồn, bộ 12 hình đã soạn, tài nguyên kho phác thử nghiệm, và gói bài mẫu `.xuongnet`.
- `artist-lessons.js`, `artist-micros.js`, `island-lesson.js`, `lessons-batch-11.js`: nội dung các bài đã hoàn chỉnh và tọa độ nét nhỏ.
- `lesson-roadmap.js`: 100 chủ đề bổ sung, không tính 4 bài gốc; trạng thái hoàn thành dựa trên dữ liệu bài học thực tế.
- `release-manifest.json`: danh sách các bài hoàn chỉnh tại v11.
- `scripts/`: công cụ soạn dữ liệu, kiểm tra và dựng lại một số tài nguyên trong quá trình phát triển. Không cần chạy các script để triển khai; script nhập ảnh thế hệ trước yêu cầu dữ liệu nguồn ngoài và không thay cho ChatGPT ImageGen.
- `CURRICULUM.md`: cách tiếp tục các bộ học mới mà không dùng bộ lọc thay cho hình minh họa.

Nếu có Node.js, kiểm tra 8 bộ bài bằng `node scripts/audit_curriculum.cjs`. Các tệp ảnh và nội dung hướng dẫn đã có sẵn nên không cần thực hiện lại bước tạo ảnh.

## AI local, nhập ảnh và dữ liệu

- Website có bước tùy chọn phân tích ảnh tại thiết bị qua Chrome Prompt API (Gemini Nano), **chỉ khi phiên bản Chrome và thiết bị thực sự hỗ trợ đầu vào hình ảnh**. Đây là phân tích văn bản, không sinh hình ảnh. Chrome desktop cần tài nguyên phù hợp; có thể cần tải model. Phiên bản Chrome Android/iOS hiện không hỗ trợ API mô hình nền tảng này theo tài liệu Chrome. Không có khả năng tự sinh 12 hình mới trực tiếp trên GitHub Pages.
- Để có bài học AI đẹp từ ảnh bất kỳ: gửi ảnh gốc vào cuộc trò chuyện ChatGPT/Dog, nhờ soạn 12 hình và gói `.xuongnet` rồi nhập gói vào website. Không có kết nối API tự động từ website tới ChatGPT hay các dịch vụ AI trả phí. Bộ lọc phát hiện nét cũ chỉ là thử nghiệm, không phải AI tạo sinh.
- Ảnh được mở tại trình duyệt. Gói bài đã nhập lưu bằng IndexedDB; tiến độ học bằng localStorage. Không có máy chủ lưu đồng bộ, quản lý tài khoản hay thu thập ảnh người dùng. Khi đổi trình duyệt/domain, dữ liệu cũ không tự chuyển sang; giữ tệp `.xuongnet` và ảnh gốc để nhập lại.
- Việc host GitHub Pages là hành động của người sở hữu. Bản xuất đã loại bỏ `.git`, `.openai`, cấu hình hosting riêng, token, session, cache và tệp kiểm thử tạm. Không có thông tin tài khoản người dùng trong cấu hình ứng dụng.

Tìm hiểu Chrome Prompt API: https://developer.chrome.com/docs/ai/prompt-api
