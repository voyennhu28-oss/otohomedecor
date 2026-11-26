# Module `contact` (src/app/contact)

Module không có collection (giống `dashboard`): form liên hệ chỉ gửi email, không lưu tin nhắn.

## `src/app/contact/contact.controller.ts`

- **ContactController › send**: `@Public()` vì khách chưa đăng nhập cũng cần hỏi được. `STRICT_THROTTLE` (5 lần / phút) để chặn spam vào hộp thư cửa hàng. Trả 200 thay vì 201 vì không tạo bản ghi nào.

## `src/app/contact/contact.service.ts`

- **ContactService › send**: Gửi tới `CONTACT_EMAIL`, `replyTo` là email khách để cửa hàng trả lời thẳng. Khác email đơn hàng (chạy nền), ở đây `await` gửi mail vì khách cần biết tin nhắn đã đi hay chưa: chưa cấu hình `CONTACT_EMAIL` hoặc SMTP lỗi thì trả 503 để FE báo cho khách.
- **oneLine**: Họ tên và chủ đề đi vào tiêu đề email nên gộp mọi khoảng trắng (kể cả `\r\n`) thành một dấu cách, chặn chèn header. Nội dung HTML dựng bằng `safeHtml` nên đã escape.

## `src/app/contact/dto/contact.dto.ts`

- **contactSchema**: Dùng lại `fullNameSchema`, `emailSchema`, `phoneSchema` của module `users` để rule giống form đăng ký. `.strict()` để từ chối field lạ.
