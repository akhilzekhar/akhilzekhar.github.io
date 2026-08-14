import { BackToGallery, ContactForm } from './shared'
import {
  NAME, ROLE, CITY, LEDE, DISCIPLINES, WORK, SYSTEMS_TITLE, SYSTEMS_BODY,
  SYSTEMS_LINE, CONTACT_TITLE, CONTACT_BODY, PLACEHOLDER_NOTE,
} from '@/content'

/*
  FLIGHT CASE — the object his work travels in. Anvil black, stencilled
  capitals sprayed through a plate, fluorescent orange as the road-label ink,
  hazard yellow held back for the one warning that matters. Nothing rounded:
  a case is a box with hardware on it.
*/

const stencil = 'font-display font-bold uppercase wdth-condensed tracking-[0.02em]'
const plate =
  'border border-[#3a3a37] bg-[#1b1b19] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#9a978e]'

export function FlightCase() {
  return (
    <div className="min-h-screen bg-[#100f0e] text-[#e8e5dc]">
      <BackToGallery />

      <header className="sticky top-0 z-40 border-b-2 border-[#ff6a00] bg-[#100f0e]">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between px-5 py-3 sm:px-8">
          <span className={`${stencil} text-lg tracking-[0.14em]`}>{NAME}</span>
          <span className={plate}>Case 01 of 04</span>
        </div>
      </header>

      <main>
        <section className="relative border-b border-[#2a2a27] px-5 py-16 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-[1500px]">
            <div className="flex flex-wrap items-center gap-3">
              <span className={plate}>Fragile</span>
              <span className={plate}>This way up</span>
              <span className="border border-[#ffd400] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#ffd400]">
                Heavy — 240 kg
              </span>
            </div>

            <h1
              className={`${stencil} mt-8 text-balance text-[clamp(2.75rem,11vw,9rem)] leading-[0.88] text-[#f4f1e8]`}
            >
              {ROLE}
              <span className="block text-[#ff6a00]">{CITY}</span>
            </h1>

            <div className="mt-10 grid gap-8 border-t border-[#2a2a27] pt-8 lg:grid-cols-12">
              <p className="max-w-[52ch] text-lg leading-relaxed text-[#c9c5ba] lg:col-span-7">
                {LEDE}
              </p>
              <div className="lg:col-span-5 lg:justify-self-end">
                <a
                  href="#contact"
                  className="inline-block bg-[#ff6a00] px-8 py-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#100f0e] transition-colors hover:bg-[#ffd400]"
                >
                  Ship me a brief
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1500px] px-5 sm:px-8">
          {DISCIPLINES.map((d) => (
            <article
              key={d.id}
              className="grid gap-6 border-b border-[#2a2a27] py-12 lg:grid-cols-12 lg:gap-12 lg:py-16"
            >
              <div className="lg:col-span-4">
                <h2 className={`${stencil} text-2xl leading-tight text-[#f4f1e8] sm:text-3xl`}>
                  {d.title}
                </h2>
              </div>
              <p className="max-w-[68ch] text-[15px] leading-[1.75] text-[#b6b2a7] lg:col-span-6">
                {d.body}
              </p>
              <p className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-[#ff6a00] lg:col-span-2">
                {d.line}
              </p>
            </article>
          ))}
        </section>

        <section className="mx-auto max-w-[1500px] px-5 py-16 sm:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h2 className={`${stencil} text-3xl text-[#f4f1e8] sm:text-5xl`}>Manifest</h2>
            <p className="max-w-[46ch] font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-[#ffd400]">
              {PLACEHOLDER_NOTE}
            </p>
          </div>

          <ul className="mt-10 divide-y divide-[#2a2a27] border-y border-[#2a2a27]">
            {WORK.map((w) => (
              <li key={w.name} className="grid gap-3 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#ff6a00] sm:col-span-2">
                  {w.kind}
                </span>
                <h3 className="text-lg font-semibold text-[#f4f1e8] sm:col-span-4">{w.name}</h3>
                <p className="text-sm leading-relaxed text-[#b6b2a7] sm:col-span-3">{w.note}</p>
                <span className="tnum font-mono text-[11px] uppercase tracking-[0.14em] text-[#c9c5ba] sm:col-span-2">
                  {w.figure}
                </span>
                <span className="tnum font-mono text-[10px] uppercase tracking-[0.14em] text-[#7c796f] sm:col-span-1 sm:text-right">
                  {w.year}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="border-y border-[#2a2a27] bg-[#161513]">
          <div className="mx-auto grid max-w-[1500px] gap-8 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:gap-16">
            <h2 className={`${stencil} text-3xl leading-tight text-[#f4f1e8] sm:text-4xl lg:col-span-5`}>
              {SYSTEMS_TITLE}
            </h2>
            <div className="lg:col-span-7">
              <p className="max-w-[64ch] text-[15px] leading-[1.75] text-[#b6b2a7]">{SYSTEMS_BODY}</p>
              <p className="mt-5 max-w-[64ch] border-t border-[#2a2a27] pt-5 text-[15px] leading-[1.75] text-[#c9c5ba]">
                {SYSTEMS_LINE}
              </p>
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-[1500px] px-5 py-16 sm:px-8 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <h2 className={`${stencil} text-balance text-4xl leading-[0.95] text-[#f4f1e8] sm:text-6xl`}>
                {CONTACT_TITLE}
              </h2>
              <p className="mt-6 max-w-[50ch] text-[15px] leading-[1.75] text-[#b6b2a7]">
                {CONTACT_BODY}
              </p>
            </div>
            <ContactForm
              className="flex flex-col gap-5 border border-[#2a2a27] bg-[#161513] p-6 sm:p-8 lg:col-span-6"
              labelClass="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9a978e]"
              fieldClass="w-full border border-[#3a3a37] bg-[#100f0e] px-3 py-2.5 text-[#f4f1e8] placeholder:text-[#6e6b63] focus-visible:outline-2 focus-visible:outline-[#ff6a00]"
              buttonClass="w-full bg-[#ff6a00] px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#100f0e] transition-colors hover:bg-[#ffd400]"
              errorClass="font-mono text-[11px] text-[#ffd400]"
            />
          </div>
        </section>
      </main>

      <footer className="border-t-2 border-[#ff6a00]">
        <div className="mx-auto flex max-w-[1500px] flex-col gap-2 px-5 py-6 sm:flex-row sm:justify-between sm:px-8">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7c796f]">
            {NAME} · {CITY}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7c796f]">
            Return to sender
          </span>
        </div>
      </footer>
    </div>
  )
}
