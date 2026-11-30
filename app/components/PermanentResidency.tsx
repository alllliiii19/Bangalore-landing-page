import Image from 'next/image'
import { urlFor } from '@/sanity/lib/image'
import type { Landing } from '@/sanity/lib/queries'
import CountryCard from './CountryCard'
import { redButton, ArrowIcon } from './ui'

// Figma shows the dots at image 46% x layer 40% = 18.4%. A PNG exported from Figma already has that fade in it, so it is shown as is (1).
// If you upload the original, un-faded dots picture instead, change this to 0.184.
const DOTS_OPACITY = 1
// Where each copy of the dots picture starts, in px from the left of the banner. The first (-132) is from Figma; the others
// (one picture further each time, 623px wide) are an estimate until the second dots layer's numbers are known.
const DOTS_LEFTS = [-132, 491, 1114]

// The passport picture uploaded in Sanity is the one exported from Figma, so the 28.09deg tilt is already inside the file:
// it is shown straight, in the 319.27 x 311.48 outline the tilted picture has in Figma (centre 222.4px from the left, 84.25px from the top).
// If you ever upload the original un-tilted picture instead, set this to false: it is then turned -28.09deg in a 242.56 x 223.61 box.
const PASSPORT_TILT_IS_IN_THE_FILE = true
const passportBox = PASSPORT_TILT_IS_IN_THE_FILE
  ? 'absolute -top-12 left-0 h-[190px] w-full lg:-left-[159.64px] lg:-top-[155.74px] lg:h-[311.48px] lg:w-[319.27px]'
  : 'absolute -top-12 left-0 h-[190px] w-full -rotate-[28.09deg] lg:-left-[121.28px] lg:-top-[111.8px] lg:h-[223.61px] lg:w-[242.56px]'
const passportFit = PASSPORT_TILT_IS_IN_THE_FILE ? 'object-contain' : 'object-contain lg:object-cover'

export default function PermanentResidency({ data }: { data?: Landing['permanentResidency'] }) {
  if (!data) return null
  const b = data.banner
  const dotsSrc = b?.backgroundImage ? urlFor(b.backgroundImage).width(1400).auto('format').url() : null
  return (
    <section className="bg-white py-12 lg:py-16">
      <div className="mx-auto w-full max-w-[1578px] px-6">
        <div className="mx-auto max-w-[960px] text-center">
          <h2 className="font-[family-name:var(--font-dm-sans)] text-[30px] font-semibold leading-[1.1] text-[#222222] lg:text-[43px]">
            {data.heading}
          </h2>
          {data.description && (
            <p className="mx-auto mt-4 max-w-[780px] font-[family-name:var(--font-jakarta)] text-[18px] font-medium leading-6 text-[#5B667F]">
              {data.description}
            </p>
          )}
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {data.cards?.map((card) => <CountryCard key={card._key} card={card} />)}
        </div>

        {b && (
          <div className="relative mt-20 rounded-[20px] bg-[linear-gradient(90deg,#003460_0%,#004481_54%,#0051A0_100%)] text-white lg:mt-14">
            {/* decorative layers, clipped to the rounded corners */}
            <div aria-hidden className="absolute inset-0 overflow-hidden rounded-[20px]">
              {/* gradient glow behind the passport (Figma "Group 2113": 276 wide at 19px from the left, layer blur 52.5 = CSS blur 26.25px).
                  Static design image: save your Figma export as public/images/banner-glow.png (2x, already cropped to the banner height). */}
              <Image
                src="/images/banner-glow.png"
                alt=""
                width={276}
                height={236}
                quality={90}
                className="absolute hidden h-[236px] w-[276px] max-w-none blur-[26.25px] lg:-left-[15px] lg:top-0 lg:block xl:left-[19px]"
              />
              {/* dotted world map. Figma's first picture is 623 x 280 at -132, -18; it is repeated to the right so the dots
                  cover the whole blue banner up to the button (the repeat positions are an estimate, see DOTS_LEFTS). */}
              {dotsSrc && (
                <>
                  {/* phones: one picture over the whole banner */}
                  <div className="absolute inset-0 lg:hidden" style={{ opacity: DOTS_OPACITY }}>
                    <Image src={dotsSrc} alt="" fill sizes="100vw" className="object-cover" />
                  </div>
                  {DOTS_LEFTS.map((left) => (
                    <div key={left} className="absolute hidden h-[280px] w-[623px] lg:block" style={{ left, top: -18, opacity: DOTS_OPACITY }}>
                      <Image src={dotsSrc} alt="" fill sizes="623px" className="object-cover" />
                    </div>
                  ))}
                </>
              )}
            </div>

            {/* passport + tickets: sticks out above the banner (see PASSPORT_TILT_IS_IN_THE_FILE at the top) */}
            {b.image && (
              <div className="relative mx-auto h-[130px] w-[240px] lg:absolute lg:left-[188.4px] lg:top-[84.25px] lg:mx-0 lg:h-0 lg:w-0 xl:left-[222.4px]">
                <div className={passportBox}>
                  <Image
                    src={urlFor(b.image).width(700).url()}
                    alt={b.imageAlt ?? ''}
                    fill
                    sizes="243px"
                    className={passportFit}
                  />
                </div>
              </div>
            )}

            {/* divider line (laptop only) */}
            <div aria-hidden className="absolute top-1/2 hidden h-[112px] w-px -translate-y-1/2 bg-white lg:left-[299px] lg:block xl:left-[406px]" />

            <div className="relative flex flex-col items-center gap-6 px-6 pb-8 pt-5 text-center lg:min-h-[236px] lg:flex-row lg:justify-between lg:gap-8 lg:py-8 lg:pl-[300px] lg:pr-8 lg:text-left xl:pl-[407px]">
              <div className="lg:max-w-[504px] lg:flex-1 lg:pl-[60px] xl:pl-[85px]">
                {b.heading && (
                  <h3 className="font-[family-name:var(--font-jakarta)] text-[28px] font-bold leading-[1.25] lg:text-[37px] lg:leading-[46px]">
                    {b.heading}
                  </h3>
                )}
                {b.description && (
                  <p className="mt-3 font-[family-name:var(--font-dm-sans)] text-[17px] font-medium leading-6 text-white/70 lg:text-[21px] lg:leading-[25px]">
                    {b.description}
                  </p>
                )}
              </div>
              {/* scrolls to the enquiry form, like the other Book buttons */}
              <a
                href="#enquiry-form"
                className={`${redButton} shrink-0`}
              >
                {b.buttonLabel ?? 'Check Your Eligibility'}
                <ArrowIcon />
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}