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
    title: 'Dấu Chân Rùa – Hành trình gửi trao điều tử tế',
    excerpt:
      'O THE o khởi động dự án cộng đồng chung tay bảo tồn rùa biển Côn Đảo, dự kiến trích 10.000đ từ mỗi combo đủ điều kiện.',
    category: 'Dự án cộng đồng',
    publishedAt: '2026-11-20',
    readingMinutes: 2,
    cover: {
      src: '/images/dau-chan-rua-bien.jpg',
      alt: 'Rùa biển con bò về phía biển trên bãi cát lúc hoàng hôn, để lại dấu chân trên cát',
    },
    content: [
      {
        type: 'p',
        text: 'Mỗi chiếc đèn của O THE o bắt đầu từ những chiếc vỏ biển. Dấu Chân Rùa là cách chúng tôi gửi lại một điều tốt đẹp cho biển, qua dự án cộng đồng bảo tồn rùa biển Côn Đảo.',
      },
      { type: 'h2', text: 'Một món quà nhỏ, thêm một điều tốt đẹp' },
      {
        type: 'quote',
        text: 'O THE o dự kiến trích 10.000 đồng từ mỗi combo đủ điều kiện để đóng góp cho hoạt động bảo tồn rùa biển tại Côn Đảo.',
      },
      {
        type: 'p',
        text: 'Bạn không cần làm thêm điều gì: mỗi combo đủ điều kiện bạn chọn đã là một phần của hành trình.',
      },
      { type: 'h2', text: 'Hành trình ba chặng' },
      {
        type: 'p',
        text: 'Dự án mượn hành trình của một chú rùa con để đặt tên cho ba chặng: ẤP – những ngày trứng nằm yên trong cát, NỞ – khoảnh khắc chào đời, và CHẠM SÓNG – lúc rùa con trở về với biển. Hoạt động cụ thể của từng chặng sẽ được cập nhật khi dự án chính thức triển khai.',
      },
      { type: 'h2', text: 'Bạn có thể góp sức thêm' },
      {
        type: 'ul',
        items: [
          'Chia sẻ câu chuyện rùa biển với bạn bè và người thân.',
          'Khi đi biển, giữ bãi cát sạch và không làm phiền nơi rùa lên đẻ trứng.',
          'Chọn một combo đủ điều kiện làm quà tặng: món quà đến tay người nhận, một phần gửi về biển.',
        ],
      },
      { type: 'h2', text: 'Minh bạch đóng góp' },
      {
        type: 'p',
        text: 'Số combo đủ điều kiện, tổng số tiền đóng góp và từng lần chuyển sẽ được công bố cùng chứng từ ngay trên bài viết này khi dự án chính thức triển khai.',
      },
      {
        type: 'quote',
        text: 'Mỗi dấu chân nhỏ, góp một hành trình lớn trở về biển.',
      },
      {
        type: 'p',
        text: 'Nếu bạn muốn hỏi thêm về dự án, hãy nhắn cho O THE o ở trang Liên hệ.',
      },
    ],
  },
  {
    slug: 've-sinh-bao-quan-den-vo-so',
    title: 'Cách vệ sinh và bảo quản đèn vỏ sò',
    excerpt:
      'Vài thói quen nhỏ giúp lớp vỏ giữ được màu và vân, để chiếc đèn đẹp như lúc mới nhận.',
    category: 'Chăm sóc',
    publishedAt: '2026-10-28',
    readingMinutes: 4,
    cover: { alt: 'Ảnh cận: chổi lông mềm phủi bụi trên đèn vỏ sò' },
    content: [
      {
        type: 'p',
        text: 'Vỏ sò, vỏ ốc là vật liệu tự nhiên, bền nhưng mỏng ở rìa. Chăm sóc đèn không khó, chỉ cần nhẹ tay và tránh vài điều dưới đây.',
      },
      { type: 'h2', text: 'Phủi bụi nhẹ nhàng' },
      {
        type: 'p',
        text: 'Ngắt nguồn điện trước khi vệ sinh. Dùng chổi lông mềm hoặc khăn mềm, khô phủi bụi theo chiều vân vỏ.',
      },
      {
        type: 'ul',
        items: [
          'Không ngâm sản phẩm trong nước hoặc sử dụng chất tẩy rửa mạnh.',
          'Tránh va đập, làm rơi và tác động lực lên các chi tiết vỏ mỏng.',
        ],
      },
      { type: 'h2', text: 'Chọn chỗ đặt đèn' },
      {
        type: 'p',
        text: 'Đặt đèn trên bề mặt bằng phẳng, khô ráo và ổn định. Tránh nơi ẩm ướt hoặc gần nguồn nhiệt mạnh.',
      },
      { type: 'h2', text: 'Khi dùng tinh dầu' },
      {
        type: 'p',
        text: 'Chỉ nhỏ tinh dầu lên đá khuếch tán. Không nhỏ trực tiếp lên LED, bộ phận điện, mối keo hoặc bề mặt không được thiết kế để tiếp xúc với tinh dầu.',
      },
      { type: 'h2', text: 'Khi di chuyển' },
      {
        type: 'p',
        text: 'Giữ phần đế thay vì cầm vào các chi tiết vỏ. Ngắt nguồn điện khi không sử dụng trong thời gian dài.',
      },
    ],
  },
  {
    slug: 'chon-den-vo-so-cho-tung-goc-nha',
    title: 'Chọn đèn trang trí phù hợp với góc sống của bạn',
    excerpt:
      'Bình yên cùng NOOK, mộng mơ cùng MUSE hay tự tin khác biệt cùng AURA: mỗi góc sống hợp một tinh thần riêng.',
    category: 'Gợi ý trang trí',
    publishedAt: '2026-10-10',
    readingMinutes: 4,
    cover: { alt: 'Ảnh: đèn vỏ sò sáng ấm trên kệ gỗ cạnh chậu cây' },
    content: [
      {
        type: 'p',
        text: 'Đèn của O THE o là đèn trang trí để bàn: một điểm nhấn ngay cả khi chưa bật, và một lớp ánh sáng trắng ấm khi bạn cần. Hãy bắt đầu từ góc sống bạn muốn đặt đèn và tinh thần bạn muốn có ở đó.',
      },
      { type: 'h2', text: 'NOOK – cho góc riêng tư' },
      {
        type: 'p',
        text: 'Nhỏ gọn, tinh tế, nhẹ nhàng. Hợp với tủ đầu giường, bàn đọc sách, góc làm việc hay phòng ngủ: một góc nhỏ để trở về với chính mình.',
      },
      { type: 'h2', text: 'MUSE – cho góc sáng tạo' },
      {
        type: 'p',
        text: 'Bay bổng, kết hợp tinh tế giữa các lớp vỏ sò và vỏ ốc. Hợp với bàn trang điểm, kệ sách, góc sáng tạo hay góc chill.',
      },
      { type: 'h2', text: 'AURA – cho điểm nhấn trung tâm' },
      {
        type: 'p',
        text: 'Tập trung vào hình khối, tối giản, sang trọng và nổi bật. Hợp với phòng khách, bàn làm việc lớn hay kệ trang trí trung tâm.',
      },
      { type: 'h2', text: 'Vài lưu ý khi chọn' },
      {
        type: 'ul',
        items: [
          'Đèn dùng để chiếu sáng trang trí, không thay thế nguồn chiếu sáng chính trong phòng.',
          'Chọn bề mặt đặt đèn bằng phẳng, khô ráo và ổn định.',
          'Đá khuếch tán đi kèm cho phép bạn thêm hương thơm theo sở thích, độc lập với đèn.',
          'Chưa chắc mẫu nào hợp: chụp góc nhà và nhắn cho cửa hàng để được tư vấn.',
        ],
      },
    ],
  },
  {
    slug: 'vi-sao-moi-chiec-den-mot-khac',
    title: 'Vì sao mỗi chiếc vỏ biển đều có vẻ đẹp riêng?',
    excerpt:
      'Vỏ sò điệp, vỏ ốc, xà cừ thu hồi: mỗi chiếc vỏ có vân và hình khối riêng, và bàn tay người thợ làm phần còn lại.',
    category: 'Câu chuyện vỏ sò',
    publishedAt: '2026-09-22',
    readingMinutes: 3,
    cover: { alt: 'Ảnh cận: các loại vỏ sò điệp, vỏ ốc, xà cừ xếp cạnh nhau' },
    content: [
      {
        type: 'p',
        text: 'Sau khi được sử dụng trong đời sống và chế biến hải sản, những chiếc vỏ sò, vỏ ốc vẫn lưu giữ hình dáng, đường vân và vẻ đẹp tự nhiên của mình. O THE o thu hồi và tái tạo chúng thành những vật phẩm trang trí, nên chiếc đèn bạn nhận sẽ gần giống ảnh nhưng không giống hệt.',
      },
      { type: 'h2', text: 'Mỗi loại vỏ một tính cách' },
      {
        type: 'ul',
        items: [
          'Vỏ sò điệp: những đường gân tự nhiên lan tỏa theo hình quạt, tạo nên chiều sâu cho thiết kế.',
          'Vỏ ốc: hình khối đa dạng và những đường cong tự nhiên mang đến nét sinh động cho sản phẩm.',
          'Xà cừ: bề mặt óng ánh và sắc độ tự nhiên tạo nên những điểm nhấn tinh tế.',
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
