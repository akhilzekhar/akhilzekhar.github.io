import { BackToGallery, ContactForm } from './shared'
import {
  NAME, ROLE, CITY, LEDE, DISCIPLINES, WORK, SYSTEMS_TITLE, SYSTEMS_BODY,
  SYSTEMS_LINE, CONTACT_TITLE, CONTACT_BODY, PLACEHOLDER_NOTE,
} from '@/content'

/*
  SWATCH BOOK — the punched book of lighting gels. Every colour is a numbered
  product with a transmission figure, so colour arrives as a catalogue rather
  than as a mood. Warm stock, full-bleed colour fields, and the numbers
  printed as small as a real swatch prints them.
*/

const GELS = [
  { no: '106', name: 'Primary red', hex: '#C8102E' },
  { no: '119', name: 'Dark blue', hex: '#0057B8' },
  { no: '101', name: 'Yellow', hex: '#F2A900' },
  { no: '124', name: 'Dark green', hex: '#00875A' },
  { no: '181', name: 'Congo blue', hex: '#3B1E7E' },
  { no: '164', name: 'Flame red', hex: '#E4572E' },
]

const swatchMeta = 'font-mono text-[9px] uppercase tracking-[0.18em]'
const display = 'font-[family-name:var(--font-bricolage)] font-semibold tracking-[-0.02em]'

export function SwatchBook() {
  return (
    <div className="min-h-screen bg-[#ede8dc] text-[#1e1b16]">
      <BackToGallery tone="light" />

      <header className="border-b border-[#1e1b16]/25">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-4 sm:px-8">
          <h1 className={`${display} text-xl`}>{NAME}</h1>
          <span className={`${swatchMeta} text-[#6b6355]`}>Swatch book · edition 04</span>
        </div>
      </header>

      <main>
        <section className="border-b border-[#1e1b16]/25">
          <div className="mx-auto grid max-w-[1400px] gap-10 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:py-20">
            <div className="lg:col-span-6">
              <h2 className={`${display} text-balance text-[clamp(2.4rem,6.6vw,5rem)] leading-[0.98]`}>
                Colour is a part number, not a feeling
              </h2>
              <p className="mt-7 max-w-[52ch] text-[16px] leading-[1.8] text-[#4a4437]">{LEDE}</p>
              <a
                href="#contact"
                className={`${display} mt-8 inline-block bg-[#1e1b16] px-8 py-4 text-lg text-[#ede8dc] transition-colors hover:bg-[#C8102E]`}
              >
                Ask for a sample
              </a>
              <p className={`${swatchMeta} mt-6 text-[#6b6355]`}>{ROLE} · {CITY}</p>
            </div>

            <div className="grid grid-cols-3 gap-2 lg:col-span-6">
              {GELS.map((g) => (
                <div key={g.no} className="flex flex-col">
                  <div className="aspect-[3/4] w-full" style={{ background: g.hex }} />
                  <div className="mt-1.5">
                    <span className={`${swatchMeta} tnum block text-[#1e1b16]`}>{g.no}</span>
                    <span className={`${swatchMeta} block text-[#6b6355]`}>{g.name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section>
          {DISCIPLINES.map((d, i) => {
            const g = GELS[i]
            return (
              <article key={d.id} className="border-b border-[#1e1b16]/25">
                <div className="mx-auto grid max-w-[1400px] gap-6 px-5 py-12 sm:px-8 lg:grid-cols-12 lg:gap-12">
                  <div className="lg:col-span-4">
                    <div className="h-24 w-full" style={{ background: g.hex }} />
                    <span className={`${swatchMeta} tnum mt-2 block text-[#6b6355]`}>
                      {g.no} · {g.name}
                    </span>
                  </div>
                  <div className="lg:col-span-8">
                    <h3 className={`${display} max-w-[18ch] text-balance text-2xl leading-[1.1] sm:text-3xl`}>
                      {d.title}
                    </h3>
                    <p className="mt-4 max-w-[66ch] text-[15px] leading-[1.8] text-[#4a4437]">{d.body}</p>
                    <p className={`${swatchMeta} mt-5`} style={{ color: g.hex }}>{d.line}</p>
                  </div>
                </div>
              </article>
            )
          })}
        </section>

        <section className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h2 className={`${display} text-3xl sm:text-4xl`}>In the book</h2>
            <p className={`${swatchMeta} max-w-[46ch] leading-relaxed text-[#C8102E]`}>{PLACEHOLDER_NOTE}</p>
          </div>

          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WORK.map((w, i) => (
              <li key={w.name} className="flex flex-col">
                <div className="aspect-[4/3] w-full" style={{ background: GELS[i % GELS.length].hex }} />
                <div className="mt-3">
                  <span className={`${swatchMeta} tnum text-[#6b6355]`}>{w.kind} · {w.year}</span>
                  <h3 className={`${display} mt-1.5 text-lg leading-tight`}>{w.name}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#4a4437]">{w.note}</p>
                  <span className={`${swatchMeta} tnum mt-3 block`}>{w.figure}</span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="border-y border-[#1e1b16]/25 bg-[#e3ddce]">
          <div className="mx-auto grid max-w-[1400px] gap-8 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:gap-12">
            <h2 className={`${display} max-w-[18ch] text-balance text-3xl leading-[1.08] lg:col-span-5`}>
              {SYSTEMS_TITLE}
            </h2>
            <div className="lg:col-span-7">
              <p className="max-w-[64ch] text-[15px] leading-[1.8] text-[#4a4437]">{SYSTEMS_BODY}</p>
              <p className="mt-5 max-w-[64ch] border-t border-[#1e1b16]/20 pt-5 text-[15px] leading-[1.8]">
                {SYSTEMS_LINE}
              </p>
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <h2 className={`${display} max-w-[14ch] text-balance text-[clamp(2.2rem,5.4vw,3.6rem)] leading-[1]`}>
                {CONTACT_TITLE}
              </h2>
              <p className="mt-6 max-w-[52ch] text-[15px] leading-[1.8] text-[#4a4437]">{CONTACT_BODY}</p>
            </div>
            <ContactForm
              className="flex flex-col gap-5 border border-[#1e1b16] bg-[#f4f0e6] p-6 sm:p-8 lg:col-span-6"
              labelClass={`${swatchMeta} text-[#6b6355]`}
              fieldClass="w-full border border-[#1e1b16]/35 bg-white px-3 py-2.5 text-[#1e1b16] placeholder:text-[#8a8172] focus-visible:outline-2 focus-visible:outline-[#C8102E]"
              buttonClass={`${display} w-full bg-[#1e1b16] px-6 py-3.5 text-base text-[#ede8dc] transition-colors hover:bg-[#C8102E]`}
              errorClass="font-mono text-[11px] text-[#C8102E]"
            />
          </div>
        </section>
      </main>

      <footer className="border-t border-[#1e1b16]/25">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-2 px-5 py-6 sm:flex-row sm:justify-between sm:px-8">
          <span className={`${swatchMeta} text-[#6b6355]`}>{NAME} · {CITY}</span>
          <span className={`${swatchMeta} text-[#6b6355]`}>Colours shown are approximate</span>
        </div>
      </footer>
    </div>
  )
}
