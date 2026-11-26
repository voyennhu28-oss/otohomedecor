import type { Metadata } from 'next';
import Image from 'next/image';

import { ArrowLink } from '@/app/(shop)/_components/arrow-link';
import { CommunityBanner } from '@/app/(shop)/_components/community-banner';
import { CtaLink } from '@/app/(shop)/_components/cta-link';
import { MAKING_STEPS } from '@/app/(shop)/_components/making-steps';
import { ImagePlaceholder } from '@/components/image-placeholder';
import { SectionTitle } from '@/components/section-title';

export const metadata: Metadata = {
  title: 'Giới thiệu',
  description:
    'O The o làm đèn trang trí từ vỏ sò tự nhiên, ghép tay từng chiếc để ánh sáng hiện rõ từng đường vân.',
};

const VALUES = [
  {
    title: 'Vỏ tự nhiên',
    note: 'Chỉ dùng vỏ sò, vỏ ốc, xà cừ thật. Vân và màu của vỏ được giữ nguyên, không sơn phủ che đi.',
    photo: 'Ảnh cận: vân vỏ sò điệp dưới ánh sáng',
  },
  {
    title: 'Làm bằng tay',
    note: 'Từ chọn vỏ tới ghép lên khung đều làm tay, nên mỗi chiếc đèn là một bản riêng.',
    photo: 'Ảnh: bàn tay người thợ ghép vỏ lên khung đèn',
  },
  {
    title: 'Ánh sáng ấm',
    note: 'Ánh sáng đi qua lớp vỏ mỏng trở nên dịu và ấm, đủ để góc nhà có không khí riêng.',
    photo: 'Ảnh: đèn vỏ sò bật sáng trong góc phòng',
  },
];

export default function AboutPage() {
  return (
    <>
      <section className='container mx-auto px-6 pt-16 md:pt-24'>
        <div className='grid gap-6 md:grid-cols-12 md:items-end'>
          <div className='flex flex-col gap-6 md:col-span-7'>
            <p className='label-caps'>Về O The o</p>
            <SectionTitle as='h1' serif='Ánh sáng' caps='từ vỏ sò' stacked />
          </div>
          <p className='max-w-prose text-base leading-relaxed text-muted-foreground md:col-span-4 md:col-start-9'>
            O The o làm đèn trang trí từ vỏ sò, cùng vài món nhỏ khác cho góc
            nhà. Mỗi chiếc đèn được ghép tay để khi bật lên, ánh sáng hiện rõ
            từng đường vân của vỏ.
          </p>
        </div>
      </section>

      <div className='container mx-auto mt-14 px-6 md:mt-20'>
        <Image
          src='/images/oto_banner.png'
          alt='Đèn trang trí vỏ sò O The o đang sáng trên bàn gỗ trong phòng khách'
          width={1280}
          height={720}
          sizes='(min-width: 1536px) 1488px, (min-width: 1280px) 1232px, 100vw'
          loading='eager'
          fetchPriority='high'
          className='aspect-video w-full rounded-lg object-cover md:aspect-21/9'
        />
      </div>

      <section
        aria-labelledby='about-story-title'
        className='container mx-auto grid gap-10 px-6 py-20 md:py-28 lg:grid-cols-12'
      >
        <SectionTitle
          id='about-story-title'
          serif='Câu chuyện'
          caps='của chúng tôi'
          stacked
          className='reveal lg:col-span-5'
        />
        <div className='flex reveal flex-col gap-5 text-base leading-relaxed text-muted-foreground lg:col-span-6 lg:col-start-7'>
          <p>
            Vỏ sò là thứ quen thuộc với bất kỳ ai từng đi biển. Nhưng khi đặt
            một chiếc vỏ mỏng trước nguồn sáng, ta mới thấy hết những đường gân,
            lớp màu và độ trong mà bình thường khó nhận ra.
          </p>
          <p>
            O The o muốn giữ lại khoảnh khắc đó trong nhà. Chúng tôi chọn từng
            vỏ, làm sạch, rồi ghép tay lên khung đèn sao cho ánh sáng đi qua đẹp
            nhất. Khi tắt, đèn vẫn là một món trang trí; khi bật, góc nhà có
            thêm chút ánh biển.
          </p>
          <p>
            Vì vỏ là vỏ tự nhiên, không có hai chiếc đèn giống hệt nhau. Chiếc
            bạn nhận sẽ gần giống ảnh, và là chiếc duy nhất có đúng những vỏ sò
            ấy.
          </p>
        </div>
      </section>

      <section
        aria-labelledby='about-values-title'
        className='bg-secondary/30 py-20 md:py-28'
      >
        <div className='container mx-auto px-6'>
          <SectionTitle
            id='about-values-title'
            serif='Điều'
            caps='chúng tôi giữ'
            className='reveal'
          />
          <ul className='mt-14 grid gap-12 md:mt-16 md:grid-cols-3 md:gap-8'>
            {VALUES.map((value, index) => (
              <li
                key={value.title}
                className='flex reveal flex-col gap-5'
                style={{ '--reveal-delay': index * 8 } as React.CSSProperties}
              >
                <ImagePlaceholder
                  label={value.photo}
                  tone='deep'
                  className='aspect-4/5 rounded-lg'
                />
                <h3 className='display-caps text-xl font-semibold'>
                  {value.title}
                </h3>
                <p className='max-w-[40ch] text-sm leading-relaxed text-muted-foreground'>
                  {value.note}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        aria-labelledby='about-making-title'
        className='container mx-auto px-6 py-20 md:py-28'
      >
        <SectionTitle
          id='about-making-title'
          serif='Bốn bước'
          caps='một chiếc đèn'
          stacked
          className='reveal'
        />
        <ol className='mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 md:mt-20 lg:grid-cols-4'>
          {MAKING_STEPS.map((step, index) => (
            <li
              key={step.title}
              className='flex reveal flex-col gap-4 border-t pt-6'
              style={{ '--reveal-delay': index * 6 } as React.CSSProperties}
            >
              <span
                aria-hidden
                className='font-heading text-6xl leading-none italic tabular-nums'
              >
                {index + 1}
              </span>
              <h3 className='display-caps text-xl font-semibold'>
                {step.title}
              </h3>
              <p className='max-w-[38ch] text-sm leading-relaxed text-muted-foreground'>
                {step.note}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section
        aria-labelledby='about-community-title'
        className='container mx-auto grid gap-8 border-t px-6 py-20 md:py-28 lg:grid-cols-12 lg:items-center'
      >
        <div className='flex reveal flex-col items-start gap-6 lg:col-span-6'>
          <p className='label-caps'>Dự án cộng đồng</p>
          <h2 id='about-community-title' className='text-4xl md:text-5xl'>
            Dấu chân rùa
          </h2>
          <p className='max-w-prose text-base leading-relaxed text-muted-foreground'>
            Đèn của chúng tôi bắt đầu từ biển, nên O The o muốn gửi lại cho biển
            một phần. Với mỗi sản phẩm bán ra, cửa hàng dự kiến trích 10.000đ
            chung tay bảo tồn rùa biển Côn Đảo.
          </p>
          <ArrowLink href='/blog/dau-chan-rua'>Đọc về dự án</ArrowLink>
        </div>
        <div className='flex reveal flex-col items-start gap-5 lg:col-span-4 lg:col-start-9'>
          <p className='text-base leading-relaxed text-muted-foreground'>
            Muốn hỏi về mẫu đèn, kích thước hay đặt làm theo yêu cầu?
          </p>
          <CtaLink href='/products'>Xem các mẫu đèn</CtaLink>
          <CtaLink href='/contact' variant='outline'>
            Liên hệ cửa hàng
          </CtaLink>
        </div>
      </section>

      <CommunityBanner />
    </>
  );
}
