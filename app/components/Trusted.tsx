import Image from 'next/image'
import { urlFor } from '@/sanity/lib/image'
import type { Landing } from '@/sanity/lib/queries'

// Figma (1920 frame): text starts at x=195 and is ~650px wide; the photo group (Rectangle 45) is
// 1046 x 686 and starts at x=881, running to the right edge of the page (1927, clipped by 7px).
// Everything is a percentage of the 1920 frame, so it scales down with the screen.
// The panel, red block and pink strip belong to the photo group and scale together (16deg slant).
export default function Trusted({ data }: { data?: Landing['trustedImmigration'] }) {
  if (!data) return null
  return (
    <section className="overflow-hidden bg-white py-14 xl:py-[80px]">
      <div className="mx-auto flex w-full max-w-[1920px] flex-col gap-12 overflow-hidden px-6 xl:flex-row xl:items-center xl:gap-0 xl:px-0">
        {/* Left: text (x=195, ~650px wide) */}
        <div className="xl:ml-[10.16%] xl:mr-[1.9%] xl:w-[33.85%] xl:shrink-0">
          <h2 className="font-[family-name:var(--font-dm-sans)] text-[32px] font-semibold leading-[1.1] text-[#1c1c22] xl:text-[43px] xl:leading-[47px]">
            {data.heading}
          </h2>
          <div className="mt-7 space-y-6 font-[family-name:var(--font-jakarta)] text-[18px] font-medium leading-6 text-[#5a6577]">
            {data.paragraphs?.map((p, i) => <p key={i}>{p}</p>)}
          </div>
        </div>

        {/* Right: photo group */}
        <div className="relative xl:aspect-[1046/686] xl:w-[54.48%] xl:shrink-0">
          {/* Pale panel: 1046 x 686, radius 43, 1px #922727, fill #0769FA at 5% */}
          <div aria-hidden className="absolute left-[9.4%] right-[9.4%] top-0 hidden h-full -skew-x-[16deg] rounded-[43px] border border-[#922727] bg-[#0769FA]/5 xl:block" />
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