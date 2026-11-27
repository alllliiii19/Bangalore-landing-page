import { Suspense } from 'react'
import { getLanding } from '@/sanity/lib/queries'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Trusted from './components/Trusted'
import Services from './components/Services'

export default function Page() {
  return (
    <>
      <Navbar />
      <Suspense fallback={<div className="min-h-[560px] bg-sky-100" />}>
        <Content />
      </Suspense>
    </>
  )
}

async function Content() {
  const data = await getLanding()
  if (!data) return <p className="p-10 text-center">Landing page content isn’t published in Sanity yet.</p>
  return (
    <>
      <Hero hero={data.hero} form={data.consultation} />
      <Trusted data={data.trustedImmigration} />
      <Services data={data.services} />
    </>
  )
}