import Image from 'next/image'
import { urlFor } from '@/sanity/lib/image'
import type { Landing } from '@/sanity/lib/queries'
import EnquiryForm from './EnquiryForm'

// Hero buttons, from Figma: both 60px tall, 26px apart.
// Red: DM Sans SemiBold 20px, padding 28, gap 10 (304px wide). White: DM Sans SemiBold 18px (226px wide).
const heroPrimary =
  'inline-flex h-[60px] items-center justify-center gap-[10px] whitespace-nowrap rounded-full ' +
  'bg-gradient-to-r from-[#CE3345] to-[#992A37] px-7 font-[family-name:var(--font-dm-sans)] ' +
  'text-[20px] font-semibold leading-5 text-white shadow-[0_6px_16px_rgba(153,42,55,0.30)] transition-transform hover:-translate-y-px'
const heroSecondary =
  'h-[60px] whitespace-nowrap rounded-full bg-white px-[21px] font-[family-name:var(--font-dm-sans)] ' +
  'text-[18px] font-semibold leading-5 text-[#222222] shadow-md'

export default function Hero({ hero, form }: { hero?: Landing['hero']; form?: Landing['consultation'] }) {
  if (!hero) return null
  return (
    <section className="relative flex min-h-[560px] items-center overflow-hidden bg-sky-100 lg:min-h-[745px]">
      {hero.image && (
        <Image src={urlFor(hero.image).width(1920).auto('format').url()} alt={hero.imageAlt ?? ''}
          fill priority sizes="100vw" className="object-cover object-bottom" />
      )}
      {/* Soft white fade at the bottom edge */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white/90 via-white/40 to-transparent" />
      {/* 1530px content width and a 745px tall hero, from the Figma frame (form 524px wide) */}
      <div className="relative mx-auto grid w-full max-w-[1578px] gap-10 px-6 py-12 lg:grid-cols-[1fr_524px] lg:items-center">
        {/* Figma text frame: 731px wide, gap 26 between heading, paragraph and buttons.
            lg:mb-[38px] lifts it ~19px above the exact centre, as in the design. */}
        <div className="lg:mb-[38px] lg:max-w-[731px]">
          <h1 className="font-[family-name:var(--font-dm-sans)] text-[36px] font-bold leading-[42px] text-[#222222] lg:max-w-[727px] lg:text-[50px] lg:leading-[58px]">{hero.heading}</h1>
          {hero.description && (
            <p className="mt-5 font-[family-name:var(--font-jakarta)] text-[16px] font-medium leading-6 text-[#5B667F] lg:mt-[26px] lg:text-[18px]">{hero.description}</p>
          )}
          <div className="mt-7 flex flex-wrap gap-4 lg:mt-[26px] lg:gap-[26px]">
            {/* Mobile: jumps to the form. Laptop (lg+): inert, as requested. */}
            <a href="#enquiry-form" className={`${heroPrimary} lg:pointer-events-none`}>
              {hero.primaryButtonLabel ?? 'Book Your Consultation'}
              <svg aria-hidden viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            <button type="button" className={heroSecondary}>
              {hero.secondaryButtonLabel ?? 'Explore Visa Services'}
            </button>
          </div>
        </div>
        {form && (
          <EnquiryForm
            heading={form.heading}
            nameLabel={form.nameLabel ?? 'Enter your full name'}
            phoneLabel={form.phoneLabel ?? 'Enter your Phone Number'}
            emailLabel={form.emailLabel ?? 'Enter your Email Address'}
            serviceLabel={form.visaServiceLabel ?? 'Visa Service interested in'}
            services={form.visaServices ?? []}
            countryLabel={form.destinationLabel ?? 'Preferred Destination Country'}
            countries={form.destinations ?? []}
            submitLabel={form.submitButtonLabel ?? 'Get Expert Guidance'}
          />
        )}
      </div>
    </section>
  )
}