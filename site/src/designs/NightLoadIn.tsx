import { BackToGallery, ContactForm } from './shared'
import {
  NAME, ROLE, CITY, LEDE, DISCIPLINES, WORK, SYSTEMS_TITLE, SYSTEMS_BODY,
  SYSTEMS_LINE, CONTACT_TITLE, CONTACT_BODY, PLACEHOLDER_NOTE,
} from '@/content'

/*
  NIGHT LOAD-IN — the hall at 3am. Work lights pooled on a dark floor, gaffer
  marks taped where the wall will stand, everything provisional and about to
  become a show. Warm sodium light is the only colour; the page is mostly the
  dark of an empty room, and light falls where the work is.
*/

const mark = 'font-mono text-[10px] uppercase tracking-[0.2em] text-[#e8e23a]'

function TapeMark({ className }: { className?: string }) {
  return (
    <span aria-hidden className={`inline-block h-[3px] w-9 bg-[#e8e23a] ${className ?? ''}`} />
  )
}

export function NightLoadIn() {
  return (
    <div className="min-h-screen bg-[#0c0e0c] text-[#ddded4]">
      <BackToGallery />

      <header className="relative z-20 border-b border-[#1d211c]">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-4 sm:px-8">
          <h1 className="text-lg font-medium tracking-[0.02em] text-[#f2f0e4]">{NAME}</h1>
          <span className={mark}>04:12 · load in</span>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden">
          {/* Work lights: two pools on an otherwise unlit floor. */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(56rem 30rem at 22% 34%, rgba(255,233,168,0.16), transparent 62%), radial-gradient(40rem 24rem at 84% 76%, rgba(255,233,168,0.10), transparent 66%)',
            }}
          />
          <div className="relative mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-32">
            <TapeMark />
            <h2 className="mt-6 max-w-[18ch] text-balance text-[clamp(2.6rem,8vw,6.4rem)] font-medium leading-[0.94] tracking-[-0.03em] text-[#f7f4e6]">
              The room is empty until somebody makes the picture.
            </h2>
            <p className="mt-8 max-w-[50ch] text-[17px] leading-[1.8] text-[#b9bcae]">{LEDE}</p>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <a
                href="#contact"
                className="border border-[#e8e23a] px-8 py-3.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#e8e23a] transition-colors hover:bg-[#e8e23a] hover:text-[#0c0e0c]"
              >
                Start a conversation
              </a>
              <span className={mark}>{ROLE} · {CITY}</span>
            </div>
          </div>
        </section>

        <section className="border-t border-[#1d211c]">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
            {DISCIPLINES.map((d) => (
              <article key={d.id} className="grid gap-6 border-b border-[#1d211c] py-14 lg:grid-cols-12 lg:gap-14">
                <div className="lg:col-span-5">
                  <TapeMark />
                  <h3 className="mt-5 max-w-[16ch] text-balance text-3xl font-medium leading-[1.06] tracking-[-0.02em] text-[#f2f0e4] sm:text-4xl">
                    {d.title}
                  </h3>
                </div>
                <div className="lg:col-span-7">
                  <p className="max-w-[64ch] text-[15px] leading-[1.8] text-[#a9ada0]">{d.body}</p>
                  <p className={`${mark} mt-5`}>{d.line}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="text-3xl font-medium tracking-[-0.02em] text-[#f2f0e4] sm:text-4xl">
              Rooms that were empty first
            </h2>
            <p className={`${mark} max-w-[46ch] leading-relaxed`}>{PLACEHOLDER_NOTE}</p>
          </div>

          <ul className="mt-10 divide-y divide-[#1d211c] border-y border-[#1d211c]">
            {WORK.map((w) => (
              <li key={w.name} className="group grid gap-2 py-7 transition-colors hover:bg-[#111411] sm:grid-cols-12 sm:items-baseline sm:gap-6">
                <span className={`${mark} sm:col-span-2`}>{w.kind}</span>
                <h3 className="text-xl font-medium leading-tight text-[#f2f0e4] sm:col-span-4">{w.name}</h3>
                <p className="max-w-[46ch] text-[14px] leading-relaxed text-[#a9ada0] sm:col-span-4">{w.note}</p>
                <span className="tnum font-mono text-[11px] uppercase tracking-[0.14em] text-[#ddded4] sm:col-span-2 sm:text-right">
                  {w.figure}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="relative overflow-hidden border-y border-[#1d211c]">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{ background: 'radial-gradient(44rem 22rem at 72% 50%, rgba(255,233,168,0.09), transparent 66%)' }}
          />
          <div className="relative mx-auto grid max-w-[1400px] gap-8 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:gap-14">
            <h2 className="max-w-[18ch] text-balance text-3xl font-medium leading-[1.08] tracking-[-0.02em] text-[#f2f0e4] lg:col-span-5">
              {SYSTEMS_TITLE}
            </h2>
            <div className="lg:col-span-7">
              <p className="max-w-[64ch] text-[15px] leading-[1.8] text-[#a9ada0]">{SYSTEMS_BODY}</p>
              <p className="mt-5 max-w-[64ch] border-t border-[#1d211c] pt-5 text-[15px] leading-[1.8] text-[#ddded4]">
                {SYSTEMS_LINE}
              </p>
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <TapeMark />
              <h2 className="mt-6 max-w-[14ch] text-balance text-[clamp(2.2rem,5.6vw,3.8rem)] font-medium leading-[1] tracking-[-0.03em] text-[#f7f4e6]">
                {CONTACT_TITLE}
              </h2>
              <p className="mt-6 max-w-[52ch] text-[15px] leading-[1.8] text-[#a9ada0]">{CONTACT_BODY}</p>
            </div>
            <ContactForm
              className="flex flex-col gap-5 border border-[#1d211c] bg-[#101310] p-6 sm:p-8 lg:col-span-6"
              labelClass="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8d9186]"
              fieldClass="w-full border border-[#2a2f28] bg-[#0c0e0c] px-3 py-2.5 text-[#f2f0e4] placeholder:text-[#6b6f65] focus-visible:outline-2 focus-visible:outline-[#e8e23a]"
              buttonClass="w-full border border-[#e8e23a] bg-[#e8e23a] px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#0c0e0c] transition-colors hover:bg-transparent hover:text-[#e8e23a]"
              errorClass="font-mono text-[11px] text-[#e8e23a]"
            />
          </div>
        </section>
      </main>

      <footer className="border-t border-[#1d211c]">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-2 px-5 py-6 sm:flex-row sm:justify-between sm:px-8">
          <span className={mark}>{NAME} · {CITY}</span>
          <span className={mark}>Lights out at 06:00</span>
        </div>
      </footer>
    </div>
  )
}
