import {
  BubbleChatIcon,
  Call02Icon,
  Clock01Icon,
  Facebook01Icon,
  InstagramIcon,
  Location01Icon,
  Mail01Icon,
} from '@hugeicons/core-free-icons';
import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react';
import type { Metadata } from 'next';

import { SectionTitle } from '@/components/section-title';
import { STORE_INFO, telHref, zaloHref } from '@/constants/store';
import { ContactForm } from '@/features/contact/components/contact-form';

export const metadata: Metadata = {
  title: 'Liên hệ',
  description:
    'Nhắn cho O THE o để được tư vấn chọn đèn NOOK, MUSE hay AURA, cách dùng tinh dầu hoặc chọn quà tặng.',
};

type InfoItem = {
  icon: IconSvgElement;
  label: string;
  value: string;
  href?: string;
};

const TOPICS = [
  'Chọn NOOK, MUSE hay AURA cho góc sống của bạn',
  'Cách dùng tinh dầu với đá khuếch tán',
  'Chọn đèn làm quà tặng',
  'Đơn hàng và giao hàng',
];

const linkClass =
  'underline-offset-4 outline-none hover:underline focus-visible:underline';

function infoItems(): InfoItem[] {
  const { address, phone, zalo, email, hours, facebook, instagram } =
    STORE_INFO;
  const items: (InfoItem | false)[] = [
    !!address && { icon: Location01Icon, label: 'Địa chỉ', value: address },
    !!phone && {
      icon: Call02Icon,
      label: 'Điện thoại',
      value: phone,
      href: telHref(phone),
    },
    !!zalo && {
      icon: BubbleChatIcon,
      label: 'Zalo',
      value: zalo,
      href: zaloHref(zalo),
    },
    !!email && {
      icon: Mail01Icon,
      label: 'Email',
      value: email,
      href: `mailto:${email}`,
    },
    !!hours && { icon: Clock01Icon, label: 'Giờ làm việc', value: hours },
    !!facebook && {
      icon: Facebook01Icon,
      label: 'Facebook',
      value: 'Nhắn tin qua Facebook',
      href: facebook,
    },
    !!instagram && {
      icon: InstagramIcon,
      label: 'Instagram',
      value: 'Xem ảnh đèn trên Instagram',
      href: instagram,
    },
  ];
  return items.filter((item): item is InfoItem => !!item);
}

export default function ContactPage() {
  const items = infoItems();

  return (
    <div className='container mx-auto px-6 py-16 md:py-24'>
      <header className='grid gap-6 md:grid-cols-12 md:items-end'>
        <SectionTitle
          as='h1'
          serif='Liên hệ'
          caps='với O THE o'
          stacked
          className='md:col-span-6'
        />
        <p className='max-w-prose text-base leading-relaxed text-muted-foreground md:col-span-5 md:col-start-8'>
          Mỗi chiếc đèn làm tay nên đôi khi bạn cần hỏi thêm trước khi chọn. Để
          lại lời nhắn, cửa hàng sẽ trả lời qua email.
        </p>
      </header>

      <div className='mt-14 grid gap-14 md:mt-20 lg:grid-cols-12 lg:gap-10'>
        <aside className='flex flex-col gap-12 lg:col-span-4'>
          {items.length > 0 ? (
            <dl className='flex flex-col divide-y border-y'>
              {items.map((item) => (
                <div key={item.label} className='flex gap-4 py-5'>
                  <span className='flex size-10 shrink-0 items-center justify-center rounded-sm bg-secondary'>
                    <HugeiconsIcon
                      icon={item.icon}
                      size={18}
                      strokeWidth={1.5}
                      aria-hidden
                    />
                  </span>
                  <div className='flex min-w-0 flex-col gap-1'>
                    <dt className='label-caps text-muted-foreground'>
                      {item.label}
                    </dt>
                    <dd className='text-[15px] break-words'>
                      {item.href ? (
                        <a
                          href={item.href}
                          className={linkClass}
                          {...(item.href.startsWith('http') && {
                            target: '_blank',
                            rel: 'noopener noreferrer',
                          })}
                        >
                          {item.value}
                        </a>
                      ) : (
                        item.value
                      )}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          ) : (
            <p className='border-y py-5 text-sm leading-relaxed text-muted-foreground'>
              Thông tin địa chỉ và số điện thoại đang được cập nhật. Bạn có thể
              gửi tin nhắn qua form bên cạnh.
            </p>
          )}

          <div className='flex flex-col gap-4'>
            <h2 className='label-caps'>Bạn có thể hỏi về</h2>
            <ul className='flex flex-col gap-3 text-sm text-muted-foreground'>
              {TOPICS.map((topic) => (
                <li key={topic} className='flex gap-3'>
                  <span
                    aria-hidden
                    className='mt-2 size-1 shrink-0 rounded-full bg-foreground/40'
                  />
                  {topic}
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <section
          aria-labelledby='contact-form-title'
          className='lg:col-span-7 lg:col-start-6'
        >
          <h2 id='contact-form-title' className='text-3xl md:text-4xl'>
            Gửi lời nhắn
          </h2>
          <p className='mt-2 mb-8 text-sm text-muted-foreground'>
            Ô có dấu <span className='text-destructive'>*</span> là bắt buộc.
          </p>
          <ContactForm />
        </section>
      </div>
    </div>
  );
}
