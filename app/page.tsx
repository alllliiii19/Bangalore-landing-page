import { Suspense } from 'react'
import { getLanding } from '@/sanity/lib/queries'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Trusted from './components/Trusted'
import Services from './components/Services'
import PermanentResidency from './components/PermanentResidency'
import Countries from './components/Countries'
import GlobalOpportunity from './components/GlobalOpportunity'
import WhyChoose from './components/WhyChoose'
import Experiences from './components/Experiences'
import Faq from './components/Faq'
import Contact from './components/Contact'
import Footer from './Footer'
import PageSkeleton from './components/PageSkeleton'

export default function Page() {
  return (
    <>
      <Navbar />
      <Suspense fallback={<PageSkeleton />}>
        <Content />
      </Suspense>
      <Contact />
      <Footer />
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
      <PermanentResidency data={data.permanentResidency} />
      <Countries data={data.countries} />
      <GlobalOpportunity data={data.globalOpportunity} />
      <WhyChoose data={data.whyChoose} />
      <Experiences data={data.experiences} />
      <Faq data={data.faq} />
    </>
  )
}