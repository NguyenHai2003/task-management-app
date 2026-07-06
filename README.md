# Quản lý Công việc (Task Management App) - Intern Developer Test

Đây là dự án giải quyết bài test **Intern Developer** xây dựng một ứng dụng Quản lý công việc (Todo List).
Dự án được xây dựng theo kiến trúc **Monorepo** (sử dụng Turborepo) nhằm tách biệt Frontend, Backend và các logic dùng chung (Shared types/schemas) một cách chuyên nghiệp, dễ bảo trì và mở rộng.

🌐 **Live Demo:** [http://13.213.12.53:3000](http://13.213.12.53:3000)

---


## 🎯 Các tính năng đã hoàn thiện

Dự án đáp ứng **100% Yêu cầu bắt buộc** và **100% Yêu cầu khuyến khích (Bonus)** của đề bài:

### Yêu cầu cơ bản (Hoàn thành)

- [X] **Hiển thị danh sách công việc**: Hiển thị rõ ràng với giao diện thân thiện.
- [X] **Thêm công việc mới**: Hỗ trợ nhập Tiêu đề, Mô tả, Độ ưu tiên, và Hạn chót.
- [X] **Chỉnh sửa công việc**: Cập nhật thông tin task dễ dàng.
- [X] **Xóa công việc**: Có Modal xác nhận (Confirmation) trước khi xóa để tránh thao tác nhầm.
- [X] **Đánh dấu hoàn thành/chưa hoàn thành**: Checkbox thao tác nhanh (Optimistic UI Update).
- [X] **Tìm kiếm và Lọc**: Tìm kiếm theo `Title` + `Description` và lọc theo trạng thái (All / Pending / Completed).
- [X] **Xử lý dữ liệu không hợp lệ**: Sử dụng `Zod` để validate chặt chẽ (VD: `dueDate` phải lớn hơn thời gian hiện tại, tiêu đề không được bỏ trống).

### Yêu cầu nâng cao - Khuyến khích (Hoàn thành)

- [X] **Phân trang (Pagination) & Sắp xếp (Sorting)**: Xử lý trực tiếp ở tầng Backend (Server-side) giúp tối ưu hiệu suất khi dữ liệu lớn.
- [X] **Responsive giao diện**: Giao diện hiển thị tốt trên cả Mobile, Tablet và Desktop (Sử dụng Tailwind CSS).
- [X] **Unit Test**: Viết Unit Test cho tầng Service (Backend Logic) bằng **Vitest**, cô lập Controller bằng Mock.
- [X] **Docker**: Cung cấp `Dockerfile` tối ưu (Multi-stage build, Next.js Standalone) và `docker-compose.yml` để chạy ứng dụng chỉ bằng 1 câu lệnh.
- [X] **Triển khai Online**: Sẵn sàng deploy lên AWS EC2 kết hợp Neon PostgreSQL (Đã có sẵn tài liệu hướng dẫn Walkthrough).

---

## 🛠 Tech Stack (Công nghệ sử dụng)

- **Cấu trúc**: Turborepo (Monorepo)
- **Frontend**: Next.js 14, React, Tailwind CSS, Shadcn UI
- **Backend**: Node.js, Express, Prisma ORM
- **Database**: PostgreSQL (Sẵn sàng chạy qua NeonDB hoặc Docker)
- **Validation**: Zod
- **Testing**: Vitest
- **Containerization**: Docker, Docker Compose
- **Package Manager**: pnpm

---

## 📂 Cấu trúc dự án (Monorepo)

```text
task-management-app/
├── apps/
│   ├── api/                # Backend (Node.js + Express + Prisma)
│   └── web/                # Frontend (Next.js + Tailwind)
├── packages/
│   ├── shared/             # Code dùng chung (Zod Schemas, Types, Interfaces, Enums)
│   └── tsconfig/           # Cấu hình TypeScript dùng chung
├── docker-compose.yml      # Cấu hình Docker để chạy full-stack
└── package.json            # Cấu hình Turborepo
```

---

## 🚀 Hướng dẫn cài đặt và chạy dự án

Bạn có thể chạy dự án bằng **Docker** (Khuyến nghị) hoặc chạy trực tiếp bằng **Source code (Local)**.

### Cách 1: Chạy bằng Docker (Khuyến nghị - Nhanh nhất)

Chỉ cần máy tính của bạn đã cài đặt Docker và Docker Compose. Mọi thứ (Database, Backend, Frontend) sẽ tự động liên kết với nhau.

```bash
# Tại thư mục gốc của dự án, chạy lệnh:
docker-compose up -d --build
```

- **Frontend** sẽ chạy tại: `http://localhost:3000`
- **Backend API** sẽ chạy tại: `http://localhost:3001`

### Cách 2: Chạy trực tiếp (Local Development)

Yêu cầu: Đã cài đặt `Node.js` (>=18) và `pnpm`.

**Bước 1: Cài đặt dependencies**

```bash
# Cài đặt pnpm (nếu chưa có)
npm install -g pnpm

# Cài đặt thư viện cho toàn bộ dự án
pnpm install
```

**Bước 2: Cấu hình Môi trường (Environment Variables)**
Đảm bảo bạn đã cấu hình `.env` trong thư mục `apps/api`.
*(Lưu ý: Dự án hiện tại đã được cấu hình sẵn kết nối tới Neon PostgreSQL Database online trong file `.env` để bạn có thể test ngay lập tức mà không cần cài đặt DB local).*

Nếu bạn muốn tạo lại DB, hãy chạy lệnh:

```bash
pnpm --filter @task/api run db:deploy
```

**Bước 3: Khởi chạy dự án**

```bash
# Chạy đồng thời cả Frontend và Backend nhờ Turborepo
pnpm dev
```

- Truy cập Frontend tại: `http://localhost:3000`

---

## 🧪 Hướng dẫn chạy Unit Test

Dự án sử dụng **Vitest** để viết Unit Test cho tầng Backend (đảm bảo logic xử lý database và validation hoạt động chính xác).

Để chạy test, sử dụng lệnh:

```bash
pnpm --filter @task/api test
```

*Kết quả sẽ hiển thị coverage và trạng thái Pass/Fail của toàn bộ test suites.*

---

Cảm ơn bạn đã dành thời gian review source code!
