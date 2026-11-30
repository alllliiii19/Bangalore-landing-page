'use server'
import { z } from 'zod'
import { Resend } from 'resend'
import {
  CONTACT_EMAIL_SUBJECT, contactEmailHtml, contactEmailText,
  contactNotifySubject, contactNotifyHtml, contactNotifyText,
} from './contact-email'

// Every message is also emailed to the team here. Change the address, or set CONTACT_NOTIFY_EMAIL in .env.local / Vercel.
const NOTIFY_EMAIL = process.env.CONTACT_NOTIFY_EMAIL ?? 'hadialiabbascse65@gmail.com'

const schema = z.object({
  name: z.string().trim().min(2, 'Enter your full name').max(100),
  phone: z.string().trim().regex(/^[0-9+\s-]{8,15}$/, 'Enter a valid phone number'),
  email: z.string().trim().email('Enter a valid email address').max(254),
  subject: z.string().min(1, 'Select a subject').max(100),
  message: z.string().trim().min(5, 'Write a short message').max(2000, 'Please keep it under 2000 characters'),
})

type Values = { name: string; phone: string; email: string; subject: string; message: string }
export type ContactState = { ok: boolean; message: string; errors?: Record<string, string>; values?: Values }

const str = (fd: FormData, k: string) => (typeof fd.get(k) === 'string' ? (fd.get(k) as string) : '')

// "Send a message" form in the Contact section: validate with Zod, log to the console, then (Resend)
// 1) email the message to the team, 2) email the person a confirmation with what they sent.
export async function submitContact(_prev: ContactState, fd: FormData): Promise<ContactState> {
  // Sent back to the form so what the person typed is not wiped when something is wrong.
  const values: Values = {
    name: str(fd, 'name'), phone: str(fd, 'phone'), email: str(fd, 'email'), subject: str(fd, 'subject'), message: str(fd, 'message'),
  }
  const parsed = schema.safeParse(values)
  if (!parsed.success) {
    const errors: Record<string, string> = {}
    for (const i of parsed.error.issues) errors[String(i.path[0])] ??= i.message
    return { ok: false, message: 'Please fix the highlighted fields.', errors, values }
  }
  const data = parsed.data
  console.log('[contact]', data)

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error('[contact] RESEND_API_KEY is not set, no email sent')
    return { ok: false, message: 'We could not send your message. Please try again later.', values }
  }
  const resend = new Resend(apiKey)
  // Until a domain is verified in Resend, use onboarding@resend.dev (it can only deliver to your own Resend account email).
  const from = process.env.RESEND_FROM ?? 'World Visa <onboarding@resend.dev>'
  const send = async (
    label: string,
    payload: { from: string; to: string[]; replyTo?: string; subject: string; html: string; text: string },
  ) => {
    try {
      const { error } = await resend.emails.send(payload)
      if (error) console.error(`[contact] ${label} failed`, error)
      return !error
    } catch (e) {
      console.error(`[contact] ${label} failed`, e)
      return false
    }
  }

  // The copy for the team is the one that matters: if it fails the person is told to try again.
  const teamOk = await send('team email', {
    from,
    to: [NOTIFY_EMAIL],
    replyTo: data.email, // "Reply" in the inbox answers the person
    subject: contactNotifySubject(data),
    html: contactNotifyHtml(data),
    text: contactNotifyText(data),
  })
  if (!teamOk) return { ok: false, message: 'We could not send your message. Please try again later.', values }

  // The confirmation to the person is best effort (with the Resend test sender it only reaches your own address).
  const confirmOk = await send('confirmation email', {
    from,
    to: [data.email],
    subject: CONTACT_EMAIL_SUBJECT,
    html: contactEmailHtml(data),
    text: contactEmailText(data),
  })

  // Success: no values sent back, so the form clears.
  return {
    ok: true,
    message: confirmOk
      ? 'Thank you! We have emailed you a confirmation with the details you entered.'
      : 'Thank you! We have received your message and will contact you shortly.',
  }
}