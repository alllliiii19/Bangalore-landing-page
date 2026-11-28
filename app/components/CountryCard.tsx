import Image from 'next/image'
import { urlFor } from '@/sanity/lib/image'
import type { CountryCardData } from '@/sanity/lib/queries'

const Arrow = () => (
  <svg aria-hidden viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

// One country card (Figma values: 24px padding, 64px flag, 26px/600 name, 18/24 description, 300px min height).
// On laptop the photo sits on the right with a slanted left edge (clip-path). On phones it goes under the text.
// The link text is not clickable.
export default function CountryCard({ card }: { card: CountryCardData }) {
  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_4px_24px_rgba(20,40,80,0.10)] lg:min-h-[300px]">
      <div className="flex flex-1 flex-col p-6 lg:max-w-[66%]">
        <div className="flex items-center gap-4 lg:gap-6">
          {card.flag && (
            <Image
              src={urlFor(card.flag).width(128).height(128).fit('crop').url()}
              alt={card.flagAlt ?? ''}
              width={64}
              height={64}
              className="h-14 w-14 shrink-0 rounded-full object-cover lg:h-16 lg:w-16"
            />
          )}
          <h3 className="font-[family-name:var(--font-jakarta)] text-[24px] font-semibold leading-tight text-black lg:text-[26px]">
            {card.name}
          </h3>
        </div>
        {card.description && (
          <p className="mt-5 font-[family-name:var(--font-jakarta)] text-[18px] font-medium leading-6 text-[#5B667F] lg:mt-6">
            {card.description}
          </p>
        )}
        {card.linkLabel && (
          <span className="mt-6 inline-flex items-center gap-2 font-[family-name:var(--font-jakarta)] text-[16px] font-semibold text-[#0a7aff] lg:text-[18px] lg:mt-auto lg:pt-8">
            {card.linkLabel}
            <Arrow />
          </span>
        )}
      </div>

      {card.image && (
        <div className="relative h-52 w-full lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[49%] lg:[clip-path:polygon(64%_0,100%_0,100%_100%,0_100%)]">
          <Image
            src={urlFor(card.image).width(900).auto('format').url()}
            alt={card.imageAlt ?? ''}
            fill
            sizes="(min-width: 1024px) 340px, 100vw"
            className="object-cover"
          />
        </div>
      )}
    </article>
  )
}