import { BackToGallery, ContactForm } from './shared'
import {
  NAME, ROLE, CITY, LEDE, DISCIPLINES, WORK, SYSTEMS_TITLE, SYSTEMS_BODY,
  SYSTEMS_LINE, CONTACT_TITLE, CONTACT_BODY, PLACEHOLDER_NOTE,
} from '@/content'

/*
  SPEC SHEET — the manufacturer datasheet. Warm paper white, navy rules, tables
  that carry the argument, one vermilion for the single figure that matters.
  Facts with no adjectives: the page reads like something you would print and
  put in a tender.
*/

const rule = 'border-t border-[#0f2a4a]'
const key = 'font-mono text-[10px] uppercase tracking-[0.16em] text-[#5a6b80]'
const val = 'tnum font-mono text-[11px] uppercase tracking-[0.1em] text-[#0f2a4a]'

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-baseline justify-between gap-6 border-b border-[#d5d2c8] py-2">
      <span className={key}>{k}</span>
      <span className={val}>{v}</span>
    </div>
  )
}

export function SpecSheet() {
  return (
    <div className="min-h-screen bg-[#f4f3ef] text-[#0f2a4a]">
      <BackToGallery tone="light" />

      <header className={`${rule} border-t-[3px]`}>
        <div className="mx-auto flex max-w-[1180px] flex-col gap-3 px-5 py-5 sm:flex-row sm:items-end sm:justify-between sm:px-8">
          <div>
            <h1 className="text-2xl font-semibold tracking-[-0.01em]">{NAME}</h1>
            <p className={key}>{ROLE} · {CITY}</p>
          </div>
          <dl className="flex gap-8">
            <div>
              <dt className={key}>Sheet</dt>
              <dd className={val}>01 / 04</dd>
            </div>
            <div>
              <dt className={key}>Revision</dt>
              <dd className={val}>2026-08-14</dd>
            </div>
          </dl>
        </div>
      </header>

      <main className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <section className={`${rule} grid gap-10 py-12 lg:grid-cols-12 lg:gap-14`}>
          <div className="lg:col-span-7">
            <h2 className="text-balance text-[clamp(2rem,5.4vw,3.6rem)] font-semibold leading-[1.02] tracking-[-0.025em]">
              Video engineering, stated as numbers rather than adjectives.
            </h2>
            <p className="mt-6 max-w-[62ch] text-[16px] leading-[1.75] text-[#33465e]">{LEDE}</p>
            <a
              href="#contact"
              className="mt-8 inline-block bg-[#0f2a4a] px-7 py-3.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#f4f3ef] transition-colors hover:bg-[#c4402a]"
            >
              Request a figure
            </a>
          </div>

          <div className="lg:col-span-5">
            <p className={`${key} mb-3`}>Capability, at a glance</p>
            <Row k="Discipline" v="LED · Projection · Signal" />
            <Row k="Largest wall run" v="240 cabinets" />
            <Row k="Blend experience" v="4-machine" />
            <Row k="Redundancy" v="Dual fibre, standard" />
            <Row k="Base" v="Riyadh, Saudi Arabia" />
            <Row k="Register built" v="Yes — in production" />
            <p className="mt-3 font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-[#c4402a]">
              Figures are placeholders pending real project data.
            </p>
          </div>
        </section>

        <section className={`${rule} py-12`}>
          <p className={`${key} mb-8`}>Notes on method</p>
          <div className="grid gap-10 lg:grid-cols-3 lg:gap-12">
            {DISCIPLINES.map((d, i) => (
              <article key={d.id}>
                <div className="flex items-baseline gap-3 border-b border-[#0f2a4a] pb-2">
                  <span className={val}>{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="text-lg font-semibold leading-tight">{d.title}</h3>
                </div>
                <p className="mt-4 text-[15px] leading-[1.75] text-[#33465e]">{d.body}</p>
                <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-[#c4402a]">
                  {d.line}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className={`${rule} py-12`}>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="text-3xl font-semibold tracking-[-0.02em]">Delivered</h2>
            <p className="max-w-[46ch] font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-[#c4402a]">
              {PLACEHOLDER_NOTE}
            </p>
          </div>

          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-y border-[#0f2a4a]">
                  <th className={`${key} py-2 font-normal`}>Job</th>
                  <th className={`${key} py-2 font-normal`}>Type</th>
                  <th className={`${key} py-2 font-normal`}>Scale</th>
                  <th className={`${key} py-2 font-normal`}>Place</th>
                  <th className={`${key} py-2 text-right font-normal`}>Year</th>
                </tr>
              </thead>
              <tbody>
                {WORK.map((w) => (
                  <tr key={w.name} className="border-b border-[#d5d2c8] align-top">
                    <td className="py-3 pr-6">
                      <span className="text-[15px] font-medium">{w.name}</span>
                      <span className="mt-1 block max-w-[46ch] text-[13px] leading-relaxed text-[#5a6b80]">
                        {w.note}
                      </span>
                    </td>
                    <td className={`${val} py-3 pr-6`}>{w.kind}</td>
                    <td className={`${val} py-3 pr-6`}>{w.figure}</td>
                    <td className={`${val} py-3 pr-6`}>{w.place}</td>
                    <td className={`${val} py-3 text-right`}>{w.year}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className={`${rule} grid gap-10 py-12 lg:grid-cols-12 lg:gap-14`}>
          <h2 className="text-2xl font-semibold leading-tight tracking-[-0.02em] lg:col-span-5">
            {SYSTEMS_TITLE}
          </h2>
          <div className="lg:col-span-7">
            <p className="max-w-[64ch] text-[15px] leading-[1.75] text-[#33465e]">{SYSTEMS_BODY}</p>
            <p className="mt-5 max-w-[64ch] border-t border-[#d5d2c8] pt-5 text-[15px] leading-[1.75]">
              {SYSTEMS_LINE}
            </p>
          </div>
        </section>

        <section id="contact" className={`${rule} grid gap-10 py-12 lg:grid-cols-12 lg:gap-14`}>
          <div className="lg:col-span-6">
            <h2 className="text-balance text-[clamp(1.9rem,4.4vw,3rem)] font-semibold leading-[1.05] tracking-[-0.025em]">
              {CONTACT_TITLE}
            </h2>
            <p className="mt-5 max-w-[52ch] text-[15px] leading-[1.75] text-[#33465e]">{CONTACT_BODY}</p>
          </div>
          <ContactForm
            className="flex flex-col gap-5 border border-[#0f2a4a] p-6 sm:p-8 lg:col-span-6"
            labelClass={key}
            fieldClass="w-full border border-[#a9b3c0] bg-white px-3 py-2.5 text-[#0f2a4a] placeholder:text-[#8a97a8] focus-visible:outline-2 focus-visible:outline-[#c4402a]"
            buttonClass="w-full bg-[#0f2a4a] px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#f4f3ef] transition-colors hover:bg-[#c4402a]"
            errorClass="font-mono text-[11px] text-[#c4402a]"
          />
        </section>
      </main>

      <footer className={`${rule} border-t-[3px]`}>
        <div className="mx-auto flex max-w-[1180px] flex-col gap-2 px-5 py-6 sm:flex-row sm:justify-between sm:px-8">
          <span className={key}>{NAME} · {CITY}</span>
          <span className={key}>Sheet ends</span>
        </div>
      </footer>
    </div>
  )
}
