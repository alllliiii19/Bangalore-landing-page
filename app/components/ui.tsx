// Shared red button, from Figma: pill, linear gradient #CE3345 to #992A37,
// padding 13/39, gap 10, height 59, Plus Jakarta Sans Medium 18px, white text.
// Change it here and every red button on the page changes.
export const redButton =
  'inline-flex h-[59px] items-center justify-center gap-[10px] whitespace-nowrap rounded-full ' +
  'bg-gradient-to-r from-[#CE3345] to-[#992A37] px-[39px] ' +
  'font-[family-name:var(--font-jakarta)] text-[18px] font-medium leading-[31px] text-white ' +
  'shadow-[0_6px_16px_rgba(153,42,55,0.30)] transition-transform hover:-translate-y-px'

export const ArrowIcon = () => (
  <svg aria-hidden viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)