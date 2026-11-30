// Builds the two emails for the enquiry form at the top of the page: the confirmation sent to the person
// and the copy sent to the World Visa team.
// Plain module (no 'use server'), used only by app/actions.ts.

export type Enquiry = {
  name: string
  phone: string
  email: string
  service: string
  country: string
}

// Every value comes from a public form, so escape it before putting it in HTML.
const esc = (s: string) =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')

export const EMAIL_SUBJECT = 'We have received your enquiry – World Visa'

export function enquiryEmailHtml(d: Enquiry) {
  const rows: [string, string][] = [
    ['Full name', d.name],
    ['Phone number', d.phone],
    ['Email address', d.email],
    ['Visa service', d.service],
    ['Preferred destination', d.country],
  ]
  const tableRows = rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 12px;color:#5a6577;border-bottom:1px solid #e5eaf1;width:40%">${esc(k)}</td>` +
        `<td style="padding:8px 12px;color:#1c1c22;font-weight:600;border-bottom:1px solid #e5eaf1">${esc(v)}</td></tr>`,
    )
    .join('')
  return `<!doctype html><html><body style="margin:0;background:#f4f7fb;font-family:Arial,Helvetica,sans-serif">
<div style="max-width:560px;margin:0 auto;padding:24px">
  <div style="background:#ffffff;border-radius:12px;padding:28px;border:1px solid #e5eaf1">
    <h1 style="margin:0 0 12px;font-size:22px;color:#1c1c22">Thank you, ${esc(d.name)}</h1>
    <p style="margin:0 0 16px;font-size:15px;line-height:22px;color:#5a6577">
      We have received your enquiry. Our visa consultants will contact you shortly to discuss your options.
    </p>
    <p style="margin:0 0 8px;font-size:14px;font-weight:600;color:#1c1c22">The details you submitted:</p>
    <table style="width:100%;border-collapse:collapse;font-size:14px">${tableRows}</table>
    <p style="margin:20px 0 0;font-size:13px;line-height:20px;color:#8a94a6">
      If any of these details are wrong, please reply to this email or submit the form again.
    </p>
  </div>
  <p style="text-align:center;font-size:12px;color:#8a94a6;margin:16px 0 0">World Visa Consultancy</p>
</div></body></html>`
}

export function enquiryEmailText(d: Enquiry) {
  return [
    `Thank you, ${d.name}.`,
    '',
    'We have received your enquiry. Our visa consultants will contact you shortly.',
    '',
    'The details you submitted:',
    `Full name: ${d.name}`,
    `Phone number: ${d.phone}`,
    `Email address: ${d.email}`,
    `Visa service: ${d.service}`,
    `Preferred destination: ${d.country}`,
    '',
    'If any of these details are wrong, please reply to this email or submit the form again.',
    '',
    'World Visa Consultancy',
  ].join('\n')
}

// Copy for the team: the person's details. Reply goes straight to the person (set as replyTo in the action).
export function enquiryNotifySubject(d: Enquiry) {
  return `New website enquiry: ${d.service} – ${d.name}`
}

export function enquiryNotifyHtml(d: Enquiry) {
  const rows: [string, string][] = [
    ['Full name', d.name],
    ['Phone number', d.phone],
    ['Email address', d.email],
    ['Visa service', d.service],
    ['Preferred destination', d.country],
  ]
  const tableRows = rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 12px;color:#5a6577;border-bottom:1px solid #e5eaf1;width:40%">${esc(k)}</td>` +
        `<td style="padding:8px 12px;color:#1c1c22;font-weight:600;border-bottom:1px solid #e5eaf1">${esc(v)}</td></tr>`,
    )
    .join('')
  return `<!doctype html><html><body style="margin:0;background:#f4f7fb;font-family:Arial,Helvetica,sans-serif">
<div style="max-width:600px;margin:0 auto;padding:24px">
  <div style="background:#ffffff;border-radius:12px;padding:28px;border:1px solid #e5eaf1">
    <h1 style="margin:0 0 12px;font-size:20px;color:#1c1c22">New enquiry from the website</h1>
    <p style="margin:0 0 16px;font-size:14px;line-height:21px;color:#5a6577">Sent with the "Expert visa guidance" form. Reply to this email to answer ${esc(d.name)} directly.</p>
    <table style="width:100%;border-collapse:collapse;font-size:14px">${tableRows}</table>
  </div>
</div></body></html>`
}

export function enquiryNotifyText(d: Enquiry) {
  return [
    'New enquiry from the website (enquiry form at the top of the page)',
    '',
    `Full name: ${d.name}`,
    `Phone number: ${d.phone}`,
    `Email address: ${d.email}`,
    `Visa service: ${d.service}`,
    `Preferred destination: ${d.country}`,
    '',
    'Reply to this email to answer the person directly.',
  ].join('\n')
}