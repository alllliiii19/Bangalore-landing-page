import { cacheLife, cacheTag } from 'next/cache'
import { groq } from 'next-sanity'
import type { SanityImageSource } from '@sanity/image-url'
import { client } from './client'

// Matches sanity/schemaTypes/landingpage.ts. Optional fields can be empty in Studio.
export type ServiceCard = {
  _key: string
  title: string
  description?: string
  number?: string
  icon?: SanityImageSource
  iconAlt?: string
}

export type Landing = {
  hero?: {
    heading: string; description?: string; image?: SanityImageSource; imageAlt?: string
    primaryButtonLabel?: string; secondaryButtonLabel?: string
  }
  consultation?: {
    heading: string; nameLabel?: string; phoneLabel?: string; emailLabel?: string
    visaServiceLabel?: string; visaServices?: string[]
    destinationLabel?: string; destinations?: string[]; submitButtonLabel?: string
  }
  trustedImmigration?: { heading: string; paragraphs?: string[]; image?: SanityImageSource; imageAlt?: string }
  services?: { heading: string; description?: string; buttonLabel?: string; cards?: ServiceCard[] }
}

export const LANDING_QUERY = groq`*[_type == "landingPage"][0]{ hero, consultation, trustedImmigration, services }`

export async function getLanding() {
  'use cache'
  cacheLife('minutes') // edits in Studio show up within about a minute; use 'hours' later
  cacheTag('landing-page') // for on-demand revalidation via webhook
  return client.fetch<Landing | null>(LANDING_QUERY)
}