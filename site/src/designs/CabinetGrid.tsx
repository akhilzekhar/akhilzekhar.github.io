import { useState } from 'react'
import { LedWall } from '@/components/LedWall'
import { BackToGallery } from './shared'
import { BinningDiagram, BlendDiagram, SignalDiagram } from '@/components/Diagrams'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'

/*
  PLACEHOLDER CONTENT — every project, figure, venue and date below is invented
  to give the design real material to be judged against. The owner confirmed on
  2026-08-14 that no photos, project list or bio exist yet. Nothing here is a
  claim, and REPLACE.md at the repo root lists every item to swap.
*/
const WORK = [
  {
    name: 'Exhibition hall, main concourse',
    place: 'Riyadh',
    year: '2026',
    kind: 'LED',
    cabinets: 240,
    metres: '38.4 m²',
    note: 'Two walls and a header, run from a doubled processor pair.',
  },
  {
    name: 'Ministry summit, plenary room',
    place: 'Jeddah',
    year: '2025',
    kind: 'PROJECTION',
    cabinets: 0,
    metres: '4-machine blend',
    note: 'Edge blend across a curved wall with a column in the throw.',
  },
  {
    name: 'Retail launch, atrium column',
    place: 'Riyadh',
    year: '2025',
    kind: 'LED',
    cabinets: 96,
    metres: '15.4 m²',
    note: 'Curved cabinet set, corner modules on every vertical.',
  },
  {
    name: 'Broadcast studio refit',
    place: 'Riyadh',
    year: '2024',
    kind: 'SIGNAL',
    cabinets: 0,
    metres: '2 racks',
    note: 'Full rack rebuild with redundant fibre to three positions.',
  },
]

const DISCIPLINES = [
  {
    id: 'led',
    title: 'LED walls that hold one picture',
    body:
      'A wall is hundreds of cabinets from different production runs. Binning drifts between runs, so two batches on one wall show as patches of a different red — visible from the back of the room, invisible on a spec sheet. Cabinets get grouped by model and batch before they ever reach the frame.',
    stat: 'the fix happens in the warehouse, not on site',
    diagram: <BinningDiagram />,
  },
  {
    id: 'projection',
    title: 'Projection that survives the room',
    body:
      'Two machines overlapping give you a blend zone to align and a blind spot behind every column, truss leg and hanging sign. The blind spot is the number an optimistic drawing leaves out and the first thing a client asks about on site. It gets stated before the order, not after.',
    stat: 'the blind spot is quoted up front',
    diagram: <BlendDiagram />,
  },
  {
    id: 'signal',
    title: 'Signal paths with a second answer',
    body:
      'A show day has no second take. Source to processor to wall runs twice on separate fibre, so a cut cable is a moment nobody in the room notices. Redundancy is not a premium line item here; it is what the rack is for.',
    stat: 'either path alone carries the show',
    diagram: <SignalDiagram />,
  },
]

function Seam() {
  return <div aria-hidden className="h-px w-full bg-steel-700" />
}

export function CabinetGrid() {
  const [calibrated, setCalibrated] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const email = String(form.get('email') ?? '').trim()
    const brief = String(form.get('brief') ?? '').trim()
    if (!email || !email.includes('@')) {
      setError('Enter an email address I can reply to.')
      return
    }
    if (!brief) {
      setError('Tell me the room and the date, even roughly.')
      return
    }
    setError('')
    setSent(true)
  }

  return (
    <div className="min-h-screen bg-steel-900">
      <BackToGallery />
      <h1 className="sr-only">Akhil Sekhar — video engineer, Riyadh</h1>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-steel-700 bg-steel-900/92 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-[1600px] items-center justify-between px-5 sm:px-8">
          <a
            href="#top"
            className="font-mono text-[11px] uppercase tracking-[0.26em] text-steel-100"
          >
            Akhil Sekhar
          </a>
          <nav className="flex items-center gap-6">
            <a
              href="#work"
              className="hidden font-mono text-[11px] uppercase tracking-[0.2em] text-steel-300 transition-colors hover:text-led-w sm:inline"
            >
              Work
            </a>
            <a
              href="#systems"
              className="hidden font-mono text-[11px] uppercase tracking-[0.2em] text-steel-300 transition-colors hover:text-led-w sm:inline"
            >
              Systems
            </a>
            <a
              href="#contact"
              className="font-mono text-[11px] uppercase tracking-[0.2em] text-led-r transition-colors hover:text-led-w"
            >
              Get in touch
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* ---------------------------------------------------------------- */}
        {/* The wall */}
        <section className="relative h-[88vh] min-h-[560px] w-full pt-14">
          <LedWall
            content={{ title: 'AKHIL SEKHAR', subtitle: '' }}
            calibrated={calibrated}
            className="absolute inset-0 h-full w-full"
          />

          <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 sm:p-8">
            <div className="mx-auto flex max-w-[1600px] flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <p className="pointer-events-auto">
                <span className="block text-[15px] font-semibold uppercase tracking-[0.2em] text-led-w sm:text-lg">
                  Video engineer — Riyadh
                </span>
              </p>
              <p className="pointer-events-auto max-w-[46ch] text-balance text-[15px] leading-relaxed text-steel-200 sm:text-base">
                I build the picture in a room and keep it alive through the show —
                LED walls, projection, and the racks behind them.
              </p>

              <div className="pointer-events-auto flex flex-col items-start gap-3 sm:items-end">
                <button
                  type="button"
                  onClick={() => setCalibrated((v) => !v)}
                  aria-pressed={calibrated}
                  className="group flex items-center gap-3 border border-steel-600 bg-steel-900/80 px-4 py-3 text-left transition-colors hover:border-led-g"
                >
                  <span
                    aria-hidden
                    className={`h-2.5 w-2.5 shrink-0 transition-colors ${
                      calibrated ? 'bg-led-g' : 'bg-led-r'
                    }`}
                  />
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-steel-100">
                    {calibrated ? 'Calibrated' : 'Calibrate the wall'}
                  </span>
                </button>
                <p className="max-w-[40ch] font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-steel-300 sm:text-right">
                  {calibrated
                    ? 'Every cabinet now emits at one level. That is the job.'
                    : 'Cabinets from different batches emit differently. Press it.'}
                </p>
              </div>
            </div>
          </div>
        </section>

        <Seam />

        {/* ---------------------------------------------------------------- */}
        {/* What the work actually is */}
        <section id="work-detail" className="mx-auto max-w-[1600px] px-5 sm:px-8">
          {DISCIPLINES.map((d, i) => (
            <article
              key={d.id}
              className={`grid items-center gap-8 border-b border-steel-700 py-16 sm:py-24 lg:grid-cols-12 lg:gap-16 ${
                i % 2 === 1 ? '' : ''
              }`}
            >
              <div className={`lg:col-span-6 ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                <h2 className="wdth-expanded max-w-[16ch] text-balance text-3xl font-semibold leading-[1.05] tracking-[-0.02em] text-steel-050 sm:text-4xl lg:text-5xl">
                  {d.title}
                </h2>
                <p className="mt-6 max-w-[62ch] text-[15px] leading-[1.75] text-steel-300 sm:text-base">
                  {d.body}
                </p>
                <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-led-g">
                  {d.stat}
                </p>
              </div>
              <div
                className={`border border-steel-700 bg-steel-850 p-5 sm:p-8 lg:col-span-6 ${
                  i % 2 === 1 ? 'lg:order-1' : ''
                }`}
              >
                {d.diagram}
              </div>
            </article>
          ))}
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* Work */}
        <section id="work" className="mx-auto max-w-[1600px] px-5 py-16 sm:px-8 sm:py-24">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="wdth-expanded text-3xl font-semibold tracking-[-0.02em] text-steel-050 sm:text-4xl lg:text-5xl">
              Rooms I have built
            </h2>
            <p className="max-w-[44ch] border-l-0 font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-led-r">
              Placeholder entries — every name, venue, date and figure below is
              invented and waiting to be replaced with real jobs.
            </p>
          </div>

          <ul className="mt-12 grid gap-px bg-steel-700 sm:grid-cols-2">
            {WORK.map((w) => (
              <li key={w.name} className="group bg-steel-900 p-6 sm:p-8">
                <h3 className="max-w-[22ch] text-balance text-xl font-semibold leading-tight text-steel-050 sm:text-2xl">
                  {w.name}
                </h3>
                <p className="mt-3 max-w-[54ch] text-[15px] leading-relaxed text-steel-300">
                  {w.note}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-steel-700 pt-4">
                  <span className="tnum font-mono text-[11px] uppercase tracking-[0.14em] text-steel-200">
                    {w.kind}
                  </span>
                  {w.cabinets > 0 && (
                    <span className="tnum font-mono text-[11px] uppercase tracking-[0.14em] text-steel-200">
                      {w.cabinets} cabinets
                    </span>
                  )}
                  <span className="tnum font-mono text-[11px] uppercase tracking-[0.14em] text-steel-200">
                    {w.metres}
                  </span>
                  <span className="tnum ml-auto font-mono text-[11px] uppercase tracking-[0.14em] text-steel-300">
                    {w.place} · {w.year}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <Seam />

        {/* ---------------------------------------------------------------- */}
        {/* Systems — the differentiator */}
        <section
          id="systems"
          className="mx-auto grid max-w-[1600px] gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-12 lg:gap-16"
        >
          <div className="lg:col-span-7">
            <h2 className="wdth-expanded max-w-[18ch] text-balance text-3xl font-semibold leading-[1.05] tracking-[-0.02em] text-steel-050 sm:text-4xl lg:text-5xl">
              I also build the system the department runs on
            </h2>
            <p className="mt-6 max-w-[62ch] text-[15px] leading-[1.75] text-steel-300 sm:text-base">
              Most engineers inherit a spreadsheet. I wrote the register instead:
              every item, where it is, which job it went out on, what came back,
              and what has to be rented — with the stock check walked from a phone
              in the warehouse. It runs a working video department today.
            </p>
            <p className="mt-6 max-w-[62ch] text-[15px] leading-[1.75] text-steel-300 sm:text-base">
              It matters on a job for one reason: the answer to <em>can you do
              this on those dates</em> comes from a record rather than a memory.
            </p>
          </div>

          <div className="border border-steel-700 bg-steel-850 p-6 sm:p-8 lg:col-span-5">
            <div
              aria-hidden
              className="grid aspect-[4/3] grid-cols-8 grid-rows-6 gap-px bg-steel-700"
            >
              {Array.from({ length: 48 }).map((_, i) => {
                const r = Math.floor(i / 8)
                const c = i % 8
                // A job takes contiguous blocks off the shelf, never a sprinkle.
                const committed = (r >= 1 && r <= 3 && c >= 1 && c <= 4) || (r >= 4 && c >= 5 && c <= 6)
                return (
                  <div key={i} className={committed ? 'bg-led-g/80' : 'bg-steel-800'} />
                )
              })}
            </div>
            <p className="tnum mt-5 font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-steel-300">
              Placeholder figure — 16 of 48 cabinets committed to a job that
              week. The rest are free, and that is an answer a spreadsheet
              cannot give.
            </p>
          </div>
        </section>

        <Seam />

        {/* ---------------------------------------------------------------- */}
        {/* Contact — the wall goes dark but one tile */}
        <section id="contact" className="mx-auto max-w-[1600px] px-5 py-16 sm:px-8 sm:py-28">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <h2 className="wdth-expanded max-w-[14ch] text-balance text-4xl font-semibold leading-[1.02] tracking-[-0.03em] text-steel-050 sm:text-5xl lg:text-6xl">
                Tell me the room and the date
              </h2>
              <p className="mt-6 max-w-[52ch] text-[15px] leading-[1.75] text-steel-300 sm:text-base">
                Dimensions, viewing distance, ambient light and how long you have
                to load in. That is enough for a straight answer about what will
                actually work in there.
              </p>
              <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.16em] text-led-r">
                Placeholder address — replace before this goes live
              </p>
              <p className="tnum mt-2 font-mono text-sm tracking-[0.06em] text-steel-100">
                hello@akhilsekhar.com
              </p>
            </div>

            <div className="border border-steel-700 bg-steel-850 p-6 sm:p-8 lg:col-span-6">
              {sent ? (
                <div className="flex h-full min-h-[280px] flex-col justify-center">
                  <div aria-hidden className="mb-5 h-3 w-3 bg-led-g" />
                  <p className="text-xl font-semibold text-steel-050">
                    Nothing was sent.
                  </p>
                  <p className="mt-3 max-w-[46ch] text-[15px] leading-relaxed text-steel-300">
                    This form has no back end yet — it is a working front end
                    waiting for a mail route. Nothing left your browser.
                  </p>
                  <Button
                    type="button"
                    variant="secondary"
                    className="mt-8 w-fit rounded-none font-mono text-[11px] uppercase tracking-[0.18em]"
                    onClick={() => setSent(false)}
                  >
                    Back to the form
                  </Button>
                </div>
              ) : (
                <form onSubmit={submit} noValidate className="flex flex-col gap-6">
                  <div className="flex flex-col gap-2">
                    <Label
                      htmlFor="email"
                      className="font-mono text-[10px] uppercase tracking-[0.18em] text-steel-300"
                    >
                      Your email
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="name@company.com"
                      onChange={() => error && setError('')}
                      className="h-11 rounded-none border-steel-600 bg-steel-900 text-steel-050 placeholder:text-steel-300"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <Label
                      htmlFor="brief"
                      className="font-mono text-[10px] uppercase tracking-[0.18em] text-steel-300"
                    >
                      The room, the date
                    </Label>
                    <Textarea
                      id="brief"
                      name="brief"
                      rows={5}
                      placeholder="6 m x 3 m wall, exhibition hall, load in 12 March, show 14-16 March."
                      onChange={() => error && setError('')}
                      className="resize-y rounded-none border-steel-600 bg-steel-900 text-steel-050 placeholder:text-steel-300"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="font-mono text-[11px] tracking-[0.08em] text-led-r">
                      {error}
                    </p>
                  )}

                  <Button
                    type="submit"
                    className="h-12 w-full rounded-none bg-led-r font-mono text-[11px] uppercase tracking-[0.2em] text-led-w hover:bg-led-r/85"
                  >
                    Send it
                  </Button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-steel-700">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-3 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-steel-400">
            Akhil Sekhar · Riyadh
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-steel-500">
            Built as a wall is built
          </p>
        </div>
      </footer>
    </div>
  )
}
