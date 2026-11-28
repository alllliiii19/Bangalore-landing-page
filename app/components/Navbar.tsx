import Image from 'next/image'

const Chevron = () => (
  <svg aria-hidden width="10" height="10" viewBox="0 0 8 8" fill="none" className="ml-1 inline-block">
    <path d="M1.5 3 4 5.5 6.5 3" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

// Buttons and links are visual only, per the brief.
const links = [
  { label: 'Home' },
  { label: 'Services', menu: true },
  { label: 'About us', active: true },
  { label: 'Resources', menu: true },
  { label: 'Contact' },
]

export default function Navbar() {
  return (
    <header className="h-[70px] w-full bg-white font-[family-name:var(--font-dm-sans)]">
      {/* Same 1400px container as the hero and trusted sections */}
      <div className="mx-auto flex h-full max-w-[1400px] items-center justify-between px-6">
        <Image src="/images/logo.png" alt="World Visa" width={180} height={43} priority className="h-auto w-[180px]" />

        <nav aria-label="Main" className="hidden items-center gap-[34px] text-[17px] leading-none text-[#1c1c22] lg:flex">
          {links.map((l) => (
            <span key={l.label} className={l.active ? 'font-semibold' : ''}>
              {l.label}
              {l.menu && <Chevron />}
            </span>
          ))}
        </nav>

        <div className="flex items-center">
          <span className="mr-4 hidden h-[28px] w-[28px] rounded-full bg-[#3a3a40] sm:block" />
          <span className="mr-4 hidden h-6 w-px bg-slate-200 sm:block" />
          <button
            type="button"
            className="h-[38px] whitespace-nowrap rounded-full bg-gradient-to-r from-[#CE3345] to-[#992A37] px-4 font-[family-name:var(--font-jakarta)] text-[14px] font-medium text-white shadow-[0_2px_6px_rgba(153,42,55,0.35)]"
          >
            Explore Opportunities
          </button>
          <button type="button" aria-label="Menu" className="ml-3 flex h-8 w-8 flex-col items-center justify-center gap-[5px] lg:hidden">
            <span className="h-px w-5 bg-slate-800" />
            <span className="h-px w-5 bg-slate-800" />
            <span className="h-px w-5 bg-slate-800" />
          </button>
        </div>
      </div>
    </header>
  )
}