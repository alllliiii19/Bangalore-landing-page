# Bangalore Landing Page

A pixel-matched landing page for **World Visa** (visa consultancy, Bangalore), built from a Figma design with **Next.js 16** and **Sanity CMS**. The navbar is static. Every other section is editable from Sanity Studio. The enquiry form is the only interactive piece.

---

## 1. Stack

| Area | Choice |
|---|---|
| Framework | Next.js 16 (App Router, TypeScript), Turbopack |
| Styling | Tailwind CSS v4 |
| CMS | Sanity (embedded Studio at `/studio`), GROQ, `next-sanity`, `@sanity/image-url` |
| Validation | Zod (server-side) |
| Fonts | `next/font/google`: DM Sans (headings), Plus Jakarta Sans 500 (body) |
| Package manager | pnpm |

## 2. Scope

| Section | Behaviour | Data |
|---|---|---|
| Navbar | Static. Links, profile and CTA are non-functional. Logo is a local file. | None |
| Hero + enquiry form | Background image, heading, description, two buttons, form | Sanity |
| Trusted Immigration Services | Heading, 3 paragraphs, slanted photo with decorative shapes | Sanity |
| Visa Consultancy Services | Heading, description, 7 non-clickable cards, CTA button | Sanity |

Rules the build follows:

- Only the enquiry form is functional. Submissions are validated and `console.log`ged. **Nothing is stored in Sanity or any database.**
- Hero "Book Your Consultation" is disabled on laptop (`lg+`) and scrolls to the form on mobile. "Explore Visa Services" is a dead button.
- The Services "Book Your Consultation" button scrolls to the form on **every** screen size.
- Content never exceeds 1400px at any browser zoom: all sections share one centered `max-w-[1400px]` container.

## 3. Architecture

```
Browser ──► Next.js (server components, cached) ──► Sanity CDN (GROQ)
                 │
                 └─ <EnquiryForm> (only client component) ──► Server Action ──► Zod ──► console.log
```

### Server components and caching

Everything except the form is a server component. Data is fetched once per page in a single cached function (`sanity/lib/queries.ts`):

```ts
export async function getLanding() {
  'use cache'
  cacheLife('minutes')
  cacheTag('landing-page')
  return client.fetch(LANDING_QUERY)
}
```

- `cacheComponents: true` in `next.config.ts` enables Cache Components and the `"use cache"` directive.
- The page renders the shell (navbar) statically and streams the CMS content inside a `<Suspense>` boundary, because the data access happens in an async child component. Without the boundary, Next 16 throws "uncached data accessed outside Suspense" errors.
- A single GROQ query pulls the whole `landingPage` document: `*[_type == "landingPage"][0]{ hero, consultation, trustedImmigration, services }`. One round trip, one cache entry.
- `cacheTag('landing-page')` allows on-demand invalidation. In Next 16 the call is `revalidateTag('landing-page', 'max')`. The second argument is required.

### Content model

One Sanity document type, `landingPage`, with four object fields: `hero`, `consultation`, `trustedImmigration`, `services`. Each section is one group in Studio. Cards in `services.cards` are an array of objects (icon, alt text, optional number, title, description). If a card's number is empty, the component auto-numbers it `01, 02, 03…`.

A `preview` on the document makes it appear as "Landing Page" in the Studio list. Heading, labels and dropdown options are all CMS fields, with Figma wording as code fallbacks.

### The enquiry form

- Client component using `useActionState(submitEnquiry, initialState)`.
- Server Action in `app/actions.ts` parses `FormData` with a Zod schema:
  - name: min 2 characters
  - phone: `/^[0-9+\s-]{8,15}$/`
  - email: valid email
  - service and destination country: required
- Returns `{ ok, message, errors }`. Per-field errors render under each input. On success the validated payload is logged server-side: `console.log('[enquiry]', data)`.
- The form is `noValidate` so Zod is the single source of truth. The dropdown uses a native `<select required>` styled with `appearance-none` and a custom chevron.
- Anchor target: `id="enquiry-form"` with `scroll-mt-6`.

## 4. Responsive and layout decisions

- **Design width mismatch.** The Figma frame is 1920px wide, while it is viewed at about 1366px on a laptop. Sizes were taken from the real Figma values and not from scaled screenshots. Measuring from scaled screenshots made the first version's text, buttons and form too small.
- **Hero** fills the viewport (`min-h-[calc(100svh-70px)]`), with the Sanity image as background and a white fade at the bottom. Grid: `lg:grid-cols-[1fr_400px]`, text left, form right.
- **Trusted section image.** The photo, the red block, the pink strip and the light panel all sit in one `aspect-[724/487]` box. Their positions and sizes are percentages, so the whole group scales together at any zoom. The slant is a `-skew-x-[16deg]` on the frame with a counter-skew (`skew-x-[16deg]`) on the inner image so the photo stays upright. Below `xl` it falls back to a plain rounded photo under the text.
- **Services cards** use `flex flex-wrap justify-center` with explicit basis widths (`calc((100%-60px)/4)` on laptop, 2 per row on tablet, 1 on phone). That gives 4 on the first row and the last 3 centered, with no grid hacks.

## 5. Problems hit and how they were solved

| Problem | Cause | Fix |
|---|---|---|
| Text, buttons and form too small | Measured against 1366px screenshots of a 1920px design | Used true Figma values (18px body, 24px headings, 54px buttons) |
| Image section "not changing" / looked wrong | Browser was zoomed to 80% | Rebuilt the group in percentages so it scales with zoom |
| Layout shifted after patching | Piecemeal edits to Hero/Form | Rewrote both components in full with one shared container |
| Cache Components errors | Dynamic data accessed outside `<Suspense>` | Moved fetch into an async child inside `<Suspense>`; cached the fetch with `"use cache"` |
| `.next` could not be deleted on Windows | Dev server still running | Stop node processes, then delete `.next` |
| Not loading on phone | Next.js blocks unknown dev origins | ngrok tunnel + `allowedDevOrigins` in `next.config.ts` |
| Sanity images blocked | `next/image` needs an allowed host | `images.remotePatterns` for `cdn.sanity.io` |
| SVG icons from Sanity | `next/image` optimization does not suit SVG | Service icons use `unoptimized` |
| Studio showed `hero: {…}` as title | Missing document preview | Added `preview.prepare` returning "Landing Page" |
| Heading unchanged after code change | Heading is CMS content, not code | Edit in Studio and click **Publish** |

## 6. Run locally

```bash
pnpm install
cp .env.example .env.local     # fill in your Sanity values
pnpm dev
```

- Site: http://localhost:3000
- Studio: http://localhost:3000/studio

Studio workflow: open the single **Landing Page** document, edit sections, then **Publish**. Drafts are not visible on the site. Because of the cache, changes appear within about a minute.

Testing on a phone: run `ngrok http 3000` and add the ngrok domain to `allowedDevOrigins` in `next.config.ts`.

## 7. Environment variables

See `.env.example`. Never commit `.env.local`. Any secret (for example a webhook revalidation secret) must **not** be prefixed with `NEXT_PUBLIC_`, since that prefix ships the value to the browser.

## 8. Project structure

```
app/
  components/
    Navbar.tsx        static header
    Hero.tsx          hero + renders the form
    EnquiryForm.tsx   the only client component
    Trusted.tsx       slanted photo group
    Services.tsx      7 cards + CTA
  actions.ts          Zod-validated Server Action
  layout.tsx          fonts (DM Sans, Plus Jakarta Sans)
  page.tsx            composes sections inside <Suspense>
sanity/
  lib/                client, urlFor image helper, cached getLanding()
  schemaTypes/        landingPage schema
next.config.ts        cacheComponents, remotePatterns, allowedDevOrigins
```

## 9. Possible next steps

- Webhook from Sanity that calls `revalidateTag('landing-page', 'max')` for instant updates instead of the minute-level cache.
- Send enquiries to email or a CRM instead of `console.log`.
- Rate limiting or a honeypot field on the form.
- Add `scroll-behavior: smooth` for the "Book" buttons.