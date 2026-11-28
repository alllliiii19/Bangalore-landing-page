// Loading state shown while the Sanity content is fetched.
// Uses the same section height, container and column sizes as the real Hero, so nothing jumps when the content arrives.
const bar = 'rounded-full bg-slate-300/70'

export default function PageSkeleton() {
  return (
    <div role="status" aria-busy="true" aria-label="Loading page content" className="animate-pulse">
      {/* hero */}
      <section className="relative flex min-h-[560px] items-center overflow-hidden bg-sky-100 lg:min-h-[745px]">
        <div className="relative mx-auto grid w-full max-w-[1578px] gap-10 px-6 py-12 lg:grid-cols-[1fr_524px] lg:items-center">
          <div>
            <div className={`${bar} h-[42px] w-[85%] max-w-[540px] lg:h-[52px]`} />
            <div className={`${bar} mt-4 h-[42px] w-[60%] max-w-[360px] lg:h-[52px]`} />
            <div className="mt-6 space-y-3">
              <div className={`${bar} h-4 w-full max-w-[560px]`} />
              <div className={`${bar} h-4 w-[92%] max-w-[520px]`} />
              <div className={`${bar} h-4 w-[70%] max-w-[390px]`} />
            </div>
            <div className="mt-7 flex flex-wrap gap-4">
              <div className="h-[59px] w-[250px] rounded-full bg-slate-300/80" />
              <div className="h-[59px] w-[250px] rounded-full bg-white/80" />
            </div>
          </div>
          <div className="rounded-[20px] border border-sky-200 bg-white px-5 py-6 shadow-[0_8px_30px_rgba(30,80,140,0.12)] lg:px-[34px] lg:py-[31px]">
            <div className={`${bar} mb-6 h-7 w-[60%]`} />
            <div className="space-y-5">
              {[0, 1, 2, 3, 4].map((i) => (
                <div key={i} className="h-[48px] w-full rounded-xl bg-slate-200/80" />
              ))}
            </div>
            <div className="mt-6 h-[59px] w-[220px] rounded-full bg-slate-300/80" />
          </div>
        </div>
      </section>

      {/* first sections below the hero */}
      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto w-full max-w-[1578px] px-6">
          <div className={`${bar} mx-auto h-10 w-[70%] max-w-[560px]`} />
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-[220px] rounded-2xl bg-slate-100" />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}