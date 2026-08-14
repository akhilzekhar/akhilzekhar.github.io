import { useEffect, useRef } from 'react'

/*
  The wall itself.

  A canvas draws a real modular LED wall: cabinets on a frame, each cabinet a
  block of emitters, each emitter taking its colour by sampling an offscreen
  canvas that holds the content. The picture therefore exists only as the sum of
  the modules — which is the whole argument of this page.

  Two truths from the trade are built in rather than decorated on:
  - binning: cabinets from different production runs emit at slightly different
    levels, so an uncalibrated wall shows as a patchwork. Each cabinet carries a
    fixed gain; `calibrated` collapses them all to 1.
  - scan order: a wall does not fade up as one surface, it lights cabinet by
    cabinet as the processor picks them up.
*/

export type WallContent = {
  title: string
  subtitle: string
}

type Props = {
  content: WallContent
  calibrated: boolean
  className?: string
}

const PITCH_DESKTOP = 5 // css px between emitter centres
const PITCH_MOBILE = 4
const CAB_EMITTERS = 16 // emitters across one cabinet

// Deterministic per-cabinet gain. Real binning is fixed at manufacture, not
// random per frame — the patchwork must hold still to read as a wall fault.
function cabinetGain(col: number, row: number) {
  const n = Math.sin(col * 127.1 + row * 311.7) * 43758.5453
  const frac = n - Math.floor(n)
  return 0.86 + frac * 0.24
}

function cabinetTint(col: number, row: number) {
  const n = Math.sin(col * 269.5 + row * 183.3) * 24634.6345
  const frac = n - Math.floor(n)
  return frac - 0.5 // -0.5..0.5, drives a slight colour-temperature drift
}

export function LedWall({ content, calibrated, className }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const calibRef = useRef(calibrated)
  const bootRef = useRef(0)
  const repaintRef = useRef<() => void>(() => {})

  calibRef.current = calibrated

  // The wall is static once it is up, so a state change has to ask for a frame.
  useEffect(() => { repaintRef.current() }, [calibrated])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let start = 0
    let disposed = false

    const source = document.createElement('canvas')
    const sctx = source.getContext('2d', { willReadFrequently: true })
    if (!sctx) return

    let sample: Uint8ClampedArray | null = null
    let cols = 0
    let rows = 0
    let pitch = PITCH_DESKTOP
    let w = 0
    let h = 0

    function layout() {
      const canvas = canvasRef.current
      if (!canvas || !ctx || !sctx) return
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = Math.max(1, Math.floor(rect.width))
      h = Math.max(1, Math.floor(rect.height))
      pitch = w < 720 ? PITCH_MOBILE : PITCH_DESKTOP

      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      cols = Math.floor(w / pitch)
      rows = Math.floor(h / pitch)

      // The content is drawn once at emitter resolution, then read as data.
      source.width = cols
      source.height = rows
      sctx.clearRect(0, 0, cols, rows)

      // The wall is ON, showing a low grey field. This is not decoration: a
      // flat grey is exactly what a wall is put to when its cabinets are being
      // judged, because that is where binning differences show.
      sctx.fillStyle = '#2a2e31'
      sctx.fillRect(0, 0, cols, rows)

      sctx.textAlign = 'center'
      sctx.textBaseline = 'middle'

      // A narrow wall stacks the name rather than shrinking it. A wall's job is
      // to be read from the back of the room; a small name on a phone fails it.
      const lines = w < 720 ? content.title.split(' ') : [content.title]
      const maxTitle = cols * 0.88

      let titleSize = Math.floor(rows * (lines.length > 1 ? 0.16 : 0.2))
      const widest = () => {
        sctx.font = `700 ${titleSize}px "Archivo Variable", system-ui, sans-serif`
        return Math.max(...lines.map((l) => sctx.measureText(l).width))
      }
      while (titleSize > 6 && widest() > maxTitle) titleSize -= 1

      const lineStep = Math.round(titleSize * 1.02)
      const blockH = Math.max(2, Math.round(rows * 0.013))
      const subSize = Math.max(7, Math.round(titleSize * 0.2))
      const stackH = lines.length * lineStep + blockH + Math.round(subSize * 2.4)
      let y = Math.round(rows * 0.5 - stackH / 2 + lineStep / 2)

      sctx.fillStyle = '#fffdf6'
      sctx.font = `700 ${titleSize}px "Archivo Variable", system-ui, sans-serif`
      for (const line of lines) {
        sctx.fillText(line, cols / 2, y)
        y += lineStep
      }

      // The red block is a content element, not chrome: a wall in service is
      // nearly always carrying a graphic beside the words.
      const blockW = Math.round(Math.min(maxTitle, widest()))
      const blockY = y - Math.round(lineStep * 0.28)
      sctx.fillStyle = '#ff2e12'
      sctx.fillRect(Math.round((cols - blockW) / 2), blockY, blockW, blockH)

      // The wall carries only what it can carry legibly. At any width, a
      // twenty-three character role line lands at a handful of emitters per
      // letter and reads as mush, so the page sets that line in real type and
      // the wall is left to do the one thing it does well: the name, huge.
      if (content.subtitle) {
        let sub = subSize
        const fitSub = () => {
          sctx.font = `600 ${sub}px "Archivo Variable", system-ui, sans-serif`
          return sctx.measureText(content.subtitle).width
        }
        while (sub > 6 && fitSub() > blockW) sub -= 1
        sctx.font = `600 ${sub}px "Archivo Variable", system-ui, sans-serif`
        sctx.fillStyle = '#fffdf6'
        sctx.fillText(content.subtitle, cols / 2, blockY + blockH + Math.round(sub * 1.3))
      }

      sample = sctx.getImageData(0, 0, cols, rows).data
    }

    function draw(now: number) {
      if (disposed) return
      const ctx2 = ctx
      if (!ctx2 || !sample) return
      if (!start) start = now

      const boot = reduced ? 1 : Math.min(1, (now - start) / 1600)
      bootRef.current = boot
      const cabCols = Math.ceil(cols / CAB_EMITTERS)
      const cabRows = Math.ceil(rows / CAB_EMITTERS)
      const cabTotal = cabCols * cabRows

      ctx2.clearRect(0, 0, w, h)
      ctx2.fillStyle = '#17191b'
      ctx2.fillRect(0, 0, w, h)

      const dot = Math.max(1.6, pitch - 2.1)
      const calib = calibRef.current

      for (let r = 0; r < rows; r++) {
        const cabRow = Math.floor(r / CAB_EMITTERS)
        for (let c = 0; c < cols; c++) {
          const cabCol = Math.floor(c / CAB_EMITTERS)

          // Scan order: the processor picks cabinets up one at a time.
          const cabIndex = cabRow * cabCols + cabCol
          const lead = cabTotal === 0 ? 1 : cabIndex / cabTotal
          const reveal = Math.max(0, Math.min(1, (boot - lead * 0.72) / 0.28))
          if (reveal <= 0) continue

          const i = (r * cols + c) * 4
          const a = sample[i + 3] / 255
          const x = c * pitch + pitch / 2
          const y = r * pitch + pitch / 2

          if (a < 0.06) continue

          const gain = calib ? 1 : cabinetGain(cabCol, cabRow)
          const tint = calib ? 0 : cabinetTint(cabCol, cabRow)
          const red = Math.min(255, sample[i] * gain + tint * 26)
          const green = Math.min(255, sample[i + 1] * gain - tint * 10)
          const blue = Math.min(255, sample[i + 2] * gain - tint * 30)

          ctx2.fillStyle = `rgba(${red | 0},${green | 0},${blue | 0},${a * reveal})`
          ctx2.fillRect(x - dot / 2, y - dot / 2, dot, dot)
        }
      }

      // Seams. On a good wall you cannot see them; here they are the point.
      ctx2.strokeStyle = 'rgba(10,11,12,0.95)'
      ctx2.lineWidth = 2
      ctx2.beginPath()
      for (let cc = 1; cc < cabCols; cc++) {
        const x = Math.floor(cc * CAB_EMITTERS * pitch) + 0.5
        ctx2.moveTo(x, 0)
        ctx2.lineTo(x, h)
      }
      for (let cr = 1; cr < cabRows; cr++) {
        const y = Math.floor(cr * CAB_EMITTERS * pitch) + 0.5
        ctx2.moveTo(0, y)
        ctx2.lineTo(w, y)
      }
      ctx2.stroke()

      // Stop when the wall is up. ~44,000 fillRects a frame for ever is a
      // battery bill for a picture that is no longer changing; resize and the
      // calibrate toggle each ask for one more frame.
      if (boot < 1) raf = requestAnimationFrame(draw)
    }

    function repaint() {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(draw)
    }
    repaintRef.current = repaint

    function reset() {
      layout()
      start = 0
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(draw)
    }

    const fonts = (document as Document & { fonts?: FontFaceSet }).fonts
    if (fonts?.ready) fonts.ready.then(() => { if (!disposed) reset() })
    reset()

    const ro = new ResizeObserver(() => { layout(); repaint() })
    ro.observe(canvas)

    return () => {
      disposed = true
      cancelAnimationFrame(raf)
      ro.disconnect()
    }
  }, [content.title, content.subtitle])

  return (
    <canvas
      ref={canvasRef}
      className={className}
      role="img"
      aria-label={content.subtitle ? `${content.title} — ${content.subtitle}` : content.title}
    />
  )
}
