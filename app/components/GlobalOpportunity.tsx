import Image from 'next/image'
import { urlFor } from '@/sanity/lib/image'
import type { Landing } from '@/sanity/lib/queries'
import { redButton, ArrowIcon } from './ui'

// Where each thought bubble sits, as a % of the 1919 x 887 Figma frame (laptop and up). The same bubble image is used
// five times; the text comes from the CMS. Bubbles 2 and 4 are drawn bigger and mirrored in the design (tail on the right).
// Bubbles 2 and 5 are exact (Figma panels); 1, 3 and 4 are placed from where their text sits in the design.
// textW is the width of the text box inside the bubble, set so the lines break where they do in the design.
const BUBBLES = [
  { left: '20.68%', top: '7.11%', width: '14.85%', flip: false, textW: '56%' },
  { left: '8.86%', top: '18.71%', width: '16.75%', flip: true, textW: '54%' },
  { left: '20.71%', top: '26.97%', width: '14.85%', flip: false, textW: '68%' },
  { left: '7.24%', top: '37.69%', width: '16.75%', flip: true, textW: '50%' },
  { left: '24.96%', top: '43.85%', width: '14.85%', flip: false, textW: '54%' },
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
      <div className="relative px-6 py-12 xl:min-h-[min(887px,46.2vw)] xl:py-0 xl:pb-[4.7%] xl:pl-[56.9%] xl:pr-[10.4%] xl:pt-[5.57%]">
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

        {/* person (woman with laptop) and books (Germany, Australia, Canada reports).
            Phone / tablet: a band with the two drawings, then one row with the woman and the books overlapping her right side
            (her picture ends in a straight cut, so her bottom edge fades out).
            In the band: the scribble comes out of her head, right under the last thought bubble, and the white arrow goes
            over her head towards the books. The band is as high as it is wide / 4, so it scales with the screen.
            Laptop and up: the wrapper disappears (xl:contents) and each picture is placed on its own. */}
        {(data.personImage || data.booksImage) && (
          <div className={`mx-auto mb-8 max-w-[560px] xl:contents ${data.arrowImage || data.scribbleImage ? '' : '-mt-3'}`}>
            {(data.arrowImage || data.scribbleImage) && (
              <div aria-hidden className="relative aspect-[345/84] w-full xl:hidden">
                {data.scribbleImage && (
                  <Image
                    src={urlFor(data.scribbleImage).width(300).url()}
                    alt=""
                    width={96}
                    height={79}
                    unoptimized
                    className="pointer-events-none absolute bottom-[14%] left-[24%] h-auto w-[15%]"
                  />
                )}
                {data.arrowImage && (
                  <Image
                    src={urlFor(data.arrowImage).width(600).url()}
                    alt=""
                    width={282}
                    height={215}
                    unoptimized
                    className="pointer-events-none absolute bottom-0 left-[40%] h-auto w-[32%] drop-shadow-[0_0_5px_rgba(20,90,190,0.6)]"
                  />
                )}
              </div>
            )}
            <div className="flex items-end justify-center xl:contents">
              {data.personImage && (
                <div className="relative aspect-[744/690] w-[62%] shrink-0 [mask-image:linear-gradient(to_bottom,#000_84%,transparent)] xl:absolute xl:bottom-[1.27%] xl:left-[13.67%] xl:w-[19.29%] xl:[mask-image:none]">
                  <Image
                    src={urlFor(data.personImage).width(1000).url()}
                    alt={data.personAlt ?? ''}
                    fill
                    sizes="(min-width: 1280px) 20vw, (min-width: 640px) 350px, 62vw"
                    className="object-contain object-bottom"
                  />
                </div>
              )}
              {data.booksImage && (
                <div className="relative -ml-[8%] aspect-[403/562] w-[42%] shrink-0 xl:absolute xl:left-[36.09%] xl:top-[30.42%] xl:ml-0 xl:w-[20.9%]">
                  <Image
                    src={urlFor(data.booksImage).width(900).url()}
                    alt={data.booksAlt ?? ''}
                    fill
                    sizes="(min-width: 1280px) 21vw, (min-width: 640px) 240px, 42vw"
                    className="object-contain"
                  />
                </div>
              )}
            </div>
          </div>
        )}

        {/* thought bubbles (laptop and up) */}
        {data.bubbleImage &&
          data.bubbles?.slice(0, BUBBLES.length).map((text, i) => {
            const b = BUBBLES[i]
            return (
              <div
                key={i}
                style={{ left: b.left, top: b.top, width: b.width }}
                className="absolute hidden aspect-[570/380] xl:block"
              >
                <Image
                  src={urlFor(data.bubbleImage!).width(700).url()}
                  alt=""
                  fill
                  sizes="17vw"
                  className={`object-contain ${b.flip ? '-scale-x-100' : ''}`}
                />
                <p
                  style={{ width: b.textW }}
                  className={`absolute top-[46%] -translate-x-1/2 -translate-y-1/2 text-center font-[family-name:var(--font-jakarta)] text-[clamp(11px,0.975vw,18.7px)] font-semibold leading-[1.2] text-black ${
                    b.flip ? 'left-[49.5%]' : 'left-[49%]'
                  }`}
                >
                  {text}
                </p>
              </div>
            )
          })}

        {/* two small drawings from the design (laptop and up), both set in Sanity (Global Opportunity Report Section):
            the white curved arrow pointing to the heading and the scribble next to the last thought bubble.
            Percentages are of the 1919 x 887 Figma frame.
            Scribble: 96 x 79 at 412, 445.
            Arrow: Figma has it 253.06 x 126.53, turned 22.88deg clockwise, at 727, 53 (that is the outline of the turned picture:
            282.33 x 214.97). The picture exported from Figma already has the turn in it, so it is shown straight in that outline. */}
        {data.arrowImage && (
          <Image
            src={urlFor(data.arrowImage).width(600).url()}
            alt=""
            aria-hidden
            width={282}
            height={215}
            unoptimized
            className="pointer-events-none absolute hidden h-auto xl:left-[37.88%] xl:top-[5.98%] xl:block xl:w-[14.71%]"
          />
        )}
        {data.scribbleImage && (
          <Image
            src={urlFor(data.scribbleImage).width(300).url()}
            alt=""
            aria-hidden
            width={96}
            height={79}
            unoptimized
            className="pointer-events-none absolute hidden h-auto xl:left-[21.47%] xl:top-[50.17%] xl:block xl:w-[5%]"
          />
        )}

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
          <a href="#enquiry-form" className={`${redButton} mt-8 h-auto! min-h-[59px] max-w-full whitespace-normal! px-6! py-2 text-center text-[16px]! sm:whitespace-nowrap! sm:px-[39px]! sm:text-[18px]! xl:mt-[2.4vw]`}>
            {data.buttonLabel ?? 'Discover Global Opportunities'}
            <ArrowIcon />
          </a>
        </div>
      </div>
      </div>
    </section>
  )
}