# Task API Backend

REST API Backend được xây dựng với Node.js, Express, PostgreSQL, JWT Authentication, và Cloudinary cho lưu trữ file.

## Tính năng

- Xác thực người dùng (đăng ký, đăng nhập, hồ sơ, đổi mật khẩu)
- JWT token authentication
- Quản lý công việc (CRUD, tìm kiếm, lọc, phân trang)
- Upload hình ảnh/file với Cloudinary
- PostgreSQL database

## Cài đặt

```bash
npm install
```

## Biến môi trường

Sao chép `.env.example` thành `.env` và cấu hình:

```bash
cp .env.example .env
```

Các biến bắt buộc:
- `PORT` - Cổng server (mặc định: 5000)
- `DATABASE_URL` - Connection string PostgreSQL (Neon/Supabase)
- `JWT_SECRET`, `JWT_EXPIRES_IN` - Cấu hình JWT
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` - Cấu hình Cloudinary

## Chạy Server

```bash
# Development
npm run dev

# Production
npm start
```

## API Endpoints

### Xác thực

| Phương thức | Endpoint | Mô tả | Auth |
|-------------|----------|-------|------|
| POST | /api/auth/register | Đăng ký người dùng | Không |
| POST | /api/auth/login | Đăng nhập | Không |
| GET | /api/auth/profile | Lấy hồ sơ | Có |
| PUT | /api/auth/profile | Cập nhật hồ sơ | Có |
| PUT | /api/auth/change-password | Đổi mật khẩu | Có |
| POST | /api/auth/upload-avatar | Upload avatar | Có |

### Công việc

| Phương thức | Endpoint | Mô tả | Auth |
|-------------|----------|-------|------|
| POST | /api/tasks | Tạo công việc | Có |
| GET | /api/tasks | Lấy danh sách | Có |
| GET | /api/tasks/search?q= | Tìm kiếm | Có |
| GET | /api/tasks/:id | Chi tiết công việc | Có |
| PUT | /api/tasks/:id | Cập nhật công việc | Có |
| DELETE | /api/tasks/:id | Xóa công việc | Có |
| POST | /api/tasks/:taskId/upload | Upload file công việc | Có |

## Ví dụ Request/Response

### Đăng ký người dùng

**Request:**
```json
POST /api/auth/register
{
  "name": "Nguyen Van A",
  "email": "a@example.com",
  "password": "matkhau123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Đăng ký người dùng thành công",
  "data": {
    "user": {
      "id": 1,
      "name": "Nguyen Van A",
      "email": "a@example.com",
      "avatar": null
    },
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### Đăng nhập

**Request:**
```json
POST /api/auth/login
{
  "email": "a@example.com",
  "password": "matkhau123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Đăng nhập thành công",
  "data": {
    "user": {
      "id": 1,
      "name": "Nguyen Van A",
      "email": "a@example.com",
      "avatar": null
    },
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### Tạo công việc

**Request:**
```json
POST /api/tasks
Authorization: Bearer <token>
{
  "title": "Hoàn thành dự án",
  "description": "Hoàn thành API backend"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Tạo công việc thành công",
  "data": {
    "task": {
      "id": 1,
      "user_id": 1,
      "title": "Hoàn thành dự án",
      "description": "Hoàn thành API backend",
      "completed": false,
      "image_url": null,
      "created_at": "2024-01-01T00:00:00.000Z"
    }
  }
}
```

### Lấy danh sách công việc

**Request:**
```
GET /api/tasks?page=1&limit=10&completed=false
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "tasks": [...],
    "pagination": {
      "currentPage": 1,
      "totalPages": 5,
      "totalTasks": 50,
      "limit": 10
    }
  }
}
```

### Upload Avatar

**Request:**
```
POST /api/auth/upload-avatar
Authorization: Bearer <token>
Content-Type: multipart/form-data
```
Form field: `avatar` (file)

**Response:**
```json
{
  "success": true,
  "message": "Tải avatar lên thành công",
  "data": {
    "user": {
      "id": 1,
      "name": "Nguyen Van A",
      "email": "a@example.com",
      "avatar": "https://res.cloudinary.com/.../avatar.jpg"
    }
  }
}
```

## Response lỗi

```json
{
  "success": false,
  "message": "Thông báo lỗi ở đây"
}
```

HTTP Status Codes:
- 200: Thành công
- 201: Đã tạo
- 400: Yêu cầu không hợp lệ
- 401: Chưa xác thực
- 403: Bị từ chối
- 404: Không tìm thấy
- 409: Xung đột
- 500: Lỗi máy chủ

## Triển khai trên Render

1. Push code lên GitHub
2. Vào [Render Dashboard](https://dashboard.render.com)
3. Tạo Web Service mới
4. Kết nối repository GitHub
5. Build command: `npm install`
6. Start command: `npm start`
7. Thêm environment variables trong tab Environment
8. Deploy

## PostgreSQL trên Neon

1. Vào [Neon Console](https://console.neon.tech)
2. Tạo dự án mới
3. Lấy connection string từ dashboard
4. Cập nhật `.env`:
```env
DATABASE_URL=postgresql://neondb_owner:npg_xxx@ep-xxx.c-8.us-east-1.aws.neon.tech/neondb?sslmode=require
```

## PostgreSQL trên Supabase

1. Vào [Supabase Dashboard](https://app.supabase.com)
2. Tạo dự án mới
3. Vào Settings > Database
4. Copy connection string
5. Cập nhật `.env`

## Cấu hình Cloudinary

1. Vào [Cloudinary Console](https://cloudinary.com/console)
2. Tạo tài khoản hoặc đăng nhập
3. Lấy thông tin từ Dashboard:
   - Cloud Name
   - API Key
   - API Secret
4. Thêm vào `.env`:
```env
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

## Android Retrofit Integration

```kotlin
// Data class
data class Task(
    val id: Int,
    val userId: Int,
    val title: String,
    val description: String?,
    val completed: Boolean,
    val imageUrl: String?,
    val createdAt: String
)

// API Service
interface TaskApiService {
    @GET("tasks")
    suspend fun getTasks(
        @Header("Authorization") token: String,
        @Query("page") page: Int = 1,
        @Query("limit") limit: Int = 10
    ): TaskResponse
}
```