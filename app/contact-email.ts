// Builds the two emails for the "Send a message" form in the Contact section: the confirmation sent to the person
// and the copy sent to the World Visa team.
// Plain module (no 'use server'), used only by app/contact-actions.ts.

export type ContactMessage = {
  name: string
  phone: string
  email: string
  subject: string
  message: string
}

// Every value comes from a public form, so escape it before putting it in HTML.
const esc = (s: string) =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')

export const CONTACT_EMAIL_SUBJECT = 'We have received your message – World Visa'

export function contactEmailHtml(d: ContactMessage) {
  const rows: [string, string][] = [
    ['Full name', esc(d.name)],
    ['Phone number', esc(d.phone)],
    ['Email address', esc(d.email)],
    ['Subject', esc(d.subject)],
    ['Your message', esc(d.message).replace(/\r?\n/g, '<br>')],
  ]
  const tableRows = rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 12px;color:#5a6577;border-bottom:1px solid #e5eaf1;width:40%;vertical-align:top">${esc(k)}</td>` +
        `<td style="padding:8px 12px;color:#1c1c22;font-weight:600;border-bottom:1px solid #e5eaf1">${v}</td></tr>`,
    )
    .join('')
  return `<!doctype html><html><body style="margin:0;background:#f4f7fb;font-family:Arial,Helvetica,sans-serif">
<div style="max-width:560px;margin:0 auto;padding:24px">
  <div style="background:#ffffff;border-radius:12px;padding:28px;border:1px solid #e5eaf1">
    <h1 style="margin:0 0 12px;font-size:22px;color:#1c1c22">Thank you, ${esc(d.name)}</h1>
    <p style="margin:0 0 16px;font-size:15px;line-height:22px;color:#5a6577">
      We have received your message. Our visa consultants will get back to you shortly.
    </p>
    <p style="margin:0 0 8px;font-size:14px;font-weight:600;color:#1c1c22">The details you submitted:</p>
    <table style="width:100%;border-collapse:collapse;font-size:14px">${tableRows}</table>
    <p style="margin:20px 0 0;font-size:13px;line-height:20px;color:#8a94a6">
      If any of these details are wrong, please reply to this email or send the message again.
    </p>
  </div>
  <p style="text-align:center;font-size:12px;color:#8a94a6;margin:16px 0 0">World Visa Consultancy</p>
</div></body></html>`
}

export function contactEmailText(d: ContactMessage) {
  return [
    `Thank you, ${d.name}.`,
    '',
    'We have received your message. Our visa consultants will get back to you shortly.',
    '',
    'The details you submitted:',
    `Full name: ${d.name}`,
    `Phone number: ${d.phone}`,
    `Email address: ${d.email}`,
    `Subject: ${d.subject}`,
    `Your message: ${d.message}`,
    '',
    'If any of these details are wrong, please reply to this email or send the message again.',
    '',
    'World Visa Consultancy',
  ].join('\n')
}

// Copy for the team: the person's details and message. Reply goes straight to the person (set as replyTo in the action).
export function contactNotifySubject(d: ContactMessage) {
  return `New website message: ${d.subject} – ${d.name}`
}

export function contactNotifyHtml(d: ContactMessage) {
  const rows: [string, string][] = [
    ['Full name', esc(d.name)],
    ['Phone number', esc(d.phone)],
    ['Email address', esc(d.email)],
    ['Subject', esc(d.subject)],
    ['Message', esc(d.message).replace(/\r?\n/g, '<br>')],
  ]
  const tableRows = rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 12px;color:#5a6577;border-bottom:1px solid #e5eaf1;width:30%;vertical-align:top">${esc(k)}</td>` +
        `<td style="padding:8px 12px;color:#1c1c22;font-weight:600;border-bottom:1px solid #e5eaf1">${v}</td></tr>`,
    )
    .join('')
  return `<!doctype html><html><body style="margin:0;background:#f4f7fb;font-family:Arial,Helvetica,sans-serif">
<div style="max-width:600px;margin:0 auto;padding:24px">
  <div style="background:#ffffff;border-radius:12px;padding:28px;border:1px solid #e5eaf1">
    <h1 style="margin:0 0 12px;font-size:20px;color:#1c1c22">New message from the website</h1>
    <p style="margin:0 0 16px;font-size:14px;line-height:21px;color:#5a6577">Sent with the "Send a message" form. Reply to this email to answer ${esc(d.name)} directly.</p>
    <table style="width:100%;border-collapse:collapse;font-size:14px">${tableRows}</table>
  </div>
</div></body></html>`
}

export function contactNotifyText(d: ContactMessage) {
  return [
    'New message from the website ("Send a message" form)',
    '',
    `Full name: ${d.name}`,
    `Phone number: ${d.phone}`,
    `Email address: ${d.email}`,
    `Subject: ${d.subject}`,
    `Message: ${d.message}`,
    '',
    'Reply to this email to answer the person directly.',
  ].join('\n')
}