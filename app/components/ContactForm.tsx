'use client' // useActionState handles pending, errors and success for the "Send a message" form
import { useActionState } from 'react'
import { submitContact, type ContactState } from '@/app/contact-actions'
import { redButton } from './ui'

const field =
  'h-[49px] w-full rounded-[14px] border border-[#5B667F]/[0.34] bg-white pl-[47px] pr-5 font-[family-name:var(--font-jakarta)] text-[16px] font-medium text-[#222222] outline-none placeholder:text-[#5B667F] focus:border-sky-400 focus:ring-2 focus:ring-sky-200'

const Svg = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <svg aria-hidden viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor"
    strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
    {children}
  </svg>
)
const UserIcon = () => <Svg><circle cx="12" cy="8" r="3.4" /><path d="M5.5 19.5c0-3.6 2.9-5.8 6.5-5.8s6.5 2.2 6.5 5.8" /></Svg>
const PhoneIcon = () => (
  <Svg><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></Svg>
)
const MailIcon = () => <Svg><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m3.5 7.5 8.5 6 8.5-6" /></Svg>
const DocIcon = () => <Svg><rect x="5" y="4" width="14" height="17" rx="2.5" /><path d="M9 4v3h6V4M9 12h6M9 16h4" /></Svg>
const Arrow = () => <Svg className="h-6 w-6"><path d="M5 12h14M13 6l6 6-6 6" /></Svg>
const Chevron = () => (
  <svg aria-hidden viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 5l6 6 6-6" />
  </svg>
)
function Box({ icon, chevron, children }: { icon: React.ReactNode; chevron?: boolean; children: React.ReactNode }) {
  return (
    <div className="relative">
      <span className="pointer-events-none absolute left-[15px] top-1/2 -translate-y-1/2 text-[#5B667F]">{icon}</span>
      {children}
      {chevron && (
        <span className="pointer-events-none absolute right-[21px] top-1/2 -translate-y-1/2 text-[#5B667F]"><Chevron /></span>
      )}
    </div>
  )
}

const initial: ContactState = { ok: false, message: '' }
const textarea =
  'block h-[140px] w-full resize-none rounded-[14px] border border-[#5B667F]/[0.34] bg-white py-2 pl-[14px] pr-5 font-[family-name:var(--font-jakarta)] text-[16px] font-medium leading-[31px] text-[#222222] outline-none placeholder:text-[#5B667F] focus:border-sky-400 focus:ring-2 focus:ring-sky-200'

// Form card: 655 x 555, radius 20, 1px #0769FA at 39%, padding 31/34 (border included), 24px above the button.
// Wired to app/contact-actions.ts: checks the fields, then emails the person a confirmation with what they sent (Resend).
export default function ContactForm({ subjects }: { subjects: string[] }) {
  const [state, action, pending] = useActionState(submitContact, initial)
  const v = state.values
  const err = (k: string) => state.errors?.[k] && <p className="mt-1 text-[13px] text-red-600">{state.errors[k]}</p>

  return (
    <form action={action} noValidate className="rounded-[20px] border border-[#0769FA]/[0.39] bg-white px-5 py-6 lg:px-[33px] lg:py-[30px] xl:mt-[7px]">
      <div className="space-y-5 lg:space-y-[18.5px]">
        <div>
          <Box icon={<UserIcon />}><input name="name" defaultValue={v?.name} placeholder="Enter your full name" autoComplete="name" className={field} /></Box>
          {err('name')}
        </div>
        <div>
          <Box icon={<PhoneIcon />}><input name="phone" type="tel" defaultValue={v?.phone} placeholder="Enter your Phone Number" autoComplete="tel" className={field} /></Box>
          {err('phone')}
        </div>
        <div>
          <Box icon={<MailIcon />}><input name="email" type="email" defaultValue={v?.email} placeholder="Enter your Email Address" autoComplete="email" className={field} /></Box>
          {err('email')}
        </div>
        <div>
          <Box icon={<DocIcon />} chevron>
            <select key={v?.subject ?? ''} name="subject" defaultValue={v?.subject ?? ''} required className={`${field} appearance-none pr-12 invalid:text-[#5B667F]`}>
              <option value="" disabled>Subject</option>
              {subjects.map((s) => <option key={s}>{s}</option>)}
            </select>
          </Box>
          {err('subject')}
        </div>
        <div>
          <textarea name="message" defaultValue={v?.message} placeholder="Send Message" className={textarea} />
          {err('message')}
        </div>
      </div>
      <button disabled={pending} className={`${redButton} mt-6 disabled:opacity-60`}>
        {pending ? 'Sending…' : <>Send a message<Arrow /></>}
      </button>
      {state.message && <p role="status" className={`mt-4 text-[15px] ${state.ok ? 'text-green-700' : 'text-red-600'}`}>{state.message}</p>}
    </form>
  )
}