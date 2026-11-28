import type { Landing } from '@/sanity/lib/queries'
import CountryCard from './CountryCard'
import { redButton } from './ui'

export default function Countries({ data }: { data?: Landing['countries'] }) {
  if (!data) return null
  return (
    <section className="bg-white pb-14 pt-6 lg:pb-20 lg:pt-10">
      <div className="mx-auto w-full max-w-[1578px] px-6">
        <div className="mx-auto text-center">
          <h2 className="mx-auto max-w-[760px] font-[family-name:var(--font-dm-sans)] text-[30px] font-semibold leading-[1.1] text-[#222222] lg:text-[43px]">
            {data.heading}
          </h2>
          <div className="mx-auto mt-4 max-w-[1300px] space-y-4 font-[family-name:var(--font-jakarta)] text-[18px] font-medium leading-6 text-[#5B667F]">
            {data.paragraphs?.map((p, i) => <p key={i}>{p}</p>)}
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {data.cards?.map((card) => <CountryCard key={card._key} card={card} />)}
        </div>

        {data.buttonLabel && (
          <div className="mt-8 flex justify-center">
            {/* not linked anywhere (no countries page yet) */}
            <button
              type="button"
              className={redButton}
            >
              {data.buttonLabel}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}