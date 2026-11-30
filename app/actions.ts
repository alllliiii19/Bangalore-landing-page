'use server'
import { z } from 'zod'
import { Resend } from 'resend'
import {
  EMAIL_SUBJECT, enquiryEmailHtml, enquiryEmailText,
  enquiryNotifySubject, enquiryNotifyHtml, enquiryNotifyText,
} from './enquiry-email'

// Every enquiry is also emailed to the team here. Change the address, or set CONTACT_NOTIFY_EMAIL in .env.local / Vercel
// (the same setting is used by the Contact section form).
const NOTIFY_EMAIL = process.env.CONTACT_NOTIFY_EMAIL ?? 'hadialiabbascse65@gmail.com'

const schema = z.object({
  name: z.string().trim().min(2, 'Enter your full name'),
  phone: z.string().trim().regex(/^[0-9+\s-]{8,15}$/, 'Enter a valid phone number'),
  email: z.string().trim().email('Enter a valid email address'),
  service: z.string().min(1, 'Select a visa service'),
  country: z.string().min(1, 'Select a destination country'),
})

export type FormState = { ok: boolean; message: string; errors?: Record<string, string> }

export async function submitEnquiry(_prev: FormState, fd: FormData): Promise<FormState> {
  const parsed = schema.safeParse(Object.fromEntries(fd))
  if (!parsed.success) {
    const errors: Record<string, string> = {}
    for (const i of parsed.error.issues) errors[String(i.path[0])] ??= i.message
    return { ok: false, message: 'Please fix the highlighted fields.', errors }
  }
  const data = parsed.data
  console.log('[enquiry]', data) // per brief: console only, nothing is stored in Sanity

  // Emails (Resend): 1) the enquiry to the team, 2) a confirmation with their details to the person.
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error('[enquiry] RESEND_API_KEY is not set, no email sent')
    return { ok: false, message: 'We could not send your enquiry. Please try again later.' }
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
      if (error) console.error(`[enquiry] ${label} failed`, error)
      return !error
    } catch (e) {
      console.error(`[enquiry] ${label} failed`, e)
      return false
    }
  }

  // The copy for the team is the one that matters: if it fails the person is told to try again.
  const teamOk = await send('team email', {
    from,
    to: [NOTIFY_EMAIL],
    replyTo: data.email, // "Reply" in the inbox answers the person
    subject: enquiryNotifySubject(data),
    html: enquiryNotifyHtml(data),
    text: enquiryNotifyText(data),
  })
  if (!teamOk) return { ok: false, message: 'We could not send your enquiry. Please try again later.' }

  // The confirmation to the person is best effort (with the Resend test sender it only reaches your own address).
  const confirmOk = await send('confirmation email', {
    from,
    to: [data.email],
    subject: EMAIL_SUBJECT,
    html: enquiryEmailHtml(data),
    text: enquiryEmailText(data),
  })

  return {
    ok: true,
    message: confirmOk
      ? 'Thank you! We have emailed you a confirmation with the details you entered.'
      : 'Thank you! We have received your enquiry and will contact you shortly.',
  }
}