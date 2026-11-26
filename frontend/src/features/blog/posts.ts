export type PostBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'quote'; text: string };

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  readingMinutes: number;
  cover: { src?: string; alt: string };
  content: PostBlock[];
};

const POSTS: BlogPost[] = [
  {
    slug: 'dau-chan-rua',
    title: 'Dấu chân rùa: góp một hành trình về biển',
    excerpt:
      'O The o khởi động dự án cộng đồng chung tay bảo tồn rùa biển Côn Đảo, dự kiến trích 10.000đ từ mỗi sản phẩm.',
    category: 'Dự án cộng đồng',
    publishedAt: '2026-11-20',
    readingMinutes: 3,
    cover: {
      src: '/images/dau-chan-rua-bien.jpg',
      alt: 'Rùa biển con bò về phía biển trên bãi cát lúc hoàng hôn, để lại dấu chân trên cát',
    },
    content: [
      {
        type: 'p',
        text: 'Đèn của O The o được làm từ vỏ sò, nên biển luôn là nơi bắt đầu của mỗi chiếc đèn. Dấu chân rùa là cách cửa hàng gửi lại một chút cho biển.',
      },
      { type: 'h2', text: 'Dự án là gì' },
      {
        type: 'p',
        text: 'Dấu chân rùa là dự án cộng đồng chung tay bảo tồn rùa biển Côn Đảo. Với mỗi sản phẩm bán ra, O The o dự kiến trích 10.000đ cho hành trình bảo tồn rùa biển.',
      },
      {
        type: 'quote',
        text: 'Mỗi dấu chân nhỏ, góp một hành trình lớn trở về biển.',
      },
      { type: 'h2', text: 'Bạn góp sức thế nào' },
      {
        type: 'ul',
        items: [
          'Mỗi chiếc đèn bạn chọn là một phần đóng góp, không cần làm thêm gì.',
          'Chia sẻ câu chuyện rùa biển với bạn bè và người thân.',
          'Khi đi biển, giữ bãi cát sạch và không làm phiền nơi rùa lên đẻ trứng.',
        ],
      },
      {
        type: 'p',
        text: 'Cửa hàng sẽ cập nhật tiến độ đóng góp trên blog. Nếu bạn muốn hỏi thêm về dự án, hãy nhắn cho O The o ở trang Liên hệ.',
      },
    ],
  },
  {
    slug: 've-sinh-bao-quan-den-vo-so',
    title: 'Vệ sinh và bảo quản đèn vỏ sò',
    excerpt:
      'Vài thói quen nhỏ giúp lớp vỏ giữ được màu và vân, để đèn sáng đẹp như lúc mới nhận.',
    category: 'Chăm sóc',
    publishedAt: '2026-10-28',
    readingMinutes: 4,
    cover: { alt: 'Ảnh cận: chổi lông mềm phủi bụi trên chụp đèn vỏ sò' },
    content: [
      {
        type: 'p',
        text: 'Vỏ sò là vật liệu tự nhiên, khá bền nhưng mỏng ở rìa. Chăm sóc đèn vỏ sò không khó, chỉ cần nhẹ tay và tránh vài điều dưới đây.',
      },
      { type: 'h2', text: 'Phủi bụi thường xuyên' },
      {
        type: 'p',
        text: 'Bụi bám trên vỏ làm ánh sáng đi qua bị đục. Mỗi tuần một lần, tắt đèn, chờ bóng nguội rồi dùng chổi lông mềm hoặc cọ trang điểm sạch phủi theo chiều vân vỏ.',
      },
      {
        type: 'ul',
        items: [
          'Không dùng khăn ướt hay xịt nước trực tiếp lên vỏ và phần điện.',
          'Không dùng chất tẩy rửa mạnh: có thể làm mất lớp bóng tự nhiên của vỏ.',
          'Vết bẩn khó: lau nhẹ bằng khăn hơi ẩm vắt thật khô, rồi để khô hoàn toàn trước khi bật.',
        ],
      },
      { type: 'h2', text: 'Chọn chỗ đặt đèn' },
      {
        type: 'p',
        text: 'Tránh đặt đèn ở nơi ẩm lâu ngày như sát vòi sen hay ban công không mái che. Độ ẩm cao làm keo ghép vỏ yếu dần và có thể sinh mốc ở mặt trong.',
      },
      { type: 'h2', text: 'Chọn bóng đèn' },
      {
        type: 'p',
        text: 'Nên dùng bóng LED vì ít tỏa nhiệt, giữ lớp vỏ và keo ghép bền hơn. Ánh sáng trắng ấm làm vân vỏ hiện rõ và dịu mắt hơn ánh sáng trắng lạnh.',
      },
      { type: 'h2', text: 'Khi vận chuyển hoặc cất đi' },
      {
        type: 'p',
        text: 'Cầm đèn ở phần đế hoặc khung, không nhấc ở phần vỏ. Khi cất, bọc đèn bằng giấy mềm và đặt trong hộp có chèn đệm để vỏ không va vào nhau.',
      },
    ],
  },
  {
    slug: 'chon-den-vo-so-cho-tung-goc-nha',
    title: 'Chọn đèn vỏ sò cho từng góc nhà',
    excerpt:
      'Phòng khách, góc đọc sách hay bàn làm việc: mỗi nơi hợp một kiểu đèn và một độ sáng khác nhau.',
    category: 'Gợi ý trang trí',
    publishedAt: '2026-10-10',
    readingMinutes: 5,
    cover: { alt: 'Ảnh: đèn vỏ sò sáng ấm trên kệ gỗ cạnh chậu cây' },
    content: [
      {
        type: 'p',
        text: 'Đèn vỏ sò vừa là nguồn sáng vừa là món trang trí. Khi chọn, hãy nghĩ tới cả hai: lúc bật đèn tạo không khí ra sao, và lúc tắt đèn trông thế nào giữa căn phòng.',
      },
      { type: 'h2', text: 'Phòng khách' },
      {
        type: 'p',
        text: 'Phòng khách hợp với đèn treo hoặc đèn cây cỡ lớn, đặt ở góc phòng hoặc phía trên bàn trà. Một chiếc đèn nổi bật thường đẹp hơn nhiều chiếc nhỏ rải rác.',
      },
      { type: 'h2', text: 'Góc đọc sách' },
      {
        type: 'p',
        text: 'Đèn vỏ sò cho ánh sáng tỏa dịu, hợp để tạo không khí hơn là chiếu sáng chính. Ở góc đọc sách, kết hợp đèn vỏ sò với một nguồn sáng tập trung hướng vào trang sách.',
      },
      { type: 'h2', text: 'Bàn làm việc và kệ trang trí' },
      {
        type: 'p',
        text: 'Đèn bàn cỡ nhỏ đặt trên kệ hay bàn làm việc giúp góc nhà ấm hơn vào buổi tối. Chọn mẫu có đế chắc để tránh đổ khi va chạm.',
      },
      { type: 'h2', text: 'Vài lưu ý khi chọn' },
      {
        type: 'ul',
        items: [
          'Đo khoảng trống trước khi chọn kích thước, nhất là đèn treo.',
          'Vỏ mỏng như sò điệp cho ánh sáng xuyên qua nhiều; vỏ dày cho ánh sáng dịu và tối hơn.',
          'Tông gỗ, mây, vải lanh hợp với vỏ sò hơn kim loại bóng.',
          'Chưa chắc mẫu nào hợp: chụp góc nhà và nhắn cho cửa hàng để được gợi ý.',
        ],
      },
    ],
  },
  {
    slug: 'vi-sao-moi-chiec-den-mot-khac',
    title: 'Vì sao không có hai chiếc đèn vỏ sò giống hệt nhau',
    excerpt:
      'Sò điệp, vỏ ốc, xà cừ: mỗi loại vỏ có vân và độ trong riêng, và bàn tay người thợ làm phần còn lại.',
    category: 'Câu chuyện vỏ sò',
    publishedAt: '2026-09-22',
    readingMinutes: 3,
    cover: { alt: 'Ảnh cận: các loại vỏ sò điệp, vỏ ốc, xà cừ xếp cạnh nhau' },
    content: [
      {
        type: 'p',
        text: 'Khi đặt một chiếc đèn ở O The o, bạn sẽ nhận được chiếc gần giống ảnh nhưng không giống hệt. Đó không phải lỗi, mà là đặc điểm của vỏ tự nhiên.',
      },
      { type: 'h2', text: 'Mỗi loại vỏ một tính cách' },
      {
        type: 'ul',
        items: [
          'Sò điệp: vỏ mỏng, có gân tỏa ra như nan quạt, ánh sáng đi qua rất rõ vân.',
          'Vỏ ốc: dáng xoắn, dày hơn, cho bóng đổ đẹp khi đèn bật.',
          'Xà cừ: mặt trong óng ánh nhiều màu, đổi sắc theo góc nhìn.',
        ],
      },
      { type: 'h2', text: 'Không có hai vỏ giống nhau' },
      {
        type: 'p',
        text: 'Ngay cả hai vỏ cùng loại cũng khác nhau về kích thước, độ dày và vân. Vì vậy màu ánh sáng và hoa văn trên tường của mỗi chiếc đèn đều có chút khác biệt.',
      },
      { type: 'h2', text: 'Bàn tay người thợ' },
      {
        type: 'p',
        text: 'Người thợ chọn và xếp từng vỏ sao cho cân đối với dáng đèn. Không có khuôn cố định, nên mỗi chiếc đèn là một lần sắp xếp riêng.',
      },
      {
        type: 'quote',
        text: 'Chiếc đèn bạn nhận là chiếc duy nhất có đúng những vỏ sò ấy.',
      },
    ],
  },
];

export function getAllPosts(): BlogPost[] {
  return [...POSTS].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getPost(slug: string): BlogPost | undefined {
  return POSTS.find((post) => post.slug === slug);
}

export function getRelatedPosts(slug: string, limit = 3): BlogPost[] {
  return getAllPosts()
    .filter((post) => post.slug !== slug)
    .slice(0, limit);
}
