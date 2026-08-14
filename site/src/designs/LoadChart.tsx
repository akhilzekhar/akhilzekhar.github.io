import { BackToGallery, ContactForm } from './shared'
import {
  NAME, ROLE, CITY, LEDE, DISCIPLINES, WORK, SYSTEMS_TITLE, SYSTEMS_BODY,
  SYSTEMS_LINE, CONTACT_TITLE, CONTACT_BODY, PLACEHOLDER_NOTE,
} from '@/content'

/*
  LOAD CHART — steel, shackles and working load limits. The unglamorous
  arithmetic that keeps a wall in the air: hatched sections, hairline
  dimension rules, and safety yellow reserved for limits alone. Everything
  weighs something and the page says how much.
*/

const spec = 'font-mono text-[10px] uppercase tracking-[0.16em] text-[#8a8f95]'
const limit = 'font-mono text-[10px] uppercase tracking-[0.16em] text-[#ffc400]'

function Dim({ label }: { label: string }) {
  return (
    <div aria-hidden className="flex items-center gap-2">
      <span className="h-px flex-1 bg-[#8a8f95]" />
      <span className={spec}>{label}</span>
      <span className="h-px flex-1 bg-[#8a8f95]" />
    </div>
  )
}

const hatch = {
  backgroundImage:
    'repeating-linear-gradient(45deg, rgba(185,188,192,0.16) 0 2px, transparent 2px 8px)',
}

export function LoadChart() {
  return (
    <div className="min-h-screen bg-[#161718] text-[#d7dade]">
      <BackToGallery />

      <header className="border-b border-[#2c2f33]">
        <div className="mx-auto flex max-w-[1360px] items-center justify-between px-5 py-4 sm:px-8">
          <h1 className="text-lg font-semibold uppercase tracking-[0.1em] text-[#f1f3f5]">{NAME}</h1>
          <span className={limit}>WLL 1000 kg · SF 8:1</span>
        </div>
      </header>

      <main>
        <section className="border-b border-[#2c2f33]" style={hatch}>
          <div className="mx-auto max-w-[1360px] px-5 py-16 sm:px-8 sm:py-24">
            <Dim label="span 12.0 m" />
            <h2 className="mt-8 max-w-[15ch] text-balance text-[clamp(2.4rem,7.4vw,5.6rem)] font-semibold uppercase leading-[0.94] tracking-[-0.02em] text-[#f1f3f5]">
              Everything up there weighs something
            </h2>
            <div className="mt-8 grid gap-8 border-t border-[#2c2f33] pt-8 lg:grid-cols-12">
              <p className="max-w-[52ch] text-[16px] leading-[1.8] text-[#a5aab0] lg:col-span-7">{LEDE}</p>
              <div className="flex flex-col gap-3 lg:col-span-5">
                <div className="flex justify-between border-b border-[#2c2f33] pb-2">
                  <span className={spec}>Discipline</span>
                  <span className={spec}>{ROLE}</span>
                </div>
                <div className="flex justify-between border-b border-[#2c2f33] pb-2">
                  <span className={spec}>Base</span>
                  <span className={spec}>{CITY}</span>
                </div>
                <div className="flex justify-between border-b border-[#2c2f33] pb-2">
                  <span className={spec}>Heaviest run</span>
                  <span className={limit}>240 cabinets</span>
                </div>
                <a
                  href="#contact"
                  className="mt-3 inline-block border border-[#ffc400] px-7 py-3.5 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-[#ffc400] transition-colors hover:bg-[#ffc400] hover:text-[#161718]"
                >
                  Check the load
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1360px] px-5 sm:px-8">
          {DISCIPLINES.map((d, i) => (
            <article key={d.id} className="grid gap-6 border-b border-[#2c2f33] py-12 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-4">
                <span className={spec}>Point {String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-3 max-w-[16ch] text-balance text-2xl font-semibold uppercase leading-[1.08] text-[#f1f3f5] sm:text-3xl">
                  {d.title}
                </h3>
              </div>
              <p className="max-w-[66ch] text-[15px] leading-[1.8] text-[#a5aab0] lg:col-span-6">{d.body}</p>
              <p className={`${limit} lg:col-span-2`}>{d.line}</p>
            </article>
          ))}
        </section>

        <section className="mx-auto max-w-[1360px] px-5 py-14 sm:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="text-3xl font-semibold uppercase tracking-[-0.01em] text-[#f1f3f5] sm:text-4xl">
              Rigged
            </h2>
            <p className={`${limit} max-w-[46ch] leading-relaxed`}>{PLACEHOLDER_NOTE}</p>
          </div>

          <ul className="mt-8 border-t border-[#2c2f33]">
            {WORK.map((w) => (
              <li key={w.name} className="grid gap-3 border-b border-[#2c2f33] py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6">
                <span className={`${spec} sm:col-span-2`}>{w.kind}</span>
                <h3 className="text-lg font-semibold uppercase leading-tight text-[#f1f3f5] sm:col-span-4">
                  {w.name}
                </h3>
                <p className="max-w-[44ch] text-[14px] leading-relaxed text-[#a5aab0] sm:col-span-3">{w.note}</p>
                <span className={`${limit} tnum sm:col-span-2`}>{w.figure}</span>
                <span className={`${spec} tnum sm:col-span-1 sm:text-right`}>{w.year}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="border-y border-[#2c2f33] bg-[#1c1e20]">
          <div className="mx-auto grid max-w-[1360px] gap-8 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:gap-14">
            <h2 className="max-w-[18ch] text-balance text-2xl font-semibold uppercase leading-[1.12] text-[#f1f3f5] lg:col-span-5 sm:text-3xl">
              {SYSTEMS_TITLE}
            </h2>
            <div className="lg:col-span-7">
              <p className="max-w-[64ch] text-[15px] leading-[1.8] text-[#a5aab0]">{SYSTEMS_BODY}</p>
              <p className="mt-5 max-w-[64ch] border-t border-[#2c2f33] pt-5 text-[15px] leading-[1.8] text-[#d7dade]">
                {SYSTEMS_LINE}
              </p>
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-[1360px] px-5 py-14 sm:px-8 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <h2 className="max-w-[14ch] text-balance text-[clamp(2rem,5.4vw,3.6rem)] font-semibold uppercase leading-[0.98] text-[#f1f3f5]">
                {CONTACT_TITLE}
              </h2>
              <p className="mt-6 max-w-[52ch] text-[15px] leading-[1.8] text-[#a5aab0]">{CONTACT_BODY}</p>
            </div>
            <ContactForm
              className="flex flex-col gap-5 border border-[#2c2f33] bg-[#1c1e20] p-6 sm:p-8 lg:col-span-6"
              labelClass={spec}
              fieldClass="w-full border border-[#3a3e43] bg-[#161718] px-3 py-2.5 text-[#f1f3f5] placeholder:text-[#7b8087] focus-visible:outline-2 focus-visible:outline-[#ffc400]"
              buttonClass="w-full bg-[#ffc400] px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#161718] transition-colors hover:bg-[#f1f3f5]"
              errorClass="font-mono text-[11px] text-[#ffc400]"
            />
          </div>
        </section>
      </main>

      <footer className="border-t border-[#2c2f33]">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-2 px-5 py-6 sm:flex-row sm:justify-between sm:px-8">
          <span className={spec}>{NAME} · {CITY}</span>
          <span className={spec}>Safe working load</span>
        </div>
      </footer>
    </div>
  )
}
