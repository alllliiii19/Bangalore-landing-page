import type { Landing } from '@/sanity/lib/queries'

const Chevron = () => (
  <svg aria-hidden viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m6 9 6 6 6-6" />
  </svg>
)

// Accordion built with the browser's own <details> element: opens and closes with no JavaScript,
// so this stays a server component.
export default function Faq({ data }: { data?: Landing['faq'] }) {
  if (!data) return null
  return (
    <section className="bg-white py-12 lg:pb-[72px] lg:pt-[72px]">
      {/* Figma: 1216px wide list, 43px under the heading, rows 76.6px tall with 14px between them */}
      <div className="mx-auto w-full max-w-[1264px] px-6">
        {/* Figma: block 108 tall = "Have Question?" 36/40 (#8C8C8C) + 4 gap + 64px box holding "Ask Us!" 48/48 (#992A37), DM Sans SemiBold */}
        <h2 className="mx-auto flex max-w-[674px] flex-col gap-1 text-center font-[family-name:var(--font-dm-sans)] font-semibold">
          <span className="block text-[28px] leading-[34px] text-[#8C8C8C] lg:text-[36px] lg:leading-[40px]">{data.heading}</span>
          {data.highlight && (
            <span className="block text-[34px] leading-[40px] text-[#992A37] lg:h-16 lg:text-[48px] lg:leading-[48px]">{data.highlight}</span>
          )}
        </h2>

        <div className="mt-8 space-y-3 lg:mt-[43px] lg:space-y-[14px]">
          {data.items?.map((item) => (
            <details
              key={item._key}
              className="group rounded-[10px] border-t-[0.8px] border-[#E2E8F0] bg-white shadow-[0_12.67px_16.9px_-7.61px_rgba(149,149,149,0.25)]"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 font-[family-name:var(--font-dm-sans)] text-[16px] font-semibold leading-6 text-[#222222] marker:content-none lg:min-h-[75.6px] lg:py-3 lg:pl-6 lg:pr-[90px] lg:text-[18px] lg:leading-[27px] [&::-webkit-details-marker]:hidden">
                <span>{item.question}</span>
                <span className="shrink-0 text-slate-500 transition-transform duration-200 group-open:rotate-180">
                  <Chevron />
                </span>
              </summary>
              {item.answer && (
                <p className="px-5 pb-6 font-[family-name:var(--font-jakarta)] text-[15px] font-medium leading-[1.65] text-[#5B667F] lg:pl-6 lg:pr-[90px] lg:text-[16px]">
                  {item.answer}
                </p>
              )}
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}