# Đề Thi Thử Lập Trình: Ứng Dụng Travel Planner

## 1. Mô tả đề bài

Xây dựng ứng dụng Travel Planner bằng React để quản lý lịch trình chuyến đi cơ bản.

Thời gian: 90 phút.

Yêu cầu chính:

- Xem danh sách chuyến đi.
- Thêm chuyến đi mới qua form.
- Nhập ngày đi, ngân sách và trạng thái đã đặt/chưa đặt.
- Hiển thị danh sách theo kiểu timeline hoặc card board.
- Quản lý state dùng Context API.
- Điều hướng giữa các trang bằng React Router.
- Tối ưu và tổ chức component theo đúng yêu cầu đề.

## 2. Công nghệ bắt buộc

- React (Vite)
- react-router-dom
- Tailwind CSS

## 3. Cấu trúc đề (file structure)

Sinh viên phải làm việc theo đúng cấu trúc sau:

```text
src/
├── main.jsx
├── App.jsx
├── context/
│   └── ExpenseContext.jsx
├── pages/
│   ├── Home.jsx
│   └── AddExpense.jsx
└── components/
	└── ExpenseItem.jsx
```

## 4. Yêu cầu chi tiết từng phần

### 4.1 Quản lý state chuyến đi (3đ)

- Làm ở: src/context/ExpenseContext.jsx | Dùng: createContext, ExpenseProvider, useState([]), addTrip, toggleTripStatus.

### 4.2 Hiển thị danh sách chuyến đi (3đ)

- Làm ở: src/pages/Home.jsx | Dùng: useContext(ExpenseContext), useMemo, map(ExpenseItem), timeline/card board, liên kết đến '/add'

### 4.3 Xử lý form thêm chuyến đi (4đ)

- Làm ở: src/pages/AddExpense.jsx | Dùng: useState/useRef, validate điểm đến, ngày đi, ngân sách dương và trạng thái, lỗi đỏ, submit addTrip rồi navigate('/')

## 5. Yêu cầu giao diện

- Bố cục rõ ràng, dễ đọc, giống ứng dụng quản lý lịch trình thật.
- Có timeline hoặc card board hợp lý theo trạng thái.
- Typography và khoảng cách sạch sẽ, nhất quán.

## 6. Thang điểm chi tiết (10 điểm)

### 6.1 Quản lý state chuyến đi (3.0 điểm)

- src/context/ExpenseContext.jsx tạo đúng ExpenseContext, ExpenseProvider: 1.0
- Quản lý danh sách trips bằng useState + addTrip hoạt động đúng: 2.0

### 6.2 Hiển thị danh sách chuyến đi (3 điểm)

- src/pages/Home.jsx lấy trips bằng useContext và hiển thị tổng ngân sách: 1.5
- Render danh sách bằng map + ExpenseItem đúng dữ liệu: 1.5

### 6.3 Xử lý form thêm chuyến đi (4 điểm)

- Quản lý form đúng bằng React hooks cơ bản cho 2 trường: 1.0
- Submit thành công: addTrip + điều hướng về trang danh sách: 2.0
- Validation đúng yêu cầu (required, ngày đi, ngân sách dương) + báo lỗi đỏ: 1.0

## 7. Trừ điểm tham khảo

- Sai cấu trúc thư mục hoặc sai tên file: trừ 0.25 đến 1.0
- Không dùng Context mà truyền props nhiều tầng: trừ tối đa 1.0
- Không xử lý validation hoặc lỗi hiển thị sai: trừ tối đa 1.0
- Ứng dụng không chạy được hoặc lỗi runtime nghiêm trọng: trừ tối đa 2.0
- Sử dụng Copilot, AI,... : TRƯỢT

## 8. Cách nộp bài

- Đảm bảo chạy được với npm install và npm run dev.
- Nộp toàn bộ link github + link deploy trên GG CLASSROOM
- Không đổi tên file bắt buộc trong đề.
