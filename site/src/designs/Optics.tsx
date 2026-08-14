import { BackToGallery, ContactForm } from './shared'
import {
  NAME, ROLE, CITY, LEDE, DISCIPLINES, WORK, SYSTEMS_TITLE, SYSTEMS_BODY,
  SYSTEMS_LINE, CONTACT_TITLE, CONTACT_BODY, PLACEHOLDER_NOTE,
} from '@/content'

/*
  OPTICS — throw geometry and falloff. Near-black room, one warm beam laid
  across it as a real cone, and the page's structure follows the light: wide
  and bright where the beam lands, dark where it does not. The only colour is
  the lamp's.
*/

const meta = 'font-mono text-[10px] uppercase tracking-[0.18em] text-[#8b93a3]'
const lamp = 'font-mono text-[10px] uppercase tracking-[0.18em] text-[#ffd678]'

function Beam() {
  return (
    <svg viewBox="0 0 1200 420" aria-hidden className="h-full w-full">
      <defs>
        <linearGradient id="beam" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffd678" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffd678" stopOpacity="0.05" />
        </linearGradient>
      </defs>
      <polygon points="40,210 1140,26 1140,394" fill="url(#beam)" />
      <circle cx="34" cy="210" r="9" fill="#ffd678" />
      <rect x="1140" y="14" width="10" height="392" fill="#ffd678" opacity="0.85" />
      <line x1="40" y1="210" x2="1140" y2="210" stroke="#ffd678" strokeWidth="1" strokeDasharray="6 8" opacity="0.5" />
    </svg>
  )
}

export function Optics() {
  return (
    <div className="min-h-screen bg-[#07080b] text-[#c8cdd6]">
      <BackToGallery />

      <header className="border-b border-[#171a21]">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-4 sm:px-8">
          <h1 className="text-lg font-medium tracking-[0.01em] text-[#edeae2]">{NAME}</h1>
          <span className={meta}>throw 1.8 : 1 · 18 000 lm</span>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden border-b border-[#171a21]">
          <div aria-hidden className="absolute inset-0 opacity-90">
            <Beam />
          </div>
          <div className="relative mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-32">
            <h2 className="max-w-[16ch] text-balance text-[clamp(2.4rem,7.6vw,5.8rem)] font-medium leading-[0.96] tracking-[-0.03em] text-[#f6f2e8]">
              Light has to get there before anything else does
            </h2>
            <p className="mt-8 max-w-[48ch] text-[16px] leading-[1.8] text-[#a2a9b5]">{LEDE}</p>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <a
                href="#contact"
                className="bg-[#ffd678] px-8 py-3.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#07080b] transition-colors hover:bg-[#f6f2e8]"
              >
                Send me the room
              </a>
              <span className={lamp}>{ROLE} · {CITY}</span>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1400px] px-5 sm:px-8">
          {DISCIPLINES.map((d, i) => (
            <article
              key={d.id}
              className="grid gap-6 border-b border-[#171a21] py-14 lg:grid-cols-12 lg:gap-12"
              style={{ opacity: 1 - i * 0.06 }}
            >
              <div className="lg:col-span-5">
                <span className={meta}>stop {String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-4 max-w-[16ch] text-balance text-3xl font-medium leading-[1.06] tracking-[-0.02em] text-[#edeae2] sm:text-4xl">
                  {d.title}
                </h3>
              </div>
              <div className="lg:col-span-7">
                <p className="max-w-[64ch] text-[15px] leading-[1.8] text-[#a2a9b5]">{d.body}</p>
                <p className={`${lamp} mt-5`}>{d.line}</p>
              </div>
            </article>
          ))}
        </section>

        <section className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="text-3xl font-medium tracking-[-0.02em] text-[#edeae2] sm:text-4xl">Thrown</h2>
            <p className={`${lamp} max-w-[46ch] leading-relaxed`}>{PLACEHOLDER_NOTE}</p>
          </div>

          <ul className="mt-10 grid gap-px bg-[#171a21] sm:grid-cols-2">
            {WORK.map((w) => (
              <li key={w.name} className="bg-[#07080b] p-6 sm:p-7">
                <div className="flex items-baseline justify-between">
                  <span className={meta}>{w.kind}</span>
                  <span className={`${meta} tnum`}>{w.place} · {w.year}</span>
                </div>
                <h3 className="mt-4 text-xl font-medium leading-tight text-[#edeae2]">{w.name}</h3>
                <p className="mt-3 max-w-[52ch] text-[14px] leading-relaxed text-[#a2a9b5]">{w.note}</p>
                <div className="mt-6 flex items-center gap-6 border-t border-[#171a21] pt-4">
                  <span className={`${lamp} tnum`}>{w.figure}</span>
                  <span className={`${meta} tnum`}>{w.second}</span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="border-y border-[#171a21] bg-[#0b0d11]">
          <div className="mx-auto grid max-w-[1400px] gap-8 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:gap-14">
            <h2 className="max-w-[18ch] text-balance text-3xl font-medium leading-[1.08] tracking-[-0.02em] text-[#edeae2] lg:col-span-5">
              {SYSTEMS_TITLE}
            </h2>
            <div className="lg:col-span-7">
              <p className="max-w-[64ch] text-[15px] leading-[1.8] text-[#a2a9b5]">{SYSTEMS_BODY}</p>
              <p className="mt-5 max-w-[64ch] border-t border-[#171a21] pt-5 text-[15px] leading-[1.8] text-[#c8cdd6]">
                {SYSTEMS_LINE}
              </p>
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <h2 className="max-w-[14ch] text-balance text-[clamp(2.2rem,5.6vw,3.8rem)] font-medium leading-[1] tracking-[-0.03em] text-[#f6f2e8]">
                {CONTACT_TITLE}
              </h2>
              <p className="mt-6 max-w-[52ch] text-[15px] leading-[1.8] text-[#a2a9b5]">{CONTACT_BODY}</p>
            </div>
            <ContactForm
              className="flex flex-col gap-5 border border-[#171a21] bg-[#0b0d11] p-6 sm:p-8 lg:col-span-6"
              labelClass={meta}
              fieldClass="w-full border border-[#242832] bg-[#07080b] px-3 py-2.5 text-[#edeae2] placeholder:text-[#6d7480] focus-visible:outline-2 focus-visible:outline-[#ffd678]"
              buttonClass="w-full bg-[#ffd678] px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#07080b] transition-colors hover:bg-[#f6f2e8]"
              errorClass="font-mono text-[11px] text-[#ffd678]"
            />
          </div>
        </section>
      </main>

      <footer className="border-t border-[#171a21]">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-2 px-5 py-6 sm:flex-row sm:justify-between sm:px-8">
          <span className={meta}>{NAME} · {CITY}</span>
          <span className={meta}>Falloff ends here</span>
        </div>
      </footer>
    </div>
  )
}
