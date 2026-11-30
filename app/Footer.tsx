import Image from 'next/image'
import { OFFICES } from './components/Contact'

const icon = { viewBox: '0 0 24 24', width: 20, height: 20, fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true }

const SOCIAL_ICONS: Record<string, React.ReactNode> = {
  twitter: <svg {...icon}><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" /></svg>,
  facebook: <svg {...icon}><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>,
  linkedin: <svg {...icon}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" /></svg>,
  instagram: <svg {...icon}><rect x="2" y="2" width="20" height="20" rx="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><path d="M17.5 6.5h.01" /></svg>,
  youtube: <svg {...icon}><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" /><path d="M9.75 15.02 15.5 11.75 9.75 8.48z" /></svg>,
}

// Fixed content (not from Sanity): the footer never changes. Edit the lists below.
// Logo: put your logo at public/images/logo.png (same file as the navbar). The social icons are drawn in code above, no image files needed.
// Sizes below are from the Figma footer panels (1920 frame, 1280px content, 933px tall).
// Links are empty for now: an item without href shows as plain text. To make one clickable, add it, e.g. { label: 'About Us', href: '/about' }.
type FooterLink = { label: string; href?: string }

const SOCIALS: { platform: string; url?: string }[] = [
  { platform: 'twitter' },   // e.g. { platform: 'twitter', url: 'https://twitter.com/yourpage' }
  { platform: 'facebook' },
  { platform: 'linkedin' },
  { platform: 'instagram' },
  { platform: 'youtube' },
]

const COLUMNS: { title: string; links: FooterLink[] }[] = [
  { title: 'Company', links: [{ label: 'About Us' }, { label: 'Success Stories' }, { label: 'Contact Us' }, { label: 'GetaVisa' }, { label: 'GetaVisa B2B' }] },
  { title: 'Tools', links: [{ label: 'Check Eligibility' }, { label: 'View your options' }] },
  { title: 'Services', links: [{ label: 'Immigration' }, { label: 'Work visa' }, { label: 'Digital nomad' }, { label: 'Tourist visa' }, { label: 'Student visa' }, { label: 'Family visa' }, { label: 'Jobseeker visa' }] },
  { title: 'Resources', links: [{ label: 'Blogs' }, { label: 'News' }, { label: 'Success Stories' }] },
  { title: 'Support', links: [{ label: 'Privacy Policy' }, { label: 'Terms of Use' }, { label: 'Cookie Policy' }, { label: 'Refund Policy' }] },
]

export default function Footer() {
  return (
    <footer className="border-t-[0.8px] border-[#D1D5DC] bg-[#F9FAFB]/50 font-[family-name:var(--font-dm-sans)]">
      {/* Figma: 1280 content, 64 above (63 + the 0.8px top line), 15 below */}
      <div className="mx-auto w-full max-w-[1328px] px-6 pb-6 pt-12 lg:pb-[15px] lg:pt-[63px]">
        {/* Top row: logo + "Quick enquiries" on the left, "Connect With Us" on the right; 32 padding under, 0.8px line */}
        <div className="flex flex-col gap-8 border-b-[0.8px] border-[#D1D5DC] pb-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            {/* logo box 64 tall, logo itself 192 wide, 10px down */}
            <div className="pt-[10px] lg:h-16">
              <Image src="/images/logo.png" alt="World Visa" width={192} height={28} className="h-auto w-[192px]" />
            </div>
            {/* link box 44 tall, DM Sans SemiBold 18/28 */}
            <a href="#enquiry-form" className="mt-3 block text-[18px] font-semibold leading-7 text-[#101828] hover:underline lg:mt-0 lg:h-11">
              Quick enquiries
            </a>
          </div>

          {/* 284 wide: heading 28 tall, then icon row 60 tall (16 above, 44px round links, 16 between) */}
          <div className="sm:w-[284px]">
            <p className="text-[18px] font-semibold leading-7 text-[#101828]">Connect With Us</p>
            <ul className="flex gap-4 pt-4">
              {SOCIALS.map((s) => {
                const box = 'flex h-11 w-11 items-center justify-center rounded-full text-[#364153]'
                return (
                  <li key={s.platform}>
                    {s.url ? (
                      <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.platform} className={`${box} transition-opacity hover:opacity-60`}>
                        {SOCIAL_ICONS[s.platform]}
                      </a>
                    ) : (
                      <span aria-label={s.platform} className={box}>{SOCIAL_ICONS[s.platform]}</span>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>
        </div>

        {/* 5 columns, 16 gap (243.2 each), 56 under the line, 320 tall:
            heading DM Sans Bold 16/24, 16 gap, links in 40px rows DM Sans Medium 14/20 */}
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:mt-14 lg:h-[320px] lg:grid-cols-5">
          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="text-[16px] font-bold leading-6 text-[#101828]">{col.title}</h3>
              <ul className="mt-4">
                {col.links.map((l) => {
                  const cls = 'flex h-10 items-center text-[14px] font-medium leading-5 text-[#364153]'
                  return (
                    <li key={l.label}>
                      {l.href ? <a href={l.href} className={`${cls} hover:underline`}>{l.label}</a> : <span className={cls}>{l.label}</span>}
                    </li>
                  )
                })}
              </ul>
            </nav>
          ))}
        </div>

        {/* Offices: 40 above; heading 14/20 Bold; list 16 padding-top, 16 between the two offices */}
        <div className="mt-10">
          <h3 className="text-[14px] font-bold leading-5 text-[#101828]">Offices</h3>
          <ul className="flex flex-col gap-4 pt-4">
            {OFFICES.map((o) => (
              <li key={o.name} className="flex gap-3">
                <svg aria-hidden viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#101828" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" /><circle cx="12" cy="10" r="3" />
                </svg>
                <div className="flex flex-col gap-1">
                  <p className="text-[14px] font-semibold leading-5 text-[#101828]">{o.name}</p>
                  <p className="text-[14px] font-normal leading-5 text-[#364153]">{o.address}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Copyright: 40 + 48 above the 0.8px line, 24 padding above and below the text */}
        <div className="mt-10 pt-12">
          <p className="border-t-[0.8px] border-[#D1D5DC] py-6 text-[14px] font-normal leading-5 text-[#4A5565]">
            ©2026 Worldvisa. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}