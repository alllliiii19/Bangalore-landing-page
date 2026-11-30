// The round "user / login" icon that sits left of the "Check Eligibility" button in the navbar,
// plus the thin vertical divider between them. Sizes are from the Figma panels:
//   group = 270 wide, 12px gap: circle 38x38 | divider box 9x24 (1px line + 4px each side) | button 199 wide
//   circle: fill #F2F4FC, 1px inner border #F3F4F6; icon 14.22x16, 1.33px stroke, #6A7282
//   divider colour is measured from the screenshot (not in a panel) - change `bg-[#E5E7EB]` if Figma differs.
//
// How to use inside your navbar (put it right before the Check Eligibility button, in a 12px-gap row):
//   <div className="flex items-center gap-3">
//     <NavUserButton />            // or <NavUserButton href="/login" /> once a login page exists
//     ...your Check Eligibility button...
//   </div>
// Without href it renders a <button> (does nothing yet); with href it renders a link.

const circle =
  'flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full border border-[#F3F4F6] bg-[#F2F4FC]'

function UserIcon() {
  return (
    <svg
      aria-hidden
      width="14.22"
      height="16"
      viewBox="0 0 14.22 16"
      fill="none"
      stroke="#6A7282"
      strokeWidth="1.33"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="overflow-visible"
    >
      <circle cx="7.11" cy="3.7" r="3.7" />
      <path d="M0 14.4V13.8A4.8 3.9 0 0 1 4.8 9.9H9.42A4.8 3.9 0 0 1 14.22 13.8V14.4A1.6 1.6 0 0 1 12.62 16H1.6A1.6 1.6 0 0 1 0 14.4Z" />
    </svg>
  )
}

export default function NavUserButton({ href, label = 'Account' }: { href?: string; label?: string }) {
  return (
    <>
      {href ? (
        <a href={href} aria-label={label} className={circle}>
          <UserIcon />
        </a>
      ) : (
        <button type="button" aria-label={label} className={circle}>
          <UserIcon />
        </button>
      )}
      {/* divider: 1px x 24px, 4px either side = the 9px-wide box in Figma */}
      <span aria-hidden className="mx-1 h-6 w-px shrink-0 bg-[#E5E7EB]" />
    </>
  )
}