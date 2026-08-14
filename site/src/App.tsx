import { useEffect, useState } from 'react'
import { CabinetGrid } from '@/designs/CabinetGrid'
import { FlightCase } from '@/designs/FlightCase'
import { PixelMap } from '@/designs/PixelMap'
import { Wayfinding } from '@/designs/Wayfinding'
import { LoadChart } from '@/designs/LoadChart'
import { Optics } from '@/designs/Optics'
import { SwatchBook } from '@/designs/SwatchBook'
import { Slate } from '@/designs/Slate'
import { WarehouseShelf } from '@/designs/WarehouseShelf'
import { NightLoadIn } from '@/designs/NightLoadIn'
import { SpecSheet } from '@/designs/SpecSheet'

/*
  Eleven homepages, one product. Every page states the same facts in the same
  order; only the world changes. The gallery exists so they can be compared
  rather than remembered — a design you have to recall is a design you are
  judging from memory.

  This router is a hash router on purpose: no dependency, and every page is a
  link you can send.
*/

type Design = {
  slug: string
  name: string
  world: string
  palette: string[]
  page: () => React.ReactElement
}

const DESIGNS: Design[] = [
  {
    slug: 'cabinet-grid',
    name: 'Cabinet grid',
    world: 'The wall as an object — modules, seams, and binning you can calibrate away.',
    palette: ['#17191b', '#ff2e12', '#12e052', '#c6cacc'],
    page: () => <CabinetGrid />,
  },
  {
    slug: 'spec-sheet',
    name: 'Spec sheet',
    world: 'The manufacturer datasheet. Tables, part numbers, facts with no adjectives.',
    palette: ['#f4f3ef', '#0f2a4a', '#c4402a', '#5a6b80'],
    page: () => <SpecSheet />,
  },
  {
    slug: 'warehouse-shelf',
    name: 'Warehouse shelf',
    world: 'Bay numbers, barcodes and stock cards — the world of the register he built.',
    palette: ['#d8d3c6', '#1b1b18', '#b0301f', '#6b6657'],
    page: () => <WarehouseShelf />,
  },
  {
    slug: 'flight-case',
    name: 'Flight case',
    world: 'Anvil black, stencilled capitals, road labels and a hazard yellow warning.',
    palette: ['#100f0e', '#ff6a00', '#ffd400', '#9a978e'],
    page: () => <FlightCase />,
  },
  {
    slug: 'night-load-in',
    name: 'Night load-in',
    world: 'The hall at 4am. Work lights, tape marks, an empty room becoming a show.',
    palette: ['#0c0e0c', '#ffe9a8', '#e8e23a', '#b9bcae'],
    page: () => <NightLoadIn />,
  },
  {
    slug: 'pixel-map',
    name: 'Pixel map',
    world: 'The sheet a processor is loaded from: tiles by port and position.',
    palette: ['#0e1216', '#1e6fd9', '#c9cdd2', '#171b21'],
    page: () => <PixelMap />,
  },
  {
    slug: 'wayfinding',
    name: 'Wayfinding',
    world: 'An exhibition centre sign programme, Arabic and English set as equals.',
    palette: ['#0b3d2a', '#ffffff', '#f0b429', '#093223'],
    page: () => <Wayfinding />,
  },
  {
    slug: 'load-chart',
    name: 'Load chart',
    world: 'Steel, shackles and working load limits. Everything up there weighs something.',
    palette: ['#161718', '#ffc400', '#d7dade', '#8a8f95'],
    page: () => <LoadChart />,
  },
  {
    slug: 'optics',
    name: 'Optics',
    world: 'Throw geometry and falloff. The page is laid out the way the beam falls.',
    palette: ['#07080b', '#ffd678', '#c8cdd6', '#171a21'],
    page: () => <Optics />,
  },
  {
    slug: 'swatch-book',
    name: 'Swatch book',
    world: 'The punched book of lighting gels. Colour as a part number, not a mood.',
    palette: ['#ede8dc', '#c8102e', '#0057b8', '#f2a900'],
    page: () => <SwatchBook />,
  },
  {
    slug: 'slate',
    name: 'Slate and timecode',
    world: 'White rule on black, take numbers, and a clock running in the corner.',
    palette: ['#0a0a0a', '#efefef', '#ff3b30', '#9a9a9a'],
    page: () => <Slate />,
  },
]

function useRoute() {
  const [hash, setHash] = useState(() => window.location.hash)
  useEffect(() => {
    const on = () => setHash(window.location.hash)
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  const match = hash.match(/^#\/([a-z-]+)/)
  return match ? match[1] : ''
}

function Gallery() {
  return (
    <div className="min-h-screen bg-steel-900 text-steel-100">
      <header className="border-b border-steel-700">
        <div className="mx-auto max-w-[1400px] px-5 py-12 sm:px-8 sm:py-16">
          <h1 className="wdth-expanded max-w-[20ch] text-balance text-4xl font-semibold leading-[1.02] tracking-[-0.03em] text-steel-050 sm:text-5xl lg:text-6xl">
            Eleven homepages for akhilsekhar.com
          </h1>
          <p className="mt-6 max-w-[68ch] text-[16px] leading-[1.8] text-steel-300">
            Same facts, same order, eleven different worlds. Every project, figure,
            venue, date and the email address are placeholders — none of them is a
            claim, and REPLACE.md lists what to swap. Open one, scroll it, come
            back.
          </p>
        </div>
      </header>

      <ul className="mx-auto grid max-w-[1400px] gap-px bg-steel-700 sm:grid-cols-2 lg:grid-cols-3">
        {DESIGNS.map((d, i) => (
          <li key={d.slug} className="bg-steel-900">
            <a
              href={`#/${d.slug}`}
              className="group flex h-full flex-col gap-4 p-6 transition-colors hover:bg-steel-850 sm:p-8"
            >
              <div aria-hidden className="flex h-20 gap-px bg-steel-700">
                {d.palette.map((c) => (
                  <span key={c} className="flex-1" style={{ background: c }} />
                ))}
              </div>
              <div>
                <div className="flex items-baseline gap-3">
                  <span className="tnum font-mono text-[11px] tracking-[0.14em] text-steel-400">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h2 className="text-xl font-semibold text-steel-050 group-hover:text-led-w">
                    {d.name}
                  </h2>
                </div>
                <p className="mt-2 max-w-[42ch] text-[14px] leading-relaxed text-steel-300">
                  {d.world}
                </p>
              </div>
            </a>
          </li>
        ))}
      </ul>

      <footer className="mx-auto max-w-[1400px] px-5 py-10 sm:px-8">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-steel-400">
          Akhil Sekhar · Riyadh · none of this is live
        </p>
      </footer>
    </div>
  )
}

export default function App() {
  const slug = useRoute()
  const design = DESIGNS.find((d) => d.slug === slug)
  useEffect(() => {
    document.title = design
      ? `${design.name} — Akhil Sekhar`
      : 'Eleven homepages — Akhil Sekhar'
  }, [design])
  return design ? design.page() : <Gallery />
}
