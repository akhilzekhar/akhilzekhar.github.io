import { BackToGallery, ContactForm } from './shared'
import {
  NAME, ROLE, CITY, LEDE, DISCIPLINES, WORK, SYSTEMS_TITLE, SYSTEMS_BODY,
  SYSTEMS_LINE, CONTACT_TITLE, CONTACT_BODY, PLACEHOLDER_NOTE,
} from '@/content'

/*
  WAYFINDING — the bilingual sign programme of an exhibition centre. Deep
  Saudi green as the ground, white plates, a chevron that always points at the
  next thing. Arabic and English set as equals, because that is how the signs
  in the buildings he works in are set.

  ARABIC IS UNVERIFIED — the Arabic strings below are a native speaker's job to
  confirm before this design could ship. Listed in REPLACE.md.
*/

const plate = 'bg-white text-[#0b3d2a]'
const sign = 'font-display font-semibold tracking-[-0.01em]'

function Chevron({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={`h-[1em] w-[1em] ${className ?? ''}`}>
      <path d="M6 3 L18 12 L6 21 Z" fill="currentColor" />
    </svg>
  )
}

export function Wayfinding() {
  return (
    <div className="min-h-screen bg-[#0b3d2a] text-white">
      <BackToGallery />

      <header className="border-b-4 border-white/90">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <h1 className={`${sign} text-xl`}>{NAME}</h1>
          <span dir="rtl" lang="ar" className="text-lg text-white/85">أخيل سيكار</span>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-24">
          <div className={`${plate} p-6 sm:p-10`}>
            <div className="flex items-start justify-between gap-6">
              <div>
                <h2 className={`${sign} text-balance text-[clamp(2.2rem,7vw,5.2rem)] leading-[0.98]`}>
                  {ROLE}
                </h2>
                <p className={`${sign} mt-1 text-[clamp(1.4rem,4vw,2.6rem)] leading-none text-[#0b3d2a]/60`}>
                  {CITY}
                </p>
              </div>
              <Chevron className="mt-2 shrink-0 text-[clamp(2rem,6vw,4.4rem)] text-[#0b3d2a]" />
            </div>
            <div className="mt-6 border-t-2 border-[#0b3d2a]/20 pt-5" dir="rtl" lang="ar">
              <p className="text-2xl text-[#0b3d2a]/85">مهندس فيديو — الرياض</p>
            </div>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            <p className="max-w-[52ch] text-lg leading-[1.75] text-white/85 lg:col-span-7">{LEDE}</p>
            <div className="lg:col-span-5 lg:justify-self-end">
              <a
                href="#contact"
                className={`${plate} ${sign} inline-flex items-center gap-3 px-8 py-4 text-lg transition-colors hover:bg-[#f0b429] hover:text-[#0b3d2a]`}
              >
                This way <Chevron />
              </a>
            </div>
          </div>
        </section>

        <section className="border-t-4 border-white/90">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
            {DISCIPLINES.map((d) => (
              <article key={d.id} className="grid gap-5 border-b border-white/20 py-12 lg:grid-cols-12 lg:gap-12">
                <div className="flex items-start gap-4 lg:col-span-5">
                  <Chevron className="mt-1 shrink-0 text-2xl text-[#f0b429]" />
                  <h3 className={`${sign} max-w-[16ch] text-balance text-2xl leading-[1.1] sm:text-3xl`}>
                    {d.title}
                  </h3>
                </div>
                <div className="lg:col-span-7">
                  <p className="max-w-[64ch] text-[15px] leading-[1.8] text-white/75">{d.body}</p>
                  <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-[#f0b429]">
                    {d.line}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h2 className={`${sign} text-3xl sm:text-4xl`}>Directory</h2>
            <p className="max-w-[46ch] font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-[#f0b429]">
              {PLACEHOLDER_NOTE}
            </p>
          </div>

          <ul className="mt-8 flex flex-col gap-3">
            {WORK.map((w) => (
              <li key={w.name} className={`${plate} flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8`}>
                <div className="flex items-start gap-4">
                  <Chevron className="mt-1 shrink-0 text-xl text-[#0b3d2a]/50" />
                  <div>
                    <h3 className={`${sign} text-lg leading-tight`}>{w.name}</h3>
                    <p className="mt-1 max-w-[54ch] text-[14px] leading-relaxed text-[#0b3d2a]/70">{w.note}</p>
                  </div>
                </div>
                <div className="flex shrink-0 gap-6 pl-9 sm:pl-0">
                  <span className="tnum font-mono text-[11px] uppercase tracking-[0.14em] text-[#0b3d2a]">
                    {w.figure}
                  </span>
                  <span className="tnum font-mono text-[11px] uppercase tracking-[0.14em] text-[#0b3d2a]/60">
                    {w.year}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="border-y-4 border-white/90 bg-[#093223]">
          <div className="mx-auto grid max-w-[1400px] gap-8 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:gap-14">
            <h2 className={`${sign} max-w-[18ch] text-balance text-3xl leading-[1.08] lg:col-span-5`}>
              {SYSTEMS_TITLE}
            </h2>
            <div className="lg:col-span-7">
              <p className="max-w-[64ch] text-[15px] leading-[1.8] text-white/75">{SYSTEMS_BODY}</p>
              <p className="mt-5 max-w-[64ch] border-t border-white/20 pt-5 text-[15px] leading-[1.8] text-white/90">
                {SYSTEMS_LINE}
              </p>
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <h2 className={`${sign} max-w-[14ch] text-balance text-[clamp(2rem,5.4vw,3.6rem)] leading-[1]`}>
                {CONTACT_TITLE}
              </h2>
              <p className="mt-6 max-w-[52ch] text-[15px] leading-[1.8] text-white/75">{CONTACT_BODY}</p>
            </div>
            <ContactForm
              className={`${plate} flex flex-col gap-5 p-6 sm:p-8 lg:col-span-6`}
              labelClass="font-mono text-[10px] uppercase tracking-[0.18em] text-[#0b3d2a]/70"
              fieldClass="w-full border-2 border-[#0b3d2a]/30 bg-white px-3 py-2.5 text-[#0b3d2a] placeholder:text-[#0b3d2a]/45 focus-visible:outline-2 focus-visible:outline-[#f0b429]"
              buttonClass={`${sign} w-full bg-[#0b3d2a] px-6 py-3.5 text-base text-white transition-colors hover:bg-[#f0b429] hover:text-[#0b3d2a]`}
              errorClass="font-mono text-[11px] text-[#a33327]"
            />
          </div>
        </section>
      </main>

      <footer className="border-t-4 border-white/90">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-2 px-5 py-6 sm:flex-row sm:justify-between sm:px-8">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/60">
            {NAME} · {CITY}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/60">
            Arabic unverified — see REPLACE.md
          </span>
        </div>
      </footer>
    </div>
  )
}
