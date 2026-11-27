import Image from 'next/image'
import { urlFor } from '@/sanity/lib/image'
import type { Landing } from '@/sanity/lib/queries'

const Arrow = () => (
  <svg aria-hidden viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

// Same 1400px container as the other sections. Cards wrap 4 per row on laptop and the
// last row is centred (4 + 3 for seven cards), 2 per row on tablets, 1 on phones.
export default function Services({ data }: { data?: Landing['services'] }) {
  if (!data) return null
  return (
    <section className="bg-white py-14 lg:py-20">
      <div className="mx-auto w-full max-w-[1400px] px-6">
        <div className="mx-auto max-w-[840px] text-center">
          <h2 className="font-[family-name:var(--font-dm-sans)] text-[32px] font-semibold leading-[1.1] text-[#1c1c22] lg:text-[48px]">
            {data.heading}
          </h2>
          {data.description && (
            <p className="mx-auto mt-5 max-w-[700px] font-[family-name:var(--font-jakarta)] text-[18px] font-medium leading-6 text-[#5a6577]">
              {data.description}
            </p>
          )}
          {/* Scrolls to the enquiry form on every screen size */}
          <a
            href="#enquiry-form"
            className="mt-8 inline-flex h-[54px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#f0002f] to-[#d60027] px-8 text-[17px] font-semibold text-white shadow-md"
          >
            {data.buttonLabel ?? 'Book Your Consultation'}
            <Arrow />
          </a>
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-5">
          {data.cards?.map((card, i) => (
            <article
              key={card._key}
              className="relative w-full rounded-[14px] bg-white p-6 shadow-[0_4px_20px_rgba(20,40,80,0.08)] sm:w-[calc((100%-20px)/2)] lg:w-[calc((100%-60px)/4)]"
            >
              <span className="absolute right-5 top-5 font-[family-name:var(--font-jakarta)] text-[14px] text-slate-400">
                {card.number || String(i + 1).padStart(2, '0')}
              </span>
              {card.icon && (
                <Image
                  src={urlFor(card.icon).width(112).url()}
                  alt={card.iconAlt ?? ''}
                  width={56}
                  height={56}
                  unoptimized
                  className="h-14 w-14 object-contain"
                />
              )}
              <h3 className="mt-4 font-[family-name:var(--font-dm-sans)] text-[20px] font-semibold leading-6 text-[#1c1c22]">
                {card.title}
              </h3>
              {card.description && (
                <p className="mt-2 font-[family-name:var(--font-jakarta)] text-[16px] font-medium leading-[22px] text-[#5a6577]">
                  {card.description}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}