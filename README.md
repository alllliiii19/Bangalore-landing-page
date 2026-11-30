# Bangalore Landing Page: World Visa Consultancy

A full landing page for **World Visa Consultancy Limited** (visa and immigration consultants, Bangalore). It was built from the Figma design with **Next.js 16**, **Tailwind CSS v4** and **Sanity CMS**.

Nearly all the content is editable in Sanity Studio. The navbar, the contact block, the map and the footer are fixed in code. Two forms send real emails through Resend.

- Live site: _add the Vercel URL here_
- Studio: `/studio` on the same site (for example `http://localhost:3000/studio`)

---

## Contents

1. [What is on the page](#1-what-is-on-the-page)
2. [Tech stack](#2-tech-stack)
3. [How it works](#3-how-it-works)
4. [The two forms and the emails](#4-the-two-forms-and-the-emails)
5. [Responsive design](#5-responsive-design)
6. [Matching the Figma design](#6-matching-the-figma-design)
7. [Getting started](#7-getting-started)
8. [Editing content in Sanity](#8-editing-content-in-sanity)
9. [Deploying](#9-deploying)
10. [Difficulties and how I solved them](#10-difficulties-and-how-i-solved-them)
11. [What I enjoyed and learned](#11-what-i-enjoyed-and-learned)
12. [Known limitations and next steps](#12-known-limitations-and-next-steps)
13. [Troubleshooting](#13-troubleshooting)
14. [Project structure](#14-project-structure)
15. [Security notes](#15-security-notes)

---

## 1. What is on the page

| # | Section | Content comes from |
|---|---|---|
| 1 | Navbar (with the round account icon) | Code (static) |
| 2 | Hero + "Expert visa guidance" enquiry form | Sanity |
| 3 | Trusted Immigration Services | Sanity |
| 4 | Visa Consultancy Services (cards) | Sanity |
| 5 | Permanent Residency (country cards + blue "Confused about which country for PR?" banner) | Sanity |
| 6 | Immigration Countries | Sanity |
| 7 | Global Opportunity Report (thought bubbles, woman, books, arrow, scribble) | Sanity |
| 8 | Why Choose World Visa | Sanity |
| 9 | Client Experiences (reviews) | Sanity |
| 10 | FAQ (accordion) | Sanity |
| 11 | "Looking for the Best Visa Consultants in Bangalore?" + message form + offices | Code (static) |
| 12 | Map (picture linking to Google Maps) | Code (static) |
| 13 | Footer | Code (static) |

The hero form and the contact form both work. Everything else on the page is display only.

---

## 2. Tech stack

| Area | Choice |
|---|---|
| Framework | Next.js 16 (App Router, TypeScript, Turbopack), React 19 |
| Styling | Tailwind CSS v4 |
| CMS | Sanity (Studio embedded at `/studio`), GROQ, `next-sanity`, `@sanity/image-url` |
| Forms | React `useActionState` + Server Actions |
| Validation | Zod (on the server) |
| Email | Resend |
| Fonts | `next/font/google`: DM Sans (headings, with the optical-size axis) and Plus Jakarta Sans (body) |
| Package manager | pnpm |
| Hosting | Vercel, code on GitHub |

---

## 3. How it works

```
Browser ──► Next.js (server components, cached) ──► Sanity CDN (GROQ)
                │
                ├─ <EnquiryForm> / <ContactForm> (the only client components)
                │        └─► Server Action ─► Zod ─► Resend (2 emails)
                └─ Suspense + PageSkeleton while the CMS data loads
```

### Server components and caching

Every section is a server component. The page fetches the whole `landingPage` document in one cached function (`sanity/lib/queries.ts`):

```ts
export async function getLanding() {
  'use cache'
  cacheLife('minutes')        // Studio edits show up within about a minute
  cacheTag('landing-page')    // lets a webhook invalidate it on demand
  return client.fetch(LANDING_QUERY)
}
```

- `cacheComponents: true` in `next.config.ts` turns on Cache Components and the `"use cache"` directive.
- The fixed parts of the page (navbar, contact, footer) render immediately. The CMS sections stream in inside a `<Suspense>` boundary, with `PageSkeleton` as the fallback. Without the boundary, Next 16 reports that uncached data was accessed outside Suspense.
- One GROQ query returns the whole document: `*[_type == "landingPage"][0]{ hero, consultation, trustedImmigration, services, permanentResidency, countries, globalOpportunity, whyChoose, experiences, faq }`. That is one request and one cache entry.

### Content model

There is a single Sanity document type, `landingPage`, with one object field per section. Each section appears as its own group in Studio. The schema is in `sanity/schemaTypes/landingpage.ts`, and the matching TypeScript types are in `sanity/lib/queries.ts`.

### Images

- Sanity images are turned into URLs with `urlFor()` and shown with `next/image`. `images.remotePatterns` in `next.config.ts` allows `cdn.sanity.io`.
- Small decorative drawings and icons (the arrow, the scribble, feature icons) use `unoptimized`. They are already sized by Sanity, and this avoids the Next.js image optimizer's slow first load and quality loss on thin shapes.

---

## 4. The two forms and the emails

| Form | Where | Files |
|---|---|---|
| Expert visa guidance | Hero (top of the page) | `app/components/EnquiryForm.tsx`, `app/actions.ts`, `app/enquiry-email.ts` |
| Send a message | Contact section | `app/components/ContactForm.tsx`, `app/contact-actions.ts`, `app/contact-email.ts` |

Both follow the same flow:

1. The client component calls a Server Action through `useActionState`.
2. The server checks the fields with Zod:
   - name: at least 2 characters
   - phone: `/^[0-9+\s-]{8,15}$/`
   - email: a valid address
   - hero form: visa service and destination country are required
   - contact form: subject is required, and the message is 5 to 2000 characters
3. Errors come back per field and show under each input.
4. On success the server sends two emails with Resend:
   - **A copy to the team**, with the visitor's address as `replyTo`, so "Reply" answers the visitor.
   - **A confirmation to the visitor**, with a table of what they entered.
5. The team copy must succeed, otherwise the visitor is asked to try again. The confirmation is best effort. If only the confirmation fails, the visitor still sees a success message and the error is logged.

Details worth knowing:

- All values are HTML-escaped before they go into an email body.
- The contact form returns what the visitor typed, so a validation error does not wipe the form. React 19 resets uncontrolled forms after every action, so the fields use `defaultValue` from the returned state. The subject dropdown is re-mounted with a `key`, because React does not update a select's default after the first render.
- The team address is set by `CONTACT_NOTIFY_EMAIL`. If it is not set, both action files use the default written near the top of each file.

### Email setup (Resend)

1. Create an account at resend.com and an API key (permission: **Sending access**).
2. Put it in `.env.local` as `RESEND_API_KEY=...`.
3. **Test sender limit.** Until a domain is verified, mail goes out from `onboarding@resend.dev`, and Resend only delivers to the email address your Resend account was created with. To test, use that address as the visitor's email.
4. **Going live.** Verify a domain in Resend (Domains → Add domain, then add the DNS records). Then set `RESEND_FROM="World Visa <hello@your-domain.com>"` locally and in Vercel.

---

## 5. Responsive design

The Figma frame is 1920px wide and only has a laptop layout. Phone and tablet layouts are my own adaptations.

- **Laptop and up (`xl`, 1280px and above):** the busier sections are laid out in **percentages of the Figma frame**, so they scale with the screen and keep the design's proportions. For the Global Opportunity section the frame is 1919 × 887: every bubble, the woman, the books, the arrow and the scribble is placed as a percentage of that box, and the section height is `min(887px, 46.2vw)`.
- **Phone and tablet:** sections stack. In Global Opportunity the bubbles become staggered rows, then the woman and the books sit in one row with the books overlapping her right side. Her picture ends in a straight cut, so its bottom edge fades out. Above her head a band holds the scribble (coming out of her head, under the last bubble) and the white arrow (over her head, pointing at the books).
- **Text breaks match the design.** In the thought bubbles each text box has its own width so the lines break where they do in Figma (3, 2, 3, 2, 3 lines).
- **No sideways scrolling.** Fixed-width elements are capped with `max-w-full`. For example the red button wraps instead of overflowing on a 393px phone. This was checked at 320, 360, 393, 820, 1280 and 1920px.
- **Blue banner (Permanent Residency):** built from layers: base gradient, blurred glow image, dots image (repeated across the width), a divider line, and the tilted passport picture.

---

## 6. Matching the Figma design

The page was built to match the 1920px Figma frame closely, using **design exports, screenshots and property panels** as the source of truth. The method that worked:

- **Use the real panel values** (position, size, angle, blur, colours) whenever a panel was available. Anything taken from a screenshot instead is marked as an estimate in the code comments.
- **Figma angles are counter-clockwise** for positive values. CSS needs the opposite sign.
- **Rotated layers in Figma report the bounding box**, not the layer's own box. A picture exported from a rotated layer already contains the rotation, so it is shown straight inside the rotated outline.
- **Figma's layer blur value is twice the CSS `blur()`**, so 52.5 becomes `blur(26.25px)`.
- **Screenshot scale.** Frame coordinates are `(screen − origin) ÷ zoom scale`. A 75% browser zoom gave a scale of about 0.755.
- **Compare, don't guess.** I rendered each component in a headless browser and compared it with the design: measured text positions and line counts, and aligned crops of the design and the local site to read off pixel offsets.
- **DM Sans optical sizing.** Figma applies it automatically. Adding `axes: ['opsz']` in `layout.tsx` stopped every large heading from rendering 6–10% too wide.

---

## 7. Getting started

**Requirements:** Node.js 20 or newer, pnpm, a Sanity project, and (for the forms) a Resend API key.

```bash
git clone <repo-url>
cd bangalore-landing-page
pnpm install
cp .env.example .env.local      # then fill in the values below
pnpm dev
```

- Site: http://localhost:3000
- Studio: http://localhost:3000/studio

### Environment variables

| Variable | Needed for | Notes |
|---|---|---|
| Sanity project ID and dataset | Reading content | Use the exact names in `.env.example` (they start with `NEXT_PUBLIC_SANITY_`) |
| `RESEND_API_KEY` | Both forms | Required. Without it the forms show "We could not send…" |
| `RESEND_FROM` | Both forms | Optional. Defaults to `World Visa <onboarding@resend.dev>`. Needs a verified domain for real visitors |
| `CONTACT_NOTIFY_EMAIL` | Both forms | Optional. Where the team copy goes. Defaults to the address in the code |

Restart `pnpm dev` after changing `.env.local`. Next.js only reads it on start.

### Files you must add yourself (images in `public/images/`)

| File | Used by |
|---|---|
| `logo.png` | Navbar and footer |
| `map.png` | Map section (export of the Figma rectangle, 1920 × 645) |
| `contact-skyline.png` | Faint skyline behind the contact form |
| `banner-glow.png` | Glow behind the blue banner |

### Commands

```bash
pnpm dev      # development server
pnpm build    # production build (run this before every deploy)
pnpm start    # run the production build
```

---

## 8. Editing content in Sanity

1. Open `/studio` and choose the **Landing Page** document.
2. Open a section group and edit the text or upload images.
3. Click **Publish**. Drafts never appear on the site.
4. Wait about a minute and hard-refresh the page (Ctrl+Shift+R). The cache holds the old content briefly.

Good to know:

- **Global Opportunity** has fields for the bubble texts, the bubble picture, the woman, the books, the white arrow and the scribble (the last two should be transparent PNGs).
- **Blue banner** has the passport picture and the dots picture. The passport export already contains its tilt.
- **FAQ**: each question has an Answer box. Answers open when the visitor clicks the question.
- Most image fields are optional. If one is empty, that picture is simply not shown.

---

## 9. Deploying

**Branches**

| Branch | Holds |
|---|---|
| `master` | The complete application (this is what gets deployed) |
| `branch-3` | Snapshot of the first sections that were originally on `master` |
| `partial` | The branch the rest of the page was built on (same code as `master`) |

**Vercel checklist**

1. Import the GitHub repo and deploy from `master`.
2. Add the environment variables: the Sanity ones, `RESEND_API_KEY`, and optionally `RESEND_FROM` and `CONTACT_NOTIFY_EMAIL`.
3. In Sanity (manage.sanity.io, project → API → CORS origins), add the Vercel URL so Studio works there.
4. In Resend, verify a domain and set `RESEND_FROM` so real visitors get the confirmation.
5. Redeploy after changing any variable.
6. Run `pnpm build` locally first. It catches type errors that `pnpm dev` does not.

---

## 10. Difficulties and how I solved them

| Difficulty | Cause | Solution |
|---|---|---|
| Text, buttons and form looked too small | Measured from 1366px screenshots of a 1920px design | Used the real Figma values from the property panels |
| Matching exact pixel values from a 1920px design | Measurements taken from scaled screenshots drift | Used the property panel values where available, and measured and compared renders against the design for the rest (section 6) |
| Passport picture tilted the wrong way, then too small | Figma angles are counter-clockwise, and the export already had the tilt baked in | Flipped the sign, then showed the picture straight in the rotated outline box |
| Glow and dots looked far weaker than the design | The exports already carried their own fade, and Figma's blur is double CSS | Used the exported glow image with `blur(26.25px)` and full-opacity dots |
| Headings rendered too wide | DM Sans optical sizing was off | `axes: ['opsz']` in the font setup |
| Global Opportunity looked "poorly constructed" | Bubble sizes, mirroring and the woman's position were estimates | Measured each element against the design, then placed everything in percentages of the 1919 × 887 frame with per-bubble text widths |
| Arrow and scribble were missing | They were never in the code | Added them as Sanity image fields so they can be changed without a deploy |
| Page scrolled sideways on a phone | A `nowrap` button was 25px wider than the screen | `max-w-full`, smaller padding and wrapping text on small screens |
| Woman and books looked wrong on a phone | Flat-cut picture floating in the middle of the section | One row with overlap, a fade on her bottom edge, and a band for the arrow and scribble |
| Edits in Studio did not show up | The data is cached for a minute | Wait, then hard-refresh. A webhook revalidation route is listed as a next step |
| Contact form did nothing | It was a static mock-up | Made it a real form with a Server Action, Zod and Resend |
| Form fields cleared after a validation error | React 19 resets uncontrolled forms after every action | Returned the typed values and used `defaultValue` (and a `key` on the select) |
| Resend refused to send to some addresses | The test sender only delivers to the account owner | Team copy is required, the visitor confirmation is best effort; verify a domain for production |
| "Module not found" errors in the editor | Stale TypeScript server, or a package not installed yet | Restart the TS server, run `pnpm add resend zod`, delete `.next` and restart |
| `.next` could not be deleted on Windows | The dev server was still running | Stop it first, then `Remove-Item -Recurse -Force .next` |
| Two branches with almost the same name | `Partial` and `partial` can both exist on GitHub, but Windows ignores case | Keep one name, delete the other with `git push origin --delete Partial` |
| Needed the finished code on `master`, old code kept | Early sections had been pushed to `master` | Saved old `master` as `branch-3`, then reset `master` to the full app and force-pushed with `--force-with-lease` |

---

## 11. What I enjoyed and learned

_This is a draft in my own words and can be edited._

- **Turning a flat design into working code.** Measuring a screenshot, working out the exact pixel positions and then seeing the page line up with the design was the most satisfying part.
- **Building a content model, not just a page.** Putting almost everything into Sanity, so the team can change text and pictures without touching code, felt like building a real product.
- **Server Actions and email.** Seeing a form submission arrive in an inbox, with a clean confirmation going back to the visitor, made the whole stack feel connected.
- **Small details that matter.** Optical font sizing, line breaks that match the design, and a bottom edge that fades instead of looking cut off.
- **Learning from every bug.** Cache timing, React's form reset, stale editor errors and Git branch names on Windows were all small problems that taught me something I will reuse.

---

## 12. Known limitations and next steps

- **Revalidation webhook.** Add a small route that calls `revalidateTag('landing-page', 'max')` when Sanity publishes, so edits go live instantly instead of within a minute.
- **Resend domain.** Verify the company's domain so visitors receive confirmation emails.
- **Navbar differs from Figma.** The links and the call-to-action button text are not the same as the design. The navbar is a hand-written file, left as it was.
- **Some values are estimates.** The right end of the blue banner's gradient, the repeated positions of the dots layer, and the placement of three of the thought bubbles were measured from screenshots because no property panel was available.
- **Phone and tablet layouts are my own design**, since Figma only had the laptop view.
- **Spam protection.** The forms have no rate limit or CAPTCHA yet.
- **Tests.** There are no automated tests. Checks were done by rendering in a headless browser and comparing with the design.

---

## 13. Troubleshooting

| Symptom | Try this |
|---|---|
| Published in Studio but the site did not change | Wait about a minute, then Ctrl+Shift+R. Check that the field is published (the Publish button is greyed out) |
| Red "Cannot find module" in VS Code, but the app runs | Ctrl+Shift+P → "TypeScript: Restart TS Server". Run `pnpm exec tsc --noEmit` for the real answer |
| Form says "We could not send…" | Check `RESEND_API_KEY` in `.env.local`, restart `pnpm dev`, and read the `[enquiry]` or `[contact]` line in the terminal |
| Email never arrives | With the test sender, use your Resend account email. Check Spam |
| Images from Sanity do not load | Check `images.remotePatterns` for `cdn.sanity.io` in `next.config.ts` |
| Page loads on laptop but not on a phone over the network | Add the dev origin to `allowedDevOrigins` in `next.config.ts` |
| Layout looks different from the design | Reset browser zoom to 100% before comparing |

---

## 14. Project structure

```
app/
  components/
    Navbar.tsx, NavUserButton.tsx   static header with the account icon
    Hero.tsx                        hero + renders EnquiryForm
    EnquiryForm.tsx                 client component (hero form)
    Trusted.tsx                     slanted photo group
    Services.tsx                    service cards + button
    PermanentResidency.tsx          country cards + blue banner
    Countries.tsx, CountryCard.tsx  immigration countries
    GlobalOpportunity.tsx           bubbles, woman, books, arrow, scribble
    WhyChoose.tsx                   why-choose cards
    Experiences.tsx                 reviews
    Faq.tsx                         accordion (HTML <details>, no JavaScript)
    Contact.tsx, ContactForm.tsx    contact block, offices, map; message form (client)
    PageSkeleton.tsx                loading state
    ui.tsx                          shared button style and arrow icon
  Footer.tsx                        footer
  actions.ts, enquiry-email.ts      hero form: Server Action and email templates
  contact-actions.ts, contact-email.ts   contact form: Server Action and email templates
  layout.tsx                        fonts and page metadata
  page.tsx                          composes the sections inside <Suspense>
  studio/                           embedded Sanity Studio
sanity/
  lib/                              client, urlFor, cached getLanding(), types
  schemaTypes/                      landingPage schema
public/images/                      logo, map, skyline, glow and other static pictures
next.config.ts                      cacheComponents, remotePatterns, allowedDevOrigins
```

---

## 15. Security notes

- Never commit `.env.local`. Check `git status` before every commit.
- Secrets must **not** start with `NEXT_PUBLIC_`, because that prefix sends the value to the browser.
- If a key or token is ever pasted into a chat, a screenshot or a commit, delete it and create a new one (Resend → API keys; Sanity → API tokens).
- Visitors' details are sent by email and logged on the server. Nothing is stored in a database.