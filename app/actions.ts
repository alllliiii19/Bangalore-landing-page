'use server'
import { z } from 'zod'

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
  console.log('[enquiry]', parsed.data) // per brief: console only, nothing is stored in Sanity
  return { ok: true, message: 'Thanks. Our team will contact you shortly.' }
}