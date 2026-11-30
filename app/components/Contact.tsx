import Image from 'next/image'
import ContactForm from './ContactForm'

const Pin = () => (
  <svg aria-hidden viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#101828" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" /><circle cx="12" cy="10" r="3" />
  </svg>
)

// Fixed content (not from Sanity): this block and the map never change.
// To edit a text, change it here. Put the light blue skyline picture (Figma export, 2399 x 567) at public/images/contact-skyline.png.
export const OFFICES = [
  {
    name: 'Bangalore',
    address: 'Manipal Center, S-101, First Floor, South, 47, Dickenson Rd, Sivanchetti Gardens, Bengaluru, Karnataka 560042',
  },
  { name: 'Australia', address: '15 eckford street , dandenong ,Vic 3175' },
]
const SUBJECTS = ['Visa enquiry', 'Work visa', 'Student visa', 'Permanent residency', 'Other']
// Where the map picture links to (opens Google Maps in a new tab). Remove the <a> around the picture if you don't want it to be clickable.
const MAP_LINK = 'https://www.google.com/maps/search/?api=1&query=Manipal+Center+Dickenson+Road+Bengaluru'

// "Looking for the Best Visa Consultants" block plus the map under it.
// The message form (ContactForm.tsx) works like the enquiry form near the top: it emails the person a confirmation.
export default function Contact() {
  return (
    <>
      <section className="relative overflow-hidden bg-white">
        {/* Skyline picture, full width, behind the form. The form (white card) sits on top of its cloud band.
            Strength: measured from Figma, the skyline there is about a quarter of the exported PNG's strength -> opacity 0.23
            (lower = lighter, e.g. 0.15; higher = darker, e.g. 0.3).
            Position: lg:bottom-[-91px] pushes the picture down so the clouds end about 25px under the form.
            More negative (-110px) moves it further down, less negative (-70px) moves it up. */}
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-[-6px] left-1/2 h-[340px] w-[1439px] -translate-x-1/2 bg-[length:100%_100%] bg-no-repeat opacity-[0.23] lg:bottom-[-91px] lg:h-[567px] lg:w-[2399px] lg:translate-x-[calc(-50%-12.5px)]"
          style={{ backgroundImage: "url('/images/contact-skyline.png')" }}
        />

        {/* Figma (1920 frame): content spans x=317 to 1600 (1283px). Left block 724 wide, form 655 wide, form 7px lower. */}
        <div className="relative mx-auto grid w-full max-w-[1331px] gap-10 px-6 py-12 lg:grid-cols-2 lg:items-start lg:gap-8 lg:pb-[86px] lg:pt-[76px] xl:grid-cols-[1fr_655px] xl:gap-0">
          {/* gap 15 between heading, paragraph and offices */}
          <div className="flex flex-col gap-4 lg:gap-[15px]">
            <h2 className="max-w-[578px] font-[family-name:var(--font-dm-sans)] text-[34px] font-semibold leading-[1.2] text-[#222222] lg:text-[58px] lg:leading-[63px]">
              Looking for the Best Visa Consultants in Bangalore?
            </h2>
            <p className="max-w-[532px] font-[family-name:var(--font-jakarta)] text-[16px] font-medium leading-6 text-[#5B667F] lg:text-[18px]">
              Get in touch with our visa consultants in Bangalore to discuss your requirements.
            </p>

            {/* Offices block: 304px wide, 12px between heading and list and between the two offices */}
            <div className="flex w-full max-w-[304px] flex-col gap-3 lg:mt-0">
              <h3 className="font-[family-name:var(--font-dm-sans)] text-[18px] font-semibold leading-7 text-[#101828]">Offices</h3>
              <ul className="flex flex-col gap-3">
                {OFFICES.map((o) => (
                  <li key={o.name} className="flex gap-3">
                    <Pin />
                    <div className="flex flex-col gap-1">
                      <p className="font-[family-name:var(--font-dm-sans)] text-[14px] font-semibold leading-5 text-[#101828]">{o.name}</p>
                      <p className="font-[family-name:var(--font-dm-sans)] text-[14px] font-normal leading-5 text-[#364153]">{o.address}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Form card (see ContactForm.tsx): the message form is wired up, it emails the person a confirmation */}
          <ContactForm subjects={SUBJECTS} />
        </div>
      </section>

      {/* Map: the Figma picture (Rectangle 66), 1920 x 645, shown as exported (no dark layer on top).
          Put the exported PNG at public/images/map.png. */}
      <section aria-label="Our location on the map" className="relative h-[320px] w-full overflow-hidden sm:h-[420px] lg:h-[645px]">
        <a href={MAP_LINK} target="_blank" rel="noopener noreferrer" aria-label="Open the World Visa office location in Google Maps" className="absolute inset-0 block">
          <Image src="/images/map.png" alt="Map showing the World Visa office in Bangalore" fill sizes="100vw" quality={90} className="object-cover" />
        </a>
      </section>
    </>
  )
}