export const BRAND = {
  name: 'O THE o',
  tagline: 'Handcrafted Home Décor',
  bigIdea: 'Một góc ấm, muôn điều gắn kết',
  line: 'AN – MỸ – HƯƠNG',
  lineEnglish: 'Upcycled Seashell Aroma Lamp',
  intro: [
    'O THE o là thương hiệu Home Décor thủ công, lấy cảm hứng từ vẻ đẹp tự nhiên của biển và những câu chuyện trong không gian sống của mỗi người.',
    'Thông qua việc tái tạo vỏ sò, vỏ ốc thu hồi thành những sản phẩm trang trí mang bản sắc riêng, O THE o mong muốn giúp bạn kiến tạo một không gian đồng điệu với sở thích, cá tính và cảm xúc của chính mình.',
    'Không chỉ là một vật phẩm trang trí, mỗi thiết kế còn kết hợp ánh sáng dịu nhẹ và hương thơm để góp phần tạo nên những góc sống ấm cúng, dễ chịu và giàu ý nghĩa.',
  ],
  vision:
    'Trở thành thương hiệu Home Décor mang bản sắc riêng, nơi vẻ đẹp của vật liệu được tái tạo để giúp mỗi người kiến tạo không gian sống đồng điệu với chính mình.',
  mission:
    'Chuyển hóa những vật liệu có nguồn gốc từ biển thành các sản phẩm Home Décor thủ công giàu giá trị thẩm mỹ, cảm xúc và ý nghĩa; đồng thời hướng đến việc sử dụng vật liệu có trách nhiệm và cung cấp thông tin minh bạch cho khách hàng.',
} as const;

export const CORE_VALUES = [
  {
    name: 'Personalization',
    subtitle: 'Identity-Based Self-Expression',
    note: 'Mỗi người đều có một bản sắc riêng. O THE o mang đến những lựa chọn thiết kế giúp bạn tìm thấy sự đồng điệu giữa sản phẩm và chính mình.',
  },
  {
    name: 'Sustainability',
    subtitle: 'Responsible Material Reuse',
    note: 'Tái tạo những vật liệu đã qua sử dụng thành các vật phẩm trang trí có giá trị mới, trân trọng vẻ đẹp vốn có của thiên nhiên.',
  },
  {
    name: 'Transparency',
    subtitle: 'Material and Product Transparency',
    note: 'Hướng đến cung cấp thông tin rõ ràng về nguồn gốc vật liệu, quá trình chế tác và đặc điểm của từng sản phẩm.',
  },
] as const;

export const LINE_LAYERS = [
  {
    name: 'AN',
    english: 'Peace',
    note: 'Bầu không khí ấm cúng, dễ chịu trong góc sống của bạn.',
  },
  {
    name: 'MỸ',
    english: 'Beauty',
    note: 'Vẻ đẹp thủ công từ hình khối và đường vân tự nhiên của vỏ biển.',
  },
  {
    name: 'HƯƠNG',
    english: 'Aroma',
    note: 'Hương thơm linh hoạt theo sở thích và từng khoảnh khắc.',
  },
] as const;

export const LINE_INTRO = {
  slogan: 'Một chút bình yên, một nét đẹp riêng, một hương thơm thân thuộc.',
  body: [
    'Được chế tác thủ công từ vỏ sò và vỏ ốc thu hồi, AN – MỸ – HƯƠNG kết hợp vẻ đẹp tự nhiên của vật liệu biển với ánh sáng trắng ấm và đá khuếch tán hương thơm.',
    'Mỗi thiết kế mang một hình dáng, một câu chuyện và một tinh thần riêng, để bạn tìm thấy món đồ trang trí đồng điệu với bản thân và không gian sống của mình.',
  ],
} as const;

export type CollectionStory = {
  slug: string;
  name: string;
  soul: string;
  spirit: string;
  design: string;
  forWhom: string;
  spaces: string;
  copy: string;
};

export const COLLECTION_STORIES: CollectionStory[] = [
  {
    slug: 'nook',
    name: 'NOOK',
    soul: 'The Soul of Seeking Peace and Healing',
    spirit: 'Bình yên, ấm áp, riêng tư.',
    design: 'Nhỏ gọn, tinh tế, nhẹ nhàng.',
    forWhom:
      'Những người yêu thích không gian riêng tư, muốn tìm một góc nhỏ dễ chịu sau những bộn bề thường ngày.',
    spaces: 'Tủ đầu giường, bàn đọc sách, góc làm việc, phòng ngủ.',
    copy: 'Một góc nhỏ để trở về với chính mình. Những thiết kế nhẹ nhàng, tinh tế dành cho những tâm hồn trân trọng sự bình yên và vẻ đẹp giản dị.',
  },
  {
    slug: 'muse',
    name: 'MUSE',
    soul: 'The Soul of Dreams and Art',
    spirit: 'Nghệ thuật, mộng mơ, cảm hứng.',
    design: 'Nhỏ gọn, bay bổng, kết hợp tinh tế giữa các lớp vỏ sò và vỏ ốc.',
    forWhom:
      'Những tâm hồn giàu cảm xúc, yêu nghệ thuật và trân trọng vẻ đẹp của trí tưởng tượng.',
    spaces: 'Bàn trang điểm, kệ sách, góc sáng tạo, góc chill.',
    copy: 'Nơi những mộng mơ tìm thấy hình hài. Mỗi thiết kế là một nét chấm phá nghệ thuật, dành cho những tâm hồn yêu vẻ đẹp và không ngừng tìm kiếm cảm hứng.',
  },
  {
    slug: 'aura',
    name: 'AURA',
    soul: 'The Soul of Power and Individuality',
    spirit: 'Bản lĩnh, tự tin, khác biệt.',
    design: 'Tập trung vào hình khối, tối giản, sang trọng và nổi bật.',
    forWhom:
      'Những người độc lập, tự tin và mong muốn thể hiện dấu ấn cá nhân trong không gian sống.',
    spaces: 'Phòng khách, bàn làm việc lớn, kệ trang trí trung tâm.',
    copy: 'Khi bản sắc trở thành điểm nhấn. Những hình khối mạnh mẽ và thiết kế nổi bật dành cho người muốn không gian sống lên tiếng thay cho cá tính của mình.',
  },
];

export function findCollectionStory(slug: string, name?: string) {
  const key = slug.toLowerCase();
  const byName = name?.trim().toLowerCase();
  return COLLECTION_STORIES.find(
    (story) =>
      story.slug === key ||
      key.startsWith(`${story.slug}-`) ||
      story.name.toLowerCase() === byName,
  );
}

export const PRODUCT_HIGHLIGHTS = [
  'Chế tác thủ công',
  'Ánh sáng trắng ấm',
  'Khuếch tán hương thụ động',
] as const;

export const GENERAL_SPECS = [
  { term: 'Vật liệu', value: 'Vỏ sò, vỏ ốc thu hồi' },
  { term: 'Đế đèn', value: 'Gỗ tự nhiên' },
  { term: 'Nguồn sáng', value: 'LED' },
  { term: 'Nhiệt độ màu', value: '2700K – trắng ấm' },
  {
    term: 'Khuếch tán hương',
    value: 'Đá khuếch tán thụ động, không cần điện, hoạt động độc lập với đèn',
  },
  { term: 'Chế tác', value: 'Thủ công' },
  { term: 'Sử dụng', value: 'Trang trí không gian trong nhà' },
] as const;

export const PACKAGE_CONTENTS = [
  'Đèn trang trí',
  'Đá khuếch tán hương',
  'Tinh dầu 5ml',
  'Bao bì bảo vệ',
  'Hướng dẫn sử dụng',
] as const;

export const CRAFT_STEPS = [
  {
    title: 'Chọn lọc vỏ biển',
    note: 'Lựa chọn những chiếc vỏ phù hợp về hình dáng, màu sắc và cấu trúc để đưa vào thiết kế.',
  },
  {
    title: 'Làm sạch và chuẩn bị',
    note: 'Vỏ được xử lý, làm sạch, làm khô và kiểm tra trước khi chế tác.',
  },
  {
    title: 'Ghép từng lớp vỏ',
    note: 'Từng chi tiết được lựa chọn và ghép thủ công để tạo nên hình khối và bản sắc của sản phẩm.',
  },
  {
    title: 'Hoàn thiện và bật thử',
    note: 'Kiểm tra ngoại quan, độ ổn định, mối ghép và hoạt động của hệ thống LED trước khi đóng gói.',
  },
] as const;

export const SHELL_MATERIALS = [
  {
    name: 'Vỏ sò điệp',
    note: 'Những đường gân tự nhiên lan tỏa theo hình quạt, tạo nên chiều sâu cho thiết kế.',
  },
  {
    name: 'Vỏ ốc',
    note: 'Hình khối đa dạng và những đường cong tự nhiên mang đến nét sinh động cho sản phẩm.',
  },
  {
    name: 'Xà cừ',
    note: 'Bề mặt óng ánh và sắc độ tự nhiên tạo nên những điểm nhấn tinh tế.',
  },
] as const;

export const MATERIAL_STORY = {
  title: 'Từ những chiếc vỏ bị bỏ lại',
  body: [
    'Sau khi được sử dụng trong đời sống và chế biến hải sản, những chiếc vỏ sò, vỏ ốc vẫn lưu giữ hình dáng, đường vân và vẻ đẹp tự nhiên của mình.',
    'O THE o nhìn thấy trong những vật liệu ấy cơ hội để tạo nên một giá trị mới. Qua quá trình lựa chọn, làm sạch và chế tác thủ công, vỏ biển được tái tạo thành những vật phẩm trang trí mang bản sắc riêng.',
    'Mỗi đường vân không hoàn toàn giống nhau, như cách mỗi người có một câu chuyện của riêng mình.',
  ],
} as const;

export const CRAFT_VALUES = [
  {
    title: 'Vẻ đẹp tự nhiên',
    note: 'Trân trọng hình dáng, màu sắc và đường vân vốn có của vật liệu biển.',
    photo: 'Ảnh cận: vân vỏ sò điệp dưới ánh sáng',
  },
  {
    title: 'Dấu ấn thủ công',
    note: 'Mỗi chi tiết được lựa chọn, sắp xếp và ghép bằng tay.',
    photo: 'Ảnh: bàn tay ghép vỏ lên khung đèn',
  },
  {
    title: 'Ánh sáng của riêng bạn',
    note: 'Ánh sáng dịu nhẹ bổ trợ vẻ đẹp thiết kế và trải nghiệm không gian.',
    photo: 'Ảnh: đèn bật trong góc phòng',
  },
] as const;

export const PHILOSOPHY = {
  title: 'Home Décor First',
  body: [
    'Tại O THE o, vẻ đẹp của một sản phẩm bắt đầu từ chính thiết kế của nó.',
    'Chúng tôi đặt hình dáng, chất liệu và bản sắc nghệ thuật ở vị trí trung tâm, để mỗi sản phẩm có thể trở thành một điểm nhấn ngay cả khi chưa bật đèn.',
    'Ánh sáng và hương thơm là những lớp trải nghiệm bổ sung, giúp bạn chủ động tạo dựng bầu không khí phù hợp với sở thích và những khoảnh khắc của riêng mình.',
  ],
} as const;

export const TRANSPARENCY = {
  title: 'Vẻ đẹp đi cùng sự minh bạch',
  body: [
    'O THE o ưu tiên sử dụng vỏ sò và vỏ ốc được thu hồi sau hoạt động ăn uống và chế biến hải sản.',
    'Chúng tôi hướng đến việc ghi nhận nguồn gốc vật liệu, quá trình xử lý và chế tác để khách hàng có thể hiểu rõ hơn về sản phẩm mình lựa chọn.',
    'Bên cạnh những vật liệu được tái tạo, sản phẩm còn sử dụng các linh kiện và vật tư mới nhằm đáp ứng yêu cầu thiết kế và sử dụng.',
    'Đối với O THE o, sự bền vững bắt đầu từ những hành động cụ thể và những thông tin có thể kiểm chứng.',
  ],
} as const;

export const CSR = {
  name: 'Dấu Chân Rùa',
  topic: 'Bảo tồn rùa biển Côn Đảo',
  slogan: 'Một món quà nhỏ, thêm một điều tốt đẹp.',
  pledge:
    'O THE o dự kiến trích 10.000 đồng từ mỗi combo đủ điều kiện để đóng góp cho hoạt động bảo tồn rùa biển tại Côn Đảo.',
  perCombo: '10.000đ',
  phases: ['ẤP', 'NỞ', 'CHẠM SÓNG'],
} as const;

export const USAGE_STEPS = [
  'Đặt đèn trên bề mặt bằng phẳng, khô ráo và ổn định.',
  'Kết nối với nguồn điện phù hợp theo thông số của sản phẩm.',
  'Sử dụng công tắc để bật hoặc tắt đèn.',
  'Ngắt nguồn điện khi vệ sinh hoặc khi không sử dụng trong thời gian dài.',
] as const;

export const AROMA_GUIDE = {
  title: 'Tận hưởng hương thơm theo cách của bạn',
  body: [
    'Nhỏ một lượng nhỏ tinh dầu lên đá khuếch tán và điều chỉnh thêm tùy theo sở thích.',
    'Hương thơm lan tỏa tự nhiên mà không cần gia nhiệt hoặc sử dụng nguồn điện. Bạn có thể sử dụng hương thơm độc lập với hệ thống chiếu sáng.',
  ],
  caution:
    'Không nhỏ tinh dầu trực tiếp lên LED, bộ phận điện, mối keo hoặc bề mặt không được thiết kế để tiếp xúc với tinh dầu. Bảo quản tinh dầu theo hướng dẫn trên nhãn sản phẩm.',
} as const;

export const CARE_TIPS = [
  'Sử dụng chổi lông mềm hoặc khăn mềm, khô để vệ sinh bụi.',
  'Không ngâm sản phẩm trong nước hoặc sử dụng chất tẩy rửa mạnh.',
  'Tránh va đập, làm rơi và tác động lực lên các chi tiết vỏ mỏng.',
  'Tránh đặt sản phẩm tại nơi ẩm ướt hoặc gần nguồn nhiệt mạnh.',
  'Khi di chuyển, giữ phần đế thay vì cầm vào các chi tiết vỏ.',
] as const;

export const LIGHTING_NOTE =
  'Sản phẩm được thiết kế để chiếu sáng trang trí, không thay thế nguồn chiếu sáng chính trong phòng.';

export const PACKAGING_NOTE =
  'Mỗi sản phẩm được đóng gói với các lớp bảo vệ phù hợp nhằm hạn chế va chạm trong quá trình vận chuyển. Đèn được cố định trong hộp, các khoảng trống được chèn bảo vệ và tinh dầu được đặt riêng.';

export const RETURN_POLICY = {
  title: 'Chính sách đổi trả',
  summary:
    'Sản phẩm bị vỡ trong quá trình vận chuyển được đổi trả trong 3 ngày: hoàn tiền về tài khoản hoặc đổi sản phẩm đồng giá.',
  windowDays: 3,
  scope: 'Sản phẩm bị vỡ trong quá trình vận chuyển.',
  evidence: 'Ảnh chụp và video quay lại tình trạng sản phẩm khi nhận hàng.',
  options: [
    'Hoàn tiền về tài khoản của bạn.',
    'Đổi sang sản phẩm khác đồng giá.',
  ],
  steps: [
    {
      title: 'Kiểm tra khi nhận hàng',
      note: 'Mở hộp và kiểm tra tình trạng đèn ngay khi nhận.',
    },
    {
      title: 'Chụp ảnh và quay video',
      note: 'Nếu sản phẩm bị vỡ, chụp ảnh và quay video lại tình trạng sản phẩm cùng hộp đựng.',
    },
    {
      title: 'Nhắn fanpage trong 3 ngày',
      note: 'Gửi ảnh, video kèm mã đơn hàng qua fanpage Facebook của O THE o trong vòng 3 ngày kể từ khi nhận hàng.',
    },
    {
      title: 'Hoàn tiền hoặc đổi sản phẩm',
      note: 'Sau khi xác nhận, bạn chọn nhận hoàn tiền về tài khoản hoặc đổi sang sản phẩm khác đồng giá.',
    },
  ],
} as const;

export const FAQS = [
  {
    question: 'Đèn O THE o được làm từ chất liệu gì?',
    answer:
      'Sản phẩm được chế tác thủ công, ưu tiên sử dụng vỏ sò và vỏ ốc thu hồi, kết hợp đế đèn, LED và các vật liệu bổ trợ.',
  },
  {
    question: 'Các sản phẩm có hoàn toàn giống nhau không?',
    answer:
      'Không. Mỗi chiếc vỏ có hình dáng và đường vân riêng, và từng chi tiết được ghép bằng tay, nên chiếc đèn bạn nhận sẽ gần giống ảnh nhưng không giống hệt.',
  },
  {
    question: 'Đèn có thể dùng làm đèn chiếu sáng chính không?',
    answer: `Không nên. ${LIGHTING_NOTE}`,
  },
  {
    question: 'Có thể sử dụng tinh dầu khi đèn đang tắt không?',
    answer:
      'Có. Đá khuếch tán hoạt động thụ động, không cần gia nhiệt hay nguồn điện, nên bạn dùng hương thơm độc lập với đèn.',
  },
  {
    question: 'Có thể thay đổi mùi tinh dầu không?',
    answer:
      'Có, hương thơm linh hoạt theo sở thích của bạn. Chỉ nhỏ tinh dầu lên đá khuếch tán, không nhỏ lên LED, bộ phận điện hay mối keo.',
  },
  {
    question: 'Nên chọn NOOK, MUSE hay AURA?',
    answer:
      'NOOK nhỏ gọn, nhẹ nhàng cho góc riêng tư như bàn đọc sách, tủ đầu giường. MUSE bay bổng, nghệ thuật cho bàn trang điểm, kệ sách, góc sáng tạo. AURA nhiều hình khối, nổi bật cho phòng khách hay kệ trang trí trung tâm. Bạn có thể nhắn cho cửa hàng để được tư vấn.',
  },
  {
    question: 'O THE o có nhận thiết kế riêng không?',
    answer:
      'Hãy nhắn cho cửa hàng ở trang Liên hệ, mô tả không gian và mong muốn của bạn để được tư vấn cụ thể.',
  },
  {
    question: 'Đèn bị vỡ khi nhận hàng thì sao?',
    answer:
      'Chụp ảnh và quay video tình trạng sản phẩm, rồi nhắn fanpage Facebook của O THE o kèm mã đơn hàng trong vòng 3 ngày kể từ khi nhận. Bạn được chọn hoàn tiền về tài khoản hoặc đổi sản phẩm khác đồng giá.',
  },
  {
    question: 'Làm thế nào để vệ sinh đèn?',
    answer:
      'Dùng chổi lông mềm hoặc khăn mềm, khô để phủi bụi. Không ngâm nước, không dùng chất tẩy rửa mạnh, và ngắt điện trước khi vệ sinh.',
  },
  {
    question: 'Mua sản phẩm có đóng góp cho dự án Dấu Chân Rùa không?',
    answer:
      'O THE o dự kiến trích 10.000đ từ mỗi combo đủ điều kiện cho hoạt động bảo tồn rùa biển tại Côn Đảo. Số liệu đóng góp sẽ được công bố cùng chứng từ khi dự án triển khai.',
  },
] as const;
