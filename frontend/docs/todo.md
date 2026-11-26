# Việc còn dở

- Admin sửa sản phẩm / danh mục / bộ sưu tập thì shop thấy chậm tối đa vài phút (cache `minutes`). Muốn thấy ngay cần route handler gọi `revalidateTag(CATALOG_TAGS...)` khi admin lưu, hoặc backend gọi webhook.
- Nội dung nháp cần chỉnh theo thực tế: các bước làm một chiếc đèn.
- **Điền thông tin cửa hàng** trong `src/constants/store.ts` (`STORE_INFO`: địa chỉ, điện thoại, Zalo, email, giờ làm việc, Facebook, Instagram). Trang Liên hệ và cột Liên hệ ở footer chỉ hiện ô nào có giá trị.
- Blog đang là dữ liệu tĩnh trong `src/features/blog/posts.ts` (backend chưa có API blog). Ảnh bìa bài viết chưa có thì hiện khung `ImagePlaceholder`; thêm ảnh vào `public/images` rồi đặt `cover.src`. Ngày đăng và nội dung là bản nháp, cần chỉnh theo thực tế.
- Trang Giới thiệu dùng `ImagePlaceholder` cho 3 ảnh mục "Điều chúng tôi giữ"; thay bằng ảnh thật khi có.
- Ảnh danh mục đang nhập bằng URL; muốn upload cần thêm endpoint ở backend.
- **Hằng số phân loại của backend là đồ nội thất** (`ROOMS`, `STYLES`, `MATERIALS` trong `backend/src/common/constants/catalog.const.ts`: sồi, óc chó, mây, sofa...), không có vỏ sò. FE (`constants/catalog.ts`) đang dùng đúng danh sách backend; muốn đổi phải sửa backend trước rồi cập nhật nhãn ở FE. Khi đổi xong: cho 3 thẻ Sò điệp / Vỏ ốc / Xà cừ ở trang chủ dẫn tới `/products?material=...`.
- Backend chưa có: đổi thứ tự ảnh sản phẩm, sửa `alt` ảnh, upload ảnh riêng cho biến thể.
- Backend nên thêm `exposedHeaders: ['Content-Disposition']` vào CORS để FE đọc được tên file Excel.

## Còn lại từ bản đánh giá UI/UX (26/11/2026)

Phần sửa được bằng code đã làm. Những việc dưới đây cần nội dung / dữ liệu / quyết định của cửa hàng:

- **Dữ liệu sản phẩm (nhập ở admin)**: 4–6 ảnh mỗi mẫu (chính diện, cận vân vỏ, lúc bật trong phòng tối, đặt cạnh vật quen để thấy kích thước, đế / công tắc, hộp); kích thước dài × rộng × cao ở biến thể; kiểm tra lại cân nặng; tên sản phẩm rõ loại đèn (vd "Đèn nấm vỏ sò điệp – Tinh tế"); mô tả riêng từng mẫu. Gallery đã có thumbnail và phóng to, chỉ hiện khi có từ 2 ảnh.
- **Thông số chưa có field**: nguồn điện (USB / pin / 220V), loại bóng và màu ánh sáng, độ dài dây. Tạm ghi trong mô tả; muốn hiện thành bảng thông số cần thêm field ở backend.
- **Vùng giao hàng**: sau khi xóa seed chưa có vùng nào, nên mọi tỉnh hiện "chưa hỗ trợ giao hàng". Tạo vùng ở `/admin/shipping-zones` (ưu tiên TP.HCM).
- **Chính sách**: đổi trả khi vỡ, đóng gói chống vỡ, bảo hành, vận chuyển, bảo mật. Cần nội dung thật trước khi làm trang và đưa vào trang sản phẩm / footer / dải cam kết (hiện chỉ ghi những điều chắc chắn: làm tay, COD / VietQR, tư vấn). Kiểm tra nghĩa vụ thông báo website TMĐT với Bộ Công Thương.
- **Ảnh**: ảnh hero không có chữ (ảnh hiện tại có chữ "OTHEo – Light what you feel" trùng logo); ảnh đèn tắt `public/images/anh-den-tat.png` và ảnh lúc bật chụp phòng tối; ảnh / clip cho 4 bước làm đèn.
- **Banner "Dấu chân rùa"**: đã dựng bằng HTML (`(shop)/_components/community-banner.tsx`, ảnh `dau-chan-rua-bien.jpg` + `dau-chan-rua-logo.png`, màu `tide*` trong `globals.css`). Khi dự án chạy thật thì làm trang minh bạch số tiền đã góp, đối tác. `public/images/otheo_conrua.png` không còn dùng, có thể xóa.
- **Bộ sưu tập sắp ra mắt**: hiện bộ sưu tập chưa có sản phẩm bị ẩn ở trang chủ và bộ lọc. Muốn hiện kèm nhãn "Sắp ra mắt" + "Báo tôi khi có hàng" thì cần API lưu email đăng ký.
- **Hệ thống thiết kế**: chốt 3 cấp nút dùng chung một component (Primary / Secondary / Text link), thang khoảng cách cố định; kiểm tra tương phản chữ phụ 12px (≥ 4.5:1) và điều hướng bàn phím (header, drawer giỏ, modal địa chỉ).
