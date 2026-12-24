import { Reveal } from './Reveal';

export function SectionHeader({ eyebrow, title, description, align = 'left' }) {
  const alignmentClasses = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <Reveal className={`max-w-2xl mb-12 ${alignmentClasses}`}>
      <div
        className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1E293B]/80 border border-[#38BDF8]/20 text-xs font-medium tracking-wider uppercase text-[#38BDF8] mb-3 ${
          align === 'center' ? 'justify-center' : ''
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF77]" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC]">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-base sm:text-lg text-[#94A3B8] leading-relaxed">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
