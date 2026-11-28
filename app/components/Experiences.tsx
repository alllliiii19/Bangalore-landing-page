import Image from 'next/image'
import { urlFor } from '@/sanity/lib/image'
import type { Landing } from '@/sanity/lib/queries'

const Star = ({ on }: { on: boolean }) => (
  <svg aria-hidden viewBox="0 0 24 24" width="14" height="14" fill={on ? '#f5b301' : '#e5e7eb'}>
    <path d="M12 2l3 6.9 7.5.7-5.7 5 1.7 7.3L12 18l-6.5 3.9 1.7-7.3-5.7-5 7.5-.7z" />
  </svg>
)

// Reviews scroll sideways (swipe on phones, scrollbar / shift + wheel / trackpad on laptops) and snap to each card.
// Plain CSS, so this stays a server component.
export default function Experiences({ data }: { data?: Landing['experiences'] }) {
  if (!data) return null
  return (
    <section className="bg-white py-12 lg:py-16">
      <div className="mx-auto w-full max-w-[1578px] px-6">
        <div className="lg:grid lg:grid-cols-[434px_minmax(0,1fr)] lg:items-center lg:gap-7">
          <div>
            <h2 className="font-[family-name:var(--font-dm-sans)] text-[30px] font-semibold leading-[1.1] text-[#222222] lg:text-[48px]">
              {data.heading}
            </h2>
            {data.description && (
              <p className="mt-4 max-w-[420px] font-[family-name:var(--font-jakarta)] text-[18px] font-medium leading-6 text-[#5B667F]">
                {data.description}
              </p>
            )}
          </div>

          <div
            className="mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-4 [scrollbar-color:#cbd5e1_transparent] [scrollbar-width:thin] lg:mt-0"
            tabIndex={0}
            aria-label="Customer experiences, scroll sideways"
          >
            {data.reviews?.map((r) => (
              <article
                key={r._key}
                className="w-[290px] shrink-0 snap-start rounded-[20px] border-[1.26px] border-[#cbdffe] bg-white p-6 text-center sm:w-[320px] lg:min-h-[415px] lg:w-[323px]"
              >
                {r.photo && (
                  <Image
                    src={urlFor(r.photo).width(160).height(160).fit('crop').url()}
                    alt={r.photoAlt ?? ''}
                    width={80}
                    height={80}
                    className="mx-auto h-20 w-20 rounded-full object-cover"
                  />
                )}
                <h3 className="mt-4 font-[family-name:var(--font-jakarta)] text-[20px] font-semibold leading-6 text-black">
                  {r.name}
                </h3>
                {r.subtitle && (
                  <p className="mt-1 font-[family-name:var(--font-jakarta)] text-[17px] font-semibold leading-6 text-[#0a7aff]">
                    {r.subtitle}
                  </p>
                )}
                <div aria-hidden className="my-4 border-t border-slate-200" />
                <div className="flex justify-center gap-[3px]" role="img" aria-label={`${r.rating ?? 4} out of 5 stars`}>
                  {[1, 2, 3, 4, 5].map((n) => <Star key={n} on={n <= (r.rating ?? 4)} />)}
                </div>
                {r.text && (
                  <p className="mt-4 font-[family-name:var(--font-jakarta)] text-[18px] font-medium leading-[27px] text-[#5B667F]">
                    {r.text}
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}