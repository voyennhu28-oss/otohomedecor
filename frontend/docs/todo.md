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
- **Banner "Dấu chân rùa"**: đã dựng bằng HTML (`(shop)/_components/community-banner.tsx`, ảnh `dau-chan-rua-bien.jpg` + `dau-chan-rua-logo.png`, màu `tide*` trong `globals.css`). Link "Tìm hiểu dự án" dẫn tới bài blog `/blog/dau-chan-rua` (nội dung trong `features/blog/posts.ts`), chờ số liệu và đối tác để cập nhật bài. `public/images/otheo_conrua.png` không còn dùng, có thể xóa.
- **Bộ sưu tập sắp ra mắt**: hiện bộ sưu tập chưa có sản phẩm bị ẩn ở trang chủ và bộ lọc. Muốn hiện kèm nhãn "Sắp ra mắt" + "Báo tôi khi có hàng" thì cần API lưu email đăng ký.
- **Hệ thống thiết kế**: chốt 3 cấp nút dùng chung một component (Primary / Secondary / Text link), thang khoảng cách cố định; kiểm tra tương phản chữ phụ 12px (≥ 4.5:1) và điều hướng bàn phím (header, drawer giỏ, modal địa chỉ).

## Content Master Brief (26/11/2026)

Nội dung brief nằm ở `src/constants/brand.ts`. Đã dùng cho trang chủ, `/about`, `/collections`, `/faq`, trang sản phẩm, blog, footer, metadata.

**Admin cần nhập**

- Tạo 3 bộ sưu tập slug `nook`, `muse`, `aura` (tên NOOK / MUSE / AURA), có ảnh bìa. Trang chủ và `/collections` tự ghép câu chuyện theo slug hoặc tên; chưa có thì hiện khung ảnh và link `/products?collection=<slug>`.
- Ảnh sản phẩm: mỗi mẫu nên có cả ảnh lúc tắt và lúc bật (brief nhấn "Hai vẻ đẹp, một thiết kế"). Thẻ sản phẩm hiện ảnh thứ nhất (theo thứ tự ảnh) và đổi sang ảnh thứ hai khi hover, nên xếp ảnh lúc tắt trước, ảnh lúc bật sau.

**Brief ghi "Cần xác nhận", chưa đưa lên web**

- Chính sách bảo hành, vận chuyển, thời gian giao. Đổi trả đã chốt (29/11/2026) và có trang `/return-policy` (nội dung trong `RETURN_POLICY` ở `constants/brand.ts`): chỉ áp dụng hàng vỡ khi vận chuyển, báo qua fanpage Facebook kèm ảnh + video trong 3 ngày, hoàn tiền về tài khoản hoặc đổi sản phẩm đồng giá. Các trường hợp khác (đổi ý, lỗi LED, giao sai mẫu) chưa có quy định. Nút "Nhắn fanpage Facebook" chỉ hiện khi đã điền `STORE_INFO.facebook`, chưa có thì dẫn tới trang Liên hệ.
- Giá dự kiến 380.000đ / 650.000đ (giá lấy từ biến thể ở admin).
- Thời gian chế tác / đặt làm riêng.
- Thông số đế B023 và thông số riêng từng SKU (công suất, nguồn điện, độ dài dây, kích thước). Muốn hiện thành bảng cần thêm field ở backend; hiện trang sản phẩm chỉ hiện thông số chung trong `GENERAL_SPECS`.
- Dấu Chân Rùa: đối tác bảo tồn, số tiền thực tế, điều kiện "combo đủ điều kiện", nội dung 3 chặng ẤP / NỞ / CHẠM SÓNG, chức năng tra cứu đóng góp. Bài blog hiện chỉ ghi "số liệu sẽ được công bố cùng chứng từ".
- Hồ sơ vật liệu "Verified", nguồn thu hồi cụ thể.
- Đội ngũ / người sáng lập.
