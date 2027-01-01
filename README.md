# Bài giảng tối ưu hóa chuỗi cung ứng

Trang tĩnh gồm 21 bài theo sách và chuyên đề 8 bài về demand planning, forecasting.
Không có cơ sở dữ liệu, không cần khóa API, không cần đăng nhập.

## Deploy lên Railway

1. Tạo một repository mới trên GitHub. Tải toàn bộ **nội dung bên trong** thư mục này lên,
   sao cho `package.json` nằm ở cấp ngoài cùng.
2. Vào railway.com, tạo project mới, chọn deploy từ GitHub repo và chọn repository vừa tạo.
3. Chờ deploy báo thành công.
4. Mở service, vào **Settings → Networking → Public Networking**, bấm **Generate Domain**.
   Đó là link để chia sẻ.
5. Bấm **Redeploy** một lần để ảnh xem trước nhận đúng tên miền.

Cách khác, dùng Railway CLI ngay trong thư mục này:

    railway login
    railway init
    railway up
    railway domain
    railway up

## Link đến từng bài

- Trang chủ: `https://TEN-MIEN/`
- Chuyên đề dự báo: `https://TEN-MIEN/#du-bao`
- Bài 1 đến 21: `#bai-1` … `#bai-21`
- Bài D1 đến D8: `#dp-1` … `#dp-8`
- Tra cứu: `#tra-cuu`

## Dùng tên miền riêng

Thêm tên miền trong phần Networking của Railway, rồi đặt biến môi trường
`SITE_URL`, ví dụ `https://hoc.example.vn`.

## Chạy thử trên máy

Cần Node.js 20 trở lên: `npm start`, rồi mở http://localhost:3000

## Sửa nội dung

Toàn bộ bài giảng nằm trong `public/index.html`. Sửa, đẩy lên GitHub, Railway tự deploy lại.
Giữ nguyên chữ `__SITE_URL__`, máy chủ sẽ thay bằng địa chỉ thật.

## Nguồn

Bài giảng dựa trên sách *Supply Chain Optimization* của Mohammed Islam Hadjoudj,
viết lại bằng tiếng Việt với ví dụ riêng. Repository này không kèm sách hay file của tác giả.
