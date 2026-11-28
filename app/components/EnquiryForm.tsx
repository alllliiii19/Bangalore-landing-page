'use client' // the only client component: useActionState handles pending, errors and success
import { useActionState, type ReactNode } from 'react'
import { submitEnquiry, type FormState } from '@/app/actions'
import { redButton } from './ui'

type Props = {
  heading: string; nameLabel: string; phoneLabel: string; emailLabel: string
  serviceLabel: string; services: string[]; countryLabel: string; countries: string[]; submitLabel: string
}

const initial: FormState = { ok: false, message: '' }
const field =
  'h-[49px] w-full rounded-xl border border-slate-300 bg-white pl-11 pr-4 text-[15px] text-slate-800 outline-none placeholder:text-slate-500 focus:border-sky-400 focus:ring-2 focus:ring-sky-200'
const select = `${field} appearance-none pr-10 invalid:text-slate-500`

// Small line icons, drawn inline so there is nothing extra to install
const Svg = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <svg aria-hidden viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor"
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
const Chevron = () => <Svg className="h-4 w-4"><path d="m6 9 6 6 6-6" /></Svg>
const Arrow = () => <Svg className="h-6 w-6"><path d="M5 12h14M13 6l6 6-6 6" /></Svg>

// Icon on the left of the box, optional chevron on the right (dropdowns)
function Box({ icon, chevron, children }: { icon: ReactNode; chevron?: boolean; children: ReactNode }) {
  return (
    <div className="relative">
      <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">{icon}</span>
      {children}
      {chevron && <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-500"><Chevron /></span>}
    </div>
  )
}

export default function EnquiryForm(p: Props) {
  const [state, action, pending] = useActionState(submitEnquiry, initial)
  const err = (k: string) => state.errors?.[k] && <p className="mt-1 text-[13px] text-red-600">{state.errors[k]}</p>

  return (
    <form id="enquiry-form" action={action} noValidate
      className="scroll-mt-6 rounded-[20px] border border-sky-200 bg-white px-5 py-6 shadow-[0_8px_30px_rgba(30,80,140,0.12)] lg:px-[33px] lg:py-[30px]">
      <h2 className="mb-6 font-[family-name:var(--font-dm-sans)] text-[24px] font-bold leading-[30px] text-[#222222] lg:max-w-[344px] lg:text-[30px] lg:leading-[35.6px]">{p.heading}</h2>

      <div className="space-y-5 lg:max-w-[451px] lg:space-y-[18.5px]">
        <div>
          <Box icon={<UserIcon />}><input name="name" placeholder={p.nameLabel} autoComplete="name" className={field} /></Box>
          {err('name')}
        </div>
        <div>
          <Box icon={<PhoneIcon />}><input name="phone" type="tel" placeholder={p.phoneLabel} autoComplete="tel" className={field} /></Box>
          {err('phone')}
        </div>
        <div>
          <Box icon={<MailIcon />}><input name="email" type="email" placeholder={p.emailLabel} autoComplete="email" className={field} /></Box>
          {err('email')}
        </div>
        <div>
          <Box icon={<DocIcon />} chevron>
            <select name="service" defaultValue="" required className={select}>
              <option value="" disabled>{p.serviceLabel}</option>
              {p.services.map((s) => <option key={s}>{s}</option>)}
            </select>
          </Box>
          {err('service')}
        </div>
        <div>
          <Box icon={<DocIcon />} chevron>
            <select name="country" defaultValue="" required className={select}>
              <option value="" disabled>{p.countryLabel}</option>
              {p.countries.map((c) => <option key={c}>{c}</option>)}
            </select>
          </Box>
          {err('country')}
        </div>
      </div>

      <button disabled={pending}
        className={`${redButton} mt-6 min-w-[296px] disabled:opacity-60`}>
        {pending ? 'Sending…' : <>{p.submitLabel}<Arrow /></>}
      </button>

      {state.message && <p role="status" className={`mt-4 text-[15px] ${state.ok ? 'text-green-700' : 'text-red-600'}`}>{state.message}</p>}
    </form>
  )
}