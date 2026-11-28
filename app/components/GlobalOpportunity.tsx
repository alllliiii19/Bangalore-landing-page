import Image from 'next/image'
import { urlFor } from '@/sanity/lib/image'
import type { Landing } from '@/sanity/lib/queries'
import { redButton, ArrowIcon } from './ui'

// Where each thought bubble sits, as a % of the section (measured from the 1920 x 885 Figma frame).
// The same bubble image is repeated five times; the text comes from the CMS.
const BUBBLES = [
  { left: '28%', top: '17.2%' },
  { left: '17.3%', top: '30%' },
  { left: '28.1%', top: '37.2%' },
  { left: '15.6%', top: '49.1%' },
  { left: '32.4%', top: '54.1%' },
]

const DotIcon = () => (
  <svg aria-hidden viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#e11d2e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="4" width="16" height="16" rx="3" />
    <path d="M8 12l3 3 5-6" />
  </svg>
)

// From xl (1280px) up it is laid out like the Figma frame and scales with the screen width (text has a minimum size
// so it stays readable). Below xl it stacks: bubbles, person, books, then text.
export default function GlobalOpportunity({ data }: { data?: Landing['globalOpportunity'] }) {
  if (!data) return null
  return (
    <section className="w-full bg-[#dcefff]">
      {/* Outer box fixes the width at 1920px max: percentage padding is measured from the parent's width,
          so it must sit one level below the box that has the max width (otherwise very wide screens break it). */}
      <div className="mx-auto max-w-[1920px]">
      <div className="relative px-6 py-12 xl:min-h-[min(885px,46.09vw)] xl:py-0 xl:pb-[4.7%] xl:pl-[57.2%] xl:pr-[10.1%] xl:pt-[6.15%]">
        {data.backgroundImage && (
          <div aria-hidden className="absolute inset-0 overflow-hidden">
            <Image
              src={urlFor(data.backgroundImage).width(2400).auto('format').url()}
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-left-bottom opacity-40 xl:opacity-100"
            />
          </div>
        )}

        {/* thought bubbles: staggered rows on phone / tablet */}
        {data.bubbleImage && data.bubbles && data.bubbles.length > 0 && (
          <div className="relative mb-4 flex flex-wrap justify-center gap-x-1 gap-y-1 xl:hidden">
            {data.bubbles.slice(0, BUBBLES.length).map((text, i) => (
              <div
                key={i}
                className={`relative aspect-[570/380] w-[47%] max-w-[230px] ${i % 2 === 1 ? 'translate-y-3' : ''}`}
              >
                <Image
                  src={urlFor(data.bubbleImage!).width(600).url()}
                  alt=""
                  fill
                  sizes="(min-width: 640px) 230px, 47vw"
                  className="object-contain"
                />
                <p className="absolute left-[49%] top-[46%] w-[62%] -translate-x-1/2 -translate-y-1/2 text-center font-[family-name:var(--font-jakarta)] text-[12px] font-semibold leading-[1.2] text-black sm:text-[14px]">
                  {text}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* person (woman with laptop) */}
        {data.personImage && (
          <div className="relative mx-auto mb-6 h-[280px] w-[302px] xl:absolute xl:bottom-[8.5%] xl:left-[17%] xl:mx-0 xl:mb-0 xl:h-auto xl:w-[19%] xl:aspect-[744/690]">
            <Image
              src={urlFor(data.personImage).width(1000).url()}
              alt={data.personAlt ?? ''}
              fill
              sizes="(min-width: 1280px) 19vw, 302px"
              className="object-contain object-bottom"
            />
          </div>
        )}

        {/* books (Germany, Australia, Canada reports) */}
        {data.booksImage && (
          <div className="relative mx-auto mb-8 h-[300px] w-[215px] xl:absolute xl:left-[36.25%] xl:top-[30.7%] xl:mx-0 xl:mb-0 xl:h-auto xl:w-[21%] xl:aspect-[403/562]">
            <Image
              src={urlFor(data.booksImage).width(900).url()}
              alt={data.booksAlt ?? ''}
              fill
              sizes="(min-width: 1280px) 21vw, 215px"
              className="object-contain"
            />
          </div>
        )}

        {/* thought bubbles (laptop and up) */}
        {data.bubbleImage &&
          data.bubbles?.slice(0, BUBBLES.length).map((text, i) => (
            <div
              key={i}
              style={{ left: BUBBLES[i].left, top: BUBBLES[i].top }}
              className="absolute hidden aspect-[570/380] w-[16.5%] -translate-x-[49%] -translate-y-[46%] xl:block"
            >
              <Image
                src={urlFor(data.bubbleImage!).width(600).url()}
                alt=""
                fill
                sizes="17vw"
                className="object-contain"
              />
              <p className="absolute left-[49%] top-[46%] w-[58%] -translate-x-1/2 -translate-y-1/2 text-center font-[family-name:var(--font-jakarta)] text-[clamp(11px,0.975vw,18.7px)] font-semibold leading-[1.2] text-black">
                {text}
              </p>
            </div>
          ))}

        {/* text column */}
        <div className="relative">
          <h2 className="font-[family-name:var(--font-dm-sans)] text-[clamp(30px,2.4vw,46px)] font-semibold leading-[1.37] text-[#222222]">
            {data.heading}
            {data.highlight && (
              <span className="block text-[0.98em] leading-[1.16] text-[#C62828]">{data.highlight}</span>
            )}
          </h2>
          <div aria-hidden className="my-5 h-px w-[35%] bg-slate-400/70 xl:my-[1.1vw]" />
          {data.description && (
            <p className="font-[family-name:var(--font-jakarta)] text-[clamp(15px,0.9375vw,18px)] font-medium leading-[1.4] text-[#5B667F]">
              {data.description}
            </p>
          )}
          {data.items && data.items.length > 0 && (
            <ul className="mt-5 grid grid-cols-1 gap-x-4 gap-y-3 sm:grid-cols-[43%_1fr] xl:mt-[1.4vw] xl:gap-y-[1vw]">
              {data.items.map((item) => (
                <li key={item._key} className="flex items-center gap-3.5">
                  {item.icon ? (
                    <Image
                      src={urlFor(item.icon).width(60).url()}
                      alt={item.iconAlt ?? ''}
                      width={22}
                      height={22}
                      unoptimized
                      className="h-[22px] w-[22px] shrink-0 object-contain"
                    />
                  ) : (
                    <DotIcon />
                  )}
                  <span className="font-[family-name:var(--font-jakarta)] text-[clamp(14px,0.833vw,16px)] font-semibold text-black">
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>
          )}
          {/* scrolls to the enquiry form, like the other CTA buttons */}
          <a href="#enquiry-form" className={`${redButton} mt-8 xl:mt-[2.4vw]`}>
            {data.buttonLabel ?? 'Discover Global Opportunities'}
            <ArrowIcon />
          </a>
        </div>
      </div>
      </div>
    </section>
  )
}