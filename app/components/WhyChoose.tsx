import Image from 'next/image'
import { urlFor } from '@/sanity/lib/image'
import type { Landing } from '@/sanity/lib/queries'

// Six cards fill two columns (left to right, row by row), the big picture takes the third column on laptop.
export default function WhyChoose({ data }: { data?: Landing['whyChoose'] }) {
  if (!data) return null
  return (
    <section className="bg-white py-12 lg:py-16">
      <div className="mx-auto w-full max-w-[1578px] px-6">
        <div className="mx-auto max-w-[780px] text-center">
          <h2 className="font-[family-name:var(--font-dm-sans)] text-[30px] font-semibold leading-[1.1] text-[#222222] lg:text-[48px]">
            {data.heading}
          </h2>
          {data.description && (
            <p className="mx-auto mt-4 max-w-[765px] font-[family-name:var(--font-jakarta)] text-[18px] font-medium leading-6 text-[#5B667F]">
              {data.description}
            </p>
          )}
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-[441fr_441fr_615fr] lg:gap-4">
          {data.cards?.map((card, i) => (
            <article
              key={card._key}
              className="relative flex flex-col rounded-2xl border-t-[0.8px] border-[#f5f5f5] bg-white p-6 shadow-[0_4px_24px_rgba(20,40,80,0.10)] lg:min-h-[221px]"
            >
              <span className="absolute right-6 top-6 font-[family-name:var(--font-jakarta)] text-[14px] text-slate-400">
                {card.number || String(i + 1).padStart(2, '0')}
              </span>
              {card.icon && (
                <Image
                  src={urlFor(card.icon).width(96).url()}
                  alt={card.iconAlt ?? ''}
                  width={44}
                  height={40}
                  unoptimized
                  className="h-10 w-11 object-contain object-left"
                />
              )}
              <h3 className="mt-4 font-[family-name:var(--font-jakarta)] text-[20px] font-semibold leading-6 text-black">
                {card.title}
              </h3>
              {card.description && (
                <p className="mt-2 font-[family-name:var(--font-jakarta)] text-[16px] font-medium leading-[22px] text-[#5B667F]">
                  {card.description}
                </p>
              )}
            </article>
          ))}

          {data.image && (
            <div className="relative h-[320px] overflow-hidden rounded-2xl sm:col-span-2 lg:col-span-1 lg:col-start-3 lg:row-span-3 lg:row-start-1 lg:h-auto">
              <Image
                src={urlFor(data.image).width(1200).auto('format').url()}
                alt={data.imageAlt ?? ''}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}