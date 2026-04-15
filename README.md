# ClassicModels Analytics (Node.js + Express)

Project mẫu dùng cơ sở dữ liệu `classicmodels` (MySQL) để xây dựng website thống kê / báo cáo / tìm kiếm.

## Cấu trúc thư mục chính

- `src/app.js`: file khởi động Express server
- `src/config/db.js`: cấu hình kết nối MySQL
- `src/routes/`: định nghĩa routes cho dashboard, thống kê, báo cáo, tìm kiếm
- `src/controllers/`: xử lý logic cho từng màn hình
- `src/models/`: truy vấn dữ liệu từ database classicmodels
- `src/views/`: view EJS (dashboard, thống kê, báo cáo, tìm kiếm, lỗi)
- `src/public/`: static assets (CSS, JS cho charts, ...)

## Cài đặt & chạy

1. Cài đặt dependencies:

```bash
npm install
```

2. Tạo file `.env` từ mẫu:

```bash
cp .env.example .env
```

Chỉnh lại thông tin kết nối MySQL cho đúng (DB_USER, DB_PASSWORD, DB_NAME=classicmodels).

3. Chạy server ở môi trường dev:

```bash
npm run dev
```

Hoặc chạy bình thường:

```bash
npm start
```

4. Mở trình duyệt tại `http://localhost:3000`.

Từ đây bạn có thể mở rộng thêm chức năng thống kê, báo cáo chi tiết, pivot nâng cao, xuất Excel/PDF... dựa trên skeleton đã có.
