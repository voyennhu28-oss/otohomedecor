import Image from 'next/image';

export function CommunityBanner() {
  return (
    <section aria-label='Dự án cộng đồng Dấu chân rùa' className='py-16'>
      <div className='container mx-auto px-6'>
        <Image
          src='/images/otheo_conrua.png'
          alt='Dự án cộng đồng Dấu chân rùa: chung tay bảo tồn rùa biển Côn Đảo. Dự kiến trích 10.000đ mỗi sản phẩm cho hành trình bảo tồn rùa biển.'
          width={1920}
          height={1080}
          sizes='(min-width: 1536px) 1488px, (min-width: 1280px) 1232px, 100vw'
          className='h-auto w-full rounded-lg'
        />
      </div>
    </section>
  );
}
