import { useEffect, useState } from 'react'
import { BackToGallery, ContactForm } from './shared'
import {
  NAME, ROLE, CITY, LEDE, DISCIPLINES, WORK, SYSTEMS_TITLE, SYSTEMS_BODY,
  SYSTEMS_LINE, CONTACT_TITLE, CONTACT_BODY, PLACEHOLDER_NOTE,
} from '@/content'

/*
  SLATE AND TIMECODE — the broadcast slate: white rule on black, take numbers,
  and a running clock burnt into the corner. Every section is stamped with when
  it happened, because in this trade the time IS the record.

  The clock runs on real time at 25 fps and stops for reduced motion; a burn-in
  that never moves is a still of a slate, not a slate.
*/

const burn = 'font-mono text-[10px] uppercase tracking-[0.2em] text-[#ff3b30]'
const label = 'font-mono text-[10px] uppercase tracking-[0.2em] text-[#9a9a9a]'

function Timecode() {
  const [tc, setTc] = useState('01:12:44:00')

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    const id = window.setInterval(() => {
      frame += 1
      const f = frame % 25
      const s = Math.floor(frame / 25) % 60
      const m = 12 + Math.floor(frame / 1500)
      setTc(
        `01:${String(m % 60).padStart(2, '0')}:${String(44 + s > 59 ? (44 + s) % 60 : 44 + s).padStart(2, '0')}:${String(f).padStart(2, '0')}`,
      )
    }, 40)
    return () => window.clearInterval(id)
  }, [])

  return <span className={`${burn} tnum`}>{tc}</span>
}

export function Slate() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#dcdcdc]">
      <BackToGallery />

      <header className="border-b-2 border-[#efefef]">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-3 sm:px-8">
          <h1 className="font-mono text-sm uppercase tracking-[0.24em] text-[#efefef]">{NAME}</h1>
          <Timecode />
        </div>
      </header>

      <main>
        <section className="border-b-2 border-[#efefef]">
          <div className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 sm:py-20">
            <div className="border-2 border-[#efefef]">
              <div className="grid grid-cols-2 divide-x-2 divide-[#efefef] border-b-2 border-[#efefef] sm:grid-cols-4">
                {[
                  ['Prod', 'Akhil Sekhar'],
                  ['Roll', 'A014'],
                  ['Scene', 'Riyadh'],
                  ['Take', '04'],
                ].map(([k, v]) => (
                  <div key={k} className="px-4 py-3">
                    <span className={label}>{k}</span>
                    <span className="mt-1 block font-mono text-sm uppercase tracking-[0.1em] text-[#efefef]">{v}</span>
                  </div>
                ))}
              </div>
              <div className="px-5 py-10 sm:px-8 sm:py-16">
                <h2 className="max-w-[14ch] text-balance text-[clamp(2.4rem,8vw,6rem)] font-semibold uppercase leading-[0.9] tracking-[-0.02em] text-[#efefef]">
                  {ROLE}
                </h2>
                <p className="mt-8 max-w-[50ch] text-[16px] leading-[1.8] text-[#a8a8a8]">{LEDE}</p>
                <a
                  href="#contact"
                  className="mt-9 inline-block border-2 border-[#efefef] px-8 py-3.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#efefef] transition-colors hover:bg-[#ff3b30] hover:border-[#ff3b30] hover:text-[#0a0a0a]"
                >
                  Roll sound
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1400px] px-5 sm:px-8">
          {DISCIPLINES.map((d, i) => (
            <article key={d.id} className="grid gap-6 border-b border-[#2a2a2a] py-12 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-3">
                <span className={label}>Take {String(i + 1).padStart(2, '0')}</span>
                <span className={`${burn} tnum mt-2 block`}>01:{String(12 + i * 7).padStart(2, '0')}:00:00</span>
              </div>
              <h3 className="max-w-[18ch] text-balance text-2xl font-semibold uppercase leading-[1.08] text-[#efefef] lg:col-span-4 sm:text-3xl">
                {d.title}
              </h3>
              <div className="lg:col-span-5">
                <p className="max-w-[64ch] text-[15px] leading-[1.8] text-[#a8a8a8]">{d.body}</p>
                <p className={`${burn} mt-4`}>{d.line}</p>
              </div>
            </article>
          ))}
        </section>

        <section className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="text-3xl font-semibold uppercase tracking-[-0.01em] text-[#efefef] sm:text-4xl">
              Shot list
            </h2>
            <p className={`${burn} max-w-[46ch] leading-relaxed`}>{PLACEHOLDER_NOTE}</p>
          </div>

          <ul className="mt-8 border-t-2 border-[#efefef]">
            {WORK.map((w, i) => (
              <li key={w.name} className="grid gap-3 border-b border-[#2a2a2a] py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6">
                <span className={`${label} tnum sm:col-span-1`}>{String(i + 1).padStart(2, '0')}</span>
                <span className={`${label} sm:col-span-2`}>{w.kind}</span>
                <h3 className="text-lg font-semibold uppercase leading-tight text-[#efefef] sm:col-span-4">
                  {w.name}
                </h3>
                <p className="max-w-[42ch] text-[14px] leading-relaxed text-[#a8a8a8] sm:col-span-3">{w.note}</p>
                <span className={`${burn} tnum sm:col-span-2 sm:text-right`}>{w.figure}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="border-y-2 border-[#efefef] bg-[#121212]">
          <div className="mx-auto grid max-w-[1400px] gap-8 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:gap-12">
            <h2 className="max-w-[18ch] text-balance text-2xl font-semibold uppercase leading-[1.12] text-[#efefef] lg:col-span-5 sm:text-3xl">
              {SYSTEMS_TITLE}
            </h2>
            <div className="lg:col-span-7">
              <p className="max-w-[64ch] text-[15px] leading-[1.8] text-[#a8a8a8]">{SYSTEMS_BODY}</p>
              <p className="mt-5 max-w-[64ch] border-t border-[#2a2a2a] pt-5 text-[15px] leading-[1.8] text-[#dcdcdc]">
                {SYSTEMS_LINE}
              </p>
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <h2 className="max-w-[14ch] text-balance text-[clamp(2.2rem,5.6vw,3.8rem)] font-semibold uppercase leading-[0.96] text-[#efefef]">
                {CONTACT_TITLE}
              </h2>
              <p className="mt-6 max-w-[52ch] text-[15px] leading-[1.8] text-[#a8a8a8]">{CONTACT_BODY}</p>
            </div>
            <ContactForm
              className="flex flex-col gap-5 border-2 border-[#efefef] p-6 sm:p-8 lg:col-span-6"
              labelClass={label}
              fieldClass="w-full border border-[#3a3a3a] bg-[#0a0a0a] px-3 py-2.5 text-[#efefef] placeholder:text-[#6f6f6f] focus-visible:outline-2 focus-visible:outline-[#ff3b30]"
              buttonClass="w-full bg-[#efefef] px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#0a0a0a] transition-colors hover:bg-[#ff3b30] hover:text-[#efefef]"
              errorClass="font-mono text-[11px] text-[#ff3b30]"
            />
          </div>
        </section>
      </main>

      <footer className="border-t-2 border-[#efefef]">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-2 px-5 py-6 sm:flex-row sm:justify-between sm:px-8">
          <span className={label}>{NAME} · {CITY}</span>
          <span className={label}>End of roll</span>
        </div>
      </footer>
    </div>
  )
}
