import { BackToGallery, ContactForm } from './shared'
import {
  NAME, ROLE, CITY, LEDE, DISCIPLINES, WORK, SYSTEMS_TITLE, SYSTEMS_BODY,
  SYSTEMS_LINE, CONTACT_TITLE, CONTACT_BODY, PLACEHOLDER_NOTE,
} from '@/content'

/*
  PIXEL MAP — the wall's own map, the sheet a processor is loaded from: tiles
  numbered by port and position, receiving cards in order, coordinates on
  everything. A document about a picture rather than the picture.
*/

const px = 'font-[family-name:var(--font-pixel)]'
const coord = 'font-mono text-[10px] uppercase tracking-[0.14em] text-[#5f6b7a]'

function MapGrid() {
  const cells = []
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 12; c++) {
      const port = Math.floor(c / 4) + 1
      const on = (r * 12 + c) % 5 !== 0
      cells.push(
        <div
          key={`${r}-${c}`}
          className="relative aspect-square"
          style={{ background: on ? ['#1e6fd9', '#1857a8', '#123f7a'][port - 1] : '#171b21' }}
        >
          <span className={`${px} absolute left-1 top-1 text-[7px] leading-none text-[#0e1216]/70`}>
            {r + 1}-{c + 1}
          </span>
        </div>,
      )
    }
  }
  return <div className="grid grid-cols-12 gap-px bg-[#0e1216]">{cells}</div>
}

export function PixelMap() {
  return (
    <div className="min-h-screen bg-[#0e1216] text-[#c9cdd2]">
      <BackToGallery />

      <header className="border-b border-[#232a33]">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-4 sm:px-8">
          <h1 className={`${px} text-sm text-[#e8ecf1]`}>{NAME}</h1>
          <span className={coord}>Map rev 04 · 3 ports · 72 tiles</span>
        </div>
      </header>

      <main>
        <section className="border-b border-[#232a33]">
          <div className="mx-auto grid max-w-[1400px] gap-10 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:py-20">
            <div className="lg:col-span-5">
              <h2 className={`${px} text-balance text-[clamp(1.6rem,4vw,2.8rem)] leading-[1.25] text-[#e8ecf1]`}>
                {ROLE}
                <br />
                <span className="text-[#1e6fd9]">{CITY}</span>
              </h2>
              <p className="mt-7 max-w-[46ch] text-[15px] leading-[1.8] text-[#8d97a3]">{LEDE}</p>
              <a
                href="#contact"
                className={`${px} mt-8 inline-block bg-[#1e6fd9] px-6 py-3 text-[11px] text-[#0e1216] transition-colors hover:bg-[#e8ecf1]`}
              >
                Load a job
              </a>
            </div>
            <div className="lg:col-span-7">
              <MapGrid />
              <div className="mt-3 flex flex-wrap gap-5">
                <span className={coord}><span className="mr-2 inline-block h-2 w-2 bg-[#1e6fd9]" />port 1</span>
                <span className={coord}><span className="mr-2 inline-block h-2 w-2 bg-[#1857a8]" />port 2</span>
                <span className={coord}><span className="mr-2 inline-block h-2 w-2 bg-[#123f7a]" />port 3</span>
                <span className={coord}><span className="mr-2 inline-block h-2 w-2 bg-[#171b21]" />spare</span>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1400px] px-5 sm:px-8">
          {DISCIPLINES.map((d, i) => (
            <article key={d.id} className="grid gap-6 border-b border-[#232a33] py-12 lg:grid-cols-12 lg:gap-12">
              <span className={`${coord} lg:col-span-2`}>tile {String(i + 1).padStart(2, '0')} / 03</span>
              <h3 className={`${px} text-lg leading-[1.5] text-[#e8ecf1] lg:col-span-4`}>{d.title}</h3>
              <p className="max-w-[66ch] text-[15px] leading-[1.8] text-[#8d97a3] lg:col-span-4">{d.body}</p>
              <p className={`${coord} text-[#1e6fd9] lg:col-span-2`}>{d.line}</p>
            </article>
          ))}
        </section>

        <section className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h2 className={`${px} text-xl text-[#e8ecf1] sm:text-2xl`}>Maps loaded</h2>
            <p className={`${coord} max-w-[46ch] leading-relaxed text-[#1e6fd9]`}>{PLACEHOLDER_NOTE}</p>
          </div>

          <ul className="mt-8 grid gap-px bg-[#232a33] sm:grid-cols-2">
            {WORK.map((w) => (
              <li key={w.name} className="bg-[#0e1216] p-6">
                <div className="flex items-baseline justify-between">
                  <span className={coord}>{w.kind}</span>
                  <span className={`${coord} tnum`}>{w.place} · {w.year}</span>
                </div>
                <h3 className={`${px} mt-4 text-[13px] leading-[1.6] text-[#e8ecf1]`}>{w.name}</h3>
                <p className="mt-3 max-w-[52ch] text-[14px] leading-relaxed text-[#8d97a3]">{w.note}</p>
                <div className="mt-5 flex gap-6 border-t border-[#232a33] pt-3">
                  <span className={`${coord} tnum text-[#c9cdd2]`}>{w.figure}</span>
                  <span className={`${coord} tnum`}>{w.second}</span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="border-y border-[#232a33] bg-[#111620]">
          <div className="mx-auto grid max-w-[1400px] gap-8 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:gap-14">
            <h2 className={`${px} text-lg leading-[1.5] text-[#e8ecf1] lg:col-span-5`}>{SYSTEMS_TITLE}</h2>
            <div className="lg:col-span-7">
              <p className="max-w-[64ch] text-[15px] leading-[1.8] text-[#8d97a3]">{SYSTEMS_BODY}</p>
              <p className="mt-5 max-w-[64ch] border-t border-[#232a33] pt-5 text-[15px] leading-[1.8] text-[#c9cdd2]">
                {SYSTEMS_LINE}
              </p>
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <h2 className={`${px} text-balance text-[clamp(1.4rem,3.4vw,2.2rem)] leading-[1.35] text-[#e8ecf1]`}>
                {CONTACT_TITLE}
              </h2>
              <p className="mt-6 max-w-[52ch] text-[15px] leading-[1.8] text-[#8d97a3]">{CONTACT_BODY}</p>
            </div>
            <ContactForm
              className="flex flex-col gap-5 border border-[#232a33] bg-[#111620] p-6 sm:p-8 lg:col-span-6"
              labelClass={coord}
              fieldClass="w-full border border-[#2c3540] bg-[#0e1216] px-3 py-2.5 text-[#e8ecf1] placeholder:text-[#5f6b7a] focus-visible:outline-2 focus-visible:outline-[#1e6fd9]"
              buttonClass={`${px} w-full bg-[#1e6fd9] px-6 py-3.5 text-[11px] text-[#0e1216] transition-colors hover:bg-[#e8ecf1]`}
              errorClass="font-mono text-[11px] text-[#5aa0ff]"
            />
          </div>
        </section>
      </main>

      <footer className="border-t border-[#232a33]">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-2 px-5 py-6 sm:flex-row sm:justify-between sm:px-8">
          <span className={coord}>{NAME} · {CITY}</span>
          <span className={coord}>End of map</span>
        </div>
      </footer>
    </div>
  )
}
