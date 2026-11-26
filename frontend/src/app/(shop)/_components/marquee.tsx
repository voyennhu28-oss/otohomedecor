type MarqueeProps = {
  items: string[];
};

export function Marquee({ items }: MarqueeProps) {
  const row = (hidden: boolean) => (
    <ul
      aria-hidden={hidden || undefined}
      className='flex shrink-0 items-center'
    >
      {items.map((item) => (
        <li key={item} className='flex items-center'>
          <span className='px-8 font-heading text-4xl whitespace-nowrap italic md:text-5xl'>
            {item}
          </span>
          <span
            aria-hidden
            className='size-3 rounded-full border-2 border-current'
          />
        </li>
      ))}
    </ul>
  );

  return (
    <div className='overflow-hidden border-y py-4 md:py-5'>
      <div className='flex w-max animate-marquee motion-reduce:animate-none'>
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
