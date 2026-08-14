import { BackToGallery, ContactForm } from './shared'
import {
  NAME, ROLE, CITY, LEDE, DISCIPLINES, WORK, SYSTEMS_TITLE, SYSTEMS_BODY,
  SYSTEMS_LINE, CONTACT_TITLE, CONTACT_BODY, PLACEHOLDER_NOTE,
} from '@/content'

/*
  WAREHOUSE SHELF — bay numbers, barcode labels, stock cards on kraft board.
  This is the world of the register he actually built, so the page argues his
  real edge by wearing it: everything is an item with a location and a state.
*/

const barcode = (seed: number) => {
  const bars = []
  let n = seed
  for (let i = 0; i < 34; i++) {
    n = (n * 1103515245 + 12345) % 2147483647
    const wdt = 1 + (n % 4)
    bars.push(
      <span key={i} style={{ width: wdt, background: i % 2 ? 'transparent' : '#1b1b18' }} />,
    )
  }
  return bars
}

const tag = 'font-mono text-[10px] uppercase tracking-[0.16em]'

function StockLabel({ code, place, state }: { code: string; place: string; state: string }) {
  return (
    <div className="border border-[#1b1b18] bg-[#e6e1d3]">
      <div className="flex items-center justify-between border-b border-[#1b1b18] px-3 py-1.5">
        <span className={`${tag} text-[#1b1b18]`}>{code}</span>
        <span className={`${tag} text-[#b0301f]`}>{state}</span>
      </div>
      <div className="flex h-9 items-stretch gap-px px-3 pt-2">{barcode(code.length * 977 + place.length)}</div>
      <div className="px-3 pb-2 pt-1">
        <span className={`${tag} text-[#6b6657]`}>{place}</span>
      </div>
    </div>
  )
}

export function WarehouseShelf() {
  return (
    <div className="min-h-screen bg-[#d8d3c6] text-[#1b1b18]">
      <BackToGallery tone="light" />

      <header className="border-b-2 border-[#1b1b18] bg-[#d8d3c6]">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <h1 className="text-xl font-semibold uppercase tracking-[0.12em]">{NAME}</h1>
          <span className={`${tag} text-[#6b6657]`}>Bay 14 · {CITY}</span>
        </div>
      </header>

      <main>
        <section className="border-b-2 border-[#1b1b18]">
          <div className="mx-auto grid max-w-[1400px] gap-10 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:py-20">
            <div className="lg:col-span-7">
              <p className={`${tag} text-[#b0301f]`}>Item 001 — not for rent</p>
              <h2 className="mt-4 text-balance text-[clamp(2.4rem,7vw,5.4rem)] font-semibold uppercase leading-[0.92] tracking-[-0.02em]">
                One {ROLE}
              </h2>
              <p className="mt-6 max-w-[54ch] text-[16px] leading-[1.75] text-[#443f36]">{LEDE}</p>
              <a
                href="#contact"
                className="mt-8 inline-block border-2 border-[#1b1b18] bg-[#1b1b18] px-7 py-3.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#e6e1d3] transition-colors hover:bg-[#b0301f] hover:border-[#b0301f]"
              >
                Book him out
              </a>
            </div>

            <div className="flex flex-col gap-4 lg:col-span-5">
              <StockLabel code="AS-LED-240" place="Warehouse · Bay 14" state="Available" />
              <StockLabel code="AS-PROJ-04" place="On site · Jeddah" state="Out" />
              <StockLabel code="AS-RACK-02" place="Warehouse · Bay 09" state="Available" />
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1400px] px-5 sm:px-8">
          {DISCIPLINES.map((d, i) => (
            <article key={d.id} className="grid gap-6 border-b border-[#1b1b18]/25 py-12 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-1">
                <span className="tnum font-mono text-2xl text-[#b0301f]">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="text-2xl font-semibold uppercase leading-tight tracking-[-0.01em] lg:col-span-4">
                {d.title}
              </h3>
              <p className="max-w-[66ch] text-[15px] leading-[1.75] text-[#443f36] lg:col-span-5">{d.body}</p>
              <p className={`${tag} text-[#b0301f] lg:col-span-2`}>{d.line}</p>
            </article>
          ))}
        </section>

        <section className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="text-3xl font-semibold uppercase tracking-[-0.01em] sm:text-4xl">Movements</h2>
            <p className={`${tag} max-w-[46ch] leading-relaxed text-[#b0301f]`}>{PLACEHOLDER_NOTE}</p>
          </div>

          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {WORK.map((w) => (
              <li key={w.name} className="border border-[#1b1b18] bg-[#e6e1d3]">
                <div className="flex items-center justify-between border-b border-[#1b1b18] px-4 py-2">
                  <span className={`${tag}`}>{w.kind}</span>
                  <span className={`${tag} tnum text-[#6b6657]`}>{w.place} · {w.year}</span>
                </div>
                <div className="px-4 py-4">
                  <h3 className="text-lg font-semibold leading-tight">{w.name}</h3>
                  <p className="mt-2 max-w-[52ch] text-[14px] leading-relaxed text-[#443f36]">{w.note}</p>
                </div>
                <div className="flex items-stretch gap-px border-t border-[#1b1b18] px-4 py-2">
                  <div className="flex h-7 flex-1 items-stretch gap-px">{barcode(w.name.length * 31)}</div>
                  <span className={`${tag} tnum ml-4 self-center whitespace-nowrap`}>{w.figure}</span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="border-y-2 border-[#1b1b18] bg-[#cdc7b8]">
          <div className="mx-auto grid max-w-[1400px] gap-8 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:gap-14">
            <h2 className="text-3xl font-semibold uppercase leading-tight tracking-[-0.01em] lg:col-span-5">
              {SYSTEMS_TITLE}
            </h2>
            <div className="lg:col-span-7">
              <p className="max-w-[64ch] text-[15px] leading-[1.75] text-[#443f36]">{SYSTEMS_BODY}</p>
              <p className="mt-5 max-w-[64ch] border-t border-[#1b1b18]/25 pt-5 text-[15px] leading-[1.75]">
                {SYSTEMS_LINE}
              </p>
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <h2 className="text-balance text-[clamp(2rem,5vw,3.4rem)] font-semibold uppercase leading-[0.98] tracking-[-0.02em]">
                {CONTACT_TITLE}
              </h2>
              <p className="mt-5 max-w-[52ch] text-[15px] leading-[1.75] text-[#443f36]">{CONTACT_BODY}</p>
            </div>
            <ContactForm
              className="flex flex-col gap-5 border-2 border-[#1b1b18] bg-[#e6e1d3] p-6 sm:p-8 lg:col-span-6"
              labelClass={`${tag} text-[#6b6657]`}
              fieldClass="w-full border border-[#1b1b18] bg-[#d8d3c6] px-3 py-2.5 text-[#1b1b18] placeholder:text-[#8a8477] focus-visible:outline-2 focus-visible:outline-[#b0301f]"
              buttonClass="w-full bg-[#1b1b18] px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#e6e1d3] transition-colors hover:bg-[#b0301f]"
              errorClass="font-mono text-[11px] text-[#b0301f]"
            />
          </div>
        </section>
      </main>

      <footer className="border-t-2 border-[#1b1b18]">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-2 px-5 py-6 sm:flex-row sm:justify-between sm:px-8">
          <span className={`${tag} text-[#6b6657]`}>{NAME} · {CITY}</span>
          <span className={`${tag} text-[#6b6657]`}>Checked in</span>
        </div>
      </footer>
    </div>
  )
}
