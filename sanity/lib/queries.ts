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

export type CountryCardData = {
  _key: string
  name: string
  description?: string
  linkLabel?: string
  flag?: SanityImageSource
  flagAlt?: string
  image?: SanityImageSource
  imageAlt?: string
}

export type FeatureItem = { _key: string; text: string; icon?: SanityImageSource; iconAlt?: string }

export type WhyCard = {
  _key: string
  title: string
  description?: string
  number?: string
  icon?: SanityImageSource
  iconAlt?: string
}

export type Review = {
  _key: string
  name: string
  subtitle?: string
  rating?: number
  text?: string
  photo?: SanityImageSource
  photoAlt?: string
}

export type FaqItem = { _key: string; question: string; answer?: string }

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
  permanentResidency?: {
    heading: string
    description?: string
    cards?: CountryCardData[]
    banner?: {
      heading?: string; description?: string; buttonLabel?: string
      image?: SanityImageSource; imageAlt?: string; backgroundImage?: SanityImageSource
    }
  }
  countries?: { heading: string; paragraphs?: string[]; cards?: CountryCardData[]; buttonLabel?: string }
  globalOpportunity?: {
    heading: string
    highlight?: string
    description?: string
    items?: FeatureItem[]
    buttonLabel?: string
    backgroundImage?: SanityImageSource
    bubbles?: string[]
    bubbleImage?: SanityImageSource
    personImage?: SanityImageSource
    personAlt?: string
    booksImage?: SanityImageSource
    booksAlt?: string
    arrowImage?: SanityImageSource
    scribbleImage?: SanityImageSource
  }
  whyChoose?: {
    heading: string
    description?: string
    cards?: WhyCard[]
    image?: SanityImageSource
    imageAlt?: string
  }
  experiences?: { heading: string; description?: string; reviews?: Review[] }
  faq?: { heading: string; highlight?: string; items?: FaqItem[] }
}

export const LANDING_QUERY = groq`*[_type == "landingPage"][0]{ hero, consultation, trustedImmigration, services, permanentResidency, countries, globalOpportunity, whyChoose, experiences, faq }`

export async function getLanding() {
  'use cache'
  cacheLife('minutes') // edits in Studio show up within about a minute; use 'hours' later
  cacheTag('landing-page') // for on-demand revalidation via webhook
  return client.fetch<Landing | null>(LANDING_QUERY)
}