type CraftStep = { title: string; note: string };

export function CraftSteps({ steps }: { steps: readonly CraftStep[] }) {
  return (
    <ol className='mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 md:mt-20 lg:grid-cols-4'>
      {steps.map((step, index) => (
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
          <h3 className='display-caps text-xl leading-snug'>{step.title}</h3>
          <p className='max-w-[38ch] text-sm leading-relaxed text-muted-foreground'>
            {step.note}
          </p>
        </li>
      ))}
    </ol>
  );
}
