import Image from 'next/image'
import { urlFor } from '@/sanity/lib/image'
import type { Landing } from '@/sanity/lib/queries'
import CountryCard from './CountryCard'
import { redButton, ArrowIcon } from './ui'

export default function PermanentResidency({ data }: { data?: Landing['permanentResidency'] }) {
  if (!data) return null
  const b = data.banner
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
          <div className="relative mt-20 rounded-[20px] bg-[linear-gradient(90deg,#023a7c_0%,#04498f_50%,#0a55a0_100%)] text-white lg:mt-14">
            {/* decorative layers, clipped to the rounded corners */}
            <div aria-hidden className="absolute inset-0 overflow-hidden rounded-[20px]">
              {b.backgroundImage && (
                <Image
                  src={urlFor(b.backgroundImage).width(1800).auto('format').url()}
                  alt=""
                  fill
                  sizes="1530px"
                  className="object-cover opacity-30"
                />
              )}
              <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.10)_1px,transparent_1.4px)] [background-size:10px_10px]" />
            </div>

            {/* passport + tickets: rotated 28deg like the design, sticks out above the banner */}
            {b.image && (
              <div className="relative mx-auto h-[130px] w-[240px] lg:absolute lg:left-[150px] lg:top-[41px] lg:mx-0 lg:h-0 lg:w-0 xl:left-[184px]">
                <div className="absolute -top-12 left-0 h-[190px] w-full rotate-[28deg] lg:-left-[121px] lg:-top-[112px] lg:h-[224px] lg:w-[243px]">
                  <Image
                    src={urlFor(b.image).width(700).url()}
                    alt={b.imageAlt ?? ''}
                    fill
                    sizes="243px"
                    className="object-contain"
                  />
                </div>
              </div>
            )}

            {/* divider line (laptop only) */}
            <div aria-hidden className="absolute top-1/2 hidden h-[110px] w-px -translate-y-1/2 bg-white lg:left-[300px] lg:block xl:left-[407px]" />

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