/*
  One set of facts for every design.

  PLACEHOLDER — the owner confirmed on 2026-08-14 that he has no photos, no
  project list and no bio yet. Every project, figure, venue, date and the email
  address below is invented so the designs have real material to be judged
  against. REPLACE.md at the repo root is the list of what to swap. Nothing here
  is a claim.
*/

export const NAME = 'Akhil Sekhar'
export const ROLE = 'Video engineer'
export const CITY = 'Riyadh'
export const EMAIL = 'hello@akhilsekhar.com'

export const LEDE =
  'I build the picture in a room and keep it alive through the show — LED walls, projection, and the racks behind them.'

export const DISCIPLINES = [
  {
    id: 'led',
    short: 'LED walls',
    title: 'LED walls that hold one picture',
    body:
      'A wall is hundreds of cabinets from different production runs. Binning drifts between runs, so two batches on one wall show as patches of a different red — visible from the back of the room, invisible on a spec sheet. Cabinets get grouped by model and batch before they ever reach the frame.',
    line: 'the fix happens in the warehouse, not on site',
  },
  {
    id: 'projection',
    short: 'Projection',
    title: 'Projection that survives the room',
    body:
      'Two machines overlapping give you a blend zone to align and a blind spot behind every column, truss leg and hanging sign. The blind spot is the number an optimistic drawing leaves out and the first thing a client asks about on site. It gets stated before the order, not after.',
    line: 'the blind spot is quoted up front',
  },
  {
    id: 'signal',
    short: 'Signal and racks',
    title: 'Signal paths with a second answer',
    body:
      'A show day has no second take. Source to processor to wall runs twice on separate fibre, so a cut cable is a moment nobody in the room notices. Redundancy is not a premium line item here; it is what the rack is for.',
    line: 'either path alone carries the show',
  },
]

export type Job = {
  name: string
  place: string
  year: string
  kind: 'LED' | 'PROJECTION' | 'SIGNAL'
  figure: string
  second: string
  note: string
}

export const WORK: Job[] = [
  {
    name: 'Exhibition hall, main concourse',
    place: 'Riyadh',
    year: '2026',
    kind: 'LED',
    figure: '240 cabinets',
    second: '38.4 m²',
    note: 'Two walls and a header, run from a doubled processor pair.',
  },
  {
    name: 'Ministry summit, plenary room',
    place: 'Jeddah',
    year: '2025',
    kind: 'PROJECTION',
    figure: '4-machine blend',
    second: '26 m wide',
    note: 'Edge blend across a curved wall with a column in the throw.',
  },
  {
    name: 'Retail launch, atrium column',
    place: 'Riyadh',
    year: '2025',
    kind: 'LED',
    figure: '96 cabinets',
    second: '15.4 m²',
    note: 'Curved cabinet set, corner modules on every vertical.',
  },
  {
    name: 'Broadcast studio refit',
    place: 'Riyadh',
    year: '2024',
    kind: 'SIGNAL',
    figure: '2 racks',
    second: '3 positions',
    note: 'Full rack rebuild with redundant fibre to three positions.',
  },
]

export const SYSTEMS_TITLE = 'I also build the system the department runs on'
export const SYSTEMS_BODY =
  'Most engineers inherit a spreadsheet. I wrote the register instead: every item, where it is, which job it went out on, what came back, and what has to be rented — with the stock check walked from a phone in the warehouse. It runs a working video department today.'
export const SYSTEMS_LINE =
  'It matters on a job for one reason: the answer to “can you do this on those dates” comes from a record rather than a memory.'

export const CONTACT_TITLE = 'Tell me the room and the date'
export const CONTACT_BODY =
  'Dimensions, viewing distance, ambient light and how long you have to load in. That is enough for a straight answer about what will actually work in there.'

export const PLACEHOLDER_NOTE =
  'Placeholder entries — every name, venue, date and figure is invented and waiting to be replaced with real jobs.'
