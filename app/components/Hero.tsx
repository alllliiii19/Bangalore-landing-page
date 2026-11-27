import Image from 'next/image'
import { urlFor } from '@/sanity/lib/image'
import type { Landing } from '@/sanity/lib/queries'
import EnquiryForm from './EnquiryForm'

export default function Hero({ hero, form }: { hero?: Landing['hero']; form?: Landing['consultation'] }) {
  if (!hero) return null
  return (
    <section className="relative flex min-h-[calc(100svh-70px)] items-center overflow-hidden bg-sky-100">
      {hero.image && (
        <Image src={urlFor(hero.image).width(1920).auto('format').url()} alt={hero.imageAlt ?? ''}
          fill priority sizes="100vw" className="object-cover object-bottom" />
      )}
      {/* Soft white fade at the bottom edge */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white/90 via-white/40 to-transparent" />
      {/* Same container as the navbar: form's right edge lines up with the button above it */}
      <div className="relative mx-auto grid w-full max-w-[1400px] gap-10 px-6 py-12 lg:grid-cols-[1fr_400px] lg:items-center">
        <div>
          <h1 className="max-w-[540px] text-[36px] font-semibold leading-[42px] text-slate-900 lg:text-[46px] lg:leading-[52px]">{hero.heading}</h1>
          {hero.description && <p className="mt-5 max-w-[560px] text-[16px] leading-[25px] text-slate-600">{hero.description}</p>}
          <div className="mt-7 flex flex-wrap gap-4">
            {/* Mobile: jumps to the form. Laptop (lg+): inert, as requested. */}
            <a href="#enquiry-form" className="inline-flex h-[54px] min-w-[250px] items-center justify-center rounded-full bg-gradient-to-r from-[#f0002f] to-[#d60027] px-8 text-[17px] font-semibold text-white shadow-md lg:pointer-events-none">
              {hero.primaryButtonLabel ?? 'Book Your Consultation'} →
            </a>
            <button type="button" className="h-[54px] min-w-[250px] rounded-full bg-white px-8 text-[17px] font-semibold text-slate-900 shadow-md">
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