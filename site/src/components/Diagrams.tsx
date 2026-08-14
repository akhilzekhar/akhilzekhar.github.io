/*
  Authored drawings, in the wall's own grammar: steel line, one emissive colour
  per drawing, mono callouts. These teach the mechanism rather than illustrate a
  heading — a client who understands why a blend zone exists believes the
  engineer who mentions it.

  All three share one 280 x 176 frame with a 12-unit margin, so the labels have
  somewhere to sit and no drawing is cropped by its own viewBox.
*/

const label = 'font-mono text-[8px] tracking-[0.16em] uppercase'

export function BinningDiagram() {
  const cols = 8
  const rows = 4
  const cell = 30
  const x0 = 12
  const y0 = 14
  const cells = []
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      // Batch B occupies the middle three columns — one delivery, one bin.
      const batchB = c >= 3 && c <= 5
      cells.push(
        <rect
          key={`${r}-${c}`}
          x={x0 + c * cell + 1}
          y={y0 + r * cell + 1}
          width={cell - 2}
          height={cell - 2}
          fill="#ff2e12"
          opacity={batchB ? 0.58 : 0.95}
        />,
      )
    }
  }
  const gridW = cols * cell
  const gridH = rows * cell
  return (
    <svg viewBox="0 0 280 176" className="w-full" aria-labelledby="binning-t">
      <title id="binning-t">
        A red wall where the middle three columns of cabinets come from a second batch and emit
        dimmer, showing as a visible patch
      </title>
      <g>{cells}</g>
      <rect x={x0} y={y0} width={gridW} height={gridH} fill="none" stroke="#5b6165" />
      <line x1={x0 + 3 * cell} y1={y0 + gridH} x2={x0 + 3 * cell} y2={y0 + gridH + 12} stroke="#7d8387" />
      <line x1={x0 + 6 * cell} y1={y0 + gridH} x2={x0 + 6 * cell} y2={y0 + gridH + 12} stroke="#7d8387" />
      <text x={x0 + 1.5 * cell} y={y0 + gridH + 26} textAnchor="middle" className={label} fill="#a4a9ac">
        batch a
      </text>
      <text x={x0 + 4.5 * cell} y={y0 + gridH + 26} textAnchor="middle" className={label} fill="#ff2e12">
        batch b
      </text>
      <text x={x0 + 7 * cell} y={y0 + gridH + 26} textAnchor="middle" className={label} fill="#a4a9ac">
        batch a
      </text>
    </svg>
  )
}

export function BlendDiagram() {
  return (
    <svg viewBox="0 0 280 176" className="w-full" aria-labelledby="blend-t">
      <title id="blend-t">
        Two projectors overlapping on one wall, with the blend zone in the middle and a blind spot
        cast behind a column
      </title>

      <rect x={20} y={16} width={240} height={86} fill="#1d2022" stroke="#5b6165" />

      <polygon points="70,138 20,24 150,24" fill="#2e6bff" opacity={0.2} />
      <polygon points="210,138 130,24 260,24" fill="#2e6bff" opacity={0.2} />
      <rect x={130} y={24} width={20} height={78} fill="#2e6bff" opacity={0.36} />

      <rect x={176} y={44} width={11} height={58} fill="#2f3336" stroke="#7d8387" />
      <polygon points="187,44 232,80 232,102 187,102" fill="#0e1011" opacity={0.9} />

      <circle cx={70} cy={142} r={4} fill="#c6cacc" />
      <circle cx={210} cy={142} r={4} fill="#c6cacc" />

      <line x1={140} y1={102} x2={140} y2={112} stroke="#2e6bff" />
      <text x={140} y={124} textAnchor="middle" className={label} fill="#2e6bff">blend</text>

      <line x1={210} y1={102} x2={210} y2={112} stroke="#ff2e12" />
      <text x={210} y={124} textAnchor="middle" className={label} fill="#ff2e12">blind spot</text>

      <text x={54} y={166} textAnchor="middle" className={label} fill="#a4a9ac">projector 1</text>
      <text x={226} y={166} textAnchor="middle" className={label} fill="#a4a9ac">projector 2</text>
    </svg>
  )
}

export function SignalDiagram() {
  return (
    <svg viewBox="0 0 280 176" className="w-full" aria-labelledby="signal-t">
      <title id="signal-t">
        One source feeding two processors over separate fibre paths into one wall, either path alone
        sufficient
      </title>

      <rect x={12} y={62} width={52} height={32} fill="#1d2022" stroke="#7d8387" />
      <text x={38} y={82} textAnchor="middle" className={label} fill="#c6cacc">source</text>

      <rect x={114} y={18} width={54} height={32} fill="#1d2022" stroke="#12e052" />
      <text x={141} y={38} textAnchor="middle" className={label} fill="#12e052">proc a</text>
      <rect x={114} y={106} width={54} height={32} fill="#1d2022" stroke="#12e052" />
      <text x={141} y={126} textAnchor="middle" className={label} fill="#12e052">proc b</text>

      <rect x={216} y={46} width={52} height={64} fill="#1d2022" stroke="#7d8387" />
      <text x={242} y={82} textAnchor="middle" className={label} fill="#c6cacc">wall</text>

      <path d="M64 72 C 92 72, 92 34, 114 34" fill="none" stroke="#12e052" strokeWidth={1.5} />
      <path d="M64 84 C 92 84, 92 122, 114 122" fill="none" stroke="#12e052" strokeWidth={1.5} />
      <path d="M168 34 C 196 34, 196 66, 216 66" fill="none" stroke="#12e052" strokeWidth={1.5} />
      <path
        d="M168 122 C 196 122, 196 90, 216 90"
        fill="none"
        stroke="#12e052"
        strokeWidth={1.5}
        strokeDasharray="4 3"
      />

      <text x={140} y={166} textAnchor="middle" className={label} fill="#a4a9ac">
        either path alone carries the show
      </text>
    </svg>
  )
}
