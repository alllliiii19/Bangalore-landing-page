import Image from 'next/image'
import { urlFor } from '@/sanity/lib/image'
import type { Landing } from '@/sanity/lib/queries'

// Same 1400px container as the navbar and hero: text on the left, photo group on the right.
// The panel, red block and pink strip belong to the photo group, so they scale together
// and never leave the container. Percentages come from the Figma prototype (724 x 487 group, 16deg slant).
export default function Trusted({ data }: { data?: Landing['trustedImmigration'] }) {
  if (!data) return null
  return (
    <section className="overflow-hidden bg-white py-14 xl:py-[70px]">
      <div className="mx-auto grid w-full max-w-[1400px] items-center gap-12 px-6 xl:grid-cols-[1fr_1.1fr] xl:gap-x-12">
        {/* Left: text */}
        <div>
          <h2 className="font-[family-name:var(--font-dm-sans)] text-[32px] font-semibold leading-[1.1] text-[#1c1c22] xl:text-[40px]">
            {data.heading}
          </h2>
          <div className="mt-7 space-y-6 font-[family-name:var(--font-jakarta)] text-[18px] font-medium leading-6 text-[#5a6577]">
            {data.paragraphs?.map((p, i) => <p key={i}>{p}</p>)}
          </div>
        </div>

        {/* Right: photo group */}
        <div className="relative xl:aspect-[724/487]">
          {/* Pale panel with thin red outline */}
          <div aria-hidden className="absolute left-[9.6%] right-[9.6%] top-0 hidden h-full -skew-x-[16deg] rounded-[44px] border border-[#d9485f]/60 bg-[#eef5fd] xl:block" />
          {/* Red block peeking out behind the photo, top right */}
          <div aria-hidden className="absolute left-[49.5%] top-[7.6%] hidden h-[33.9%] w-[42.1%] -skew-x-[16deg] rounded-[36px] bg-[#dc0000] xl:block" />
          {/* Pink strip under the photo */}
          <div aria-hidden className="absolute left-[30.5%] top-[83%] hidden h-[8.5%] w-[38.5%] -skew-x-[16deg] rounded-b-[24px] bg-[#f0e0e6] xl:block" />

          {data.image && (
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl xl:absolute xl:left-[14.6%] xl:top-[14.8%] xl:aspect-auto xl:h-[69.8%] xl:w-[70.1%] xl:-skew-x-[16deg] xl:rounded-[36px] xl:border-2 xl:border-white xl:shadow-[0_10px_30px_rgba(30,80,140,0.12)]">
              <div className="absolute inset-0 xl:-inset-x-[15%] xl:skew-x-[16deg]">
                <Image
                  src={urlFor(data.image).width(1400).auto('format').url()}
                  alt={data.imageAlt ?? ''}
                  fill
                  sizes="(min-width:1280px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}