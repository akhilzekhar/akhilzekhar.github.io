/*
  Capture every design at both device classes into ../.impeccable/review/designs.
  Usage: node scripts/shoot-all.mjs [url]
*/
import { mkdirSync } from 'node:fs'
import { resolve } from 'node:path'
import puppeteer from 'puppeteer-core'

const URL = process.argv[2] ?? 'http://localhost:5173'
const OUT = resolve(process.cwd(), '../.impeccable/review/designs')
const CHROME =
  process.env.CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe'

const SLUGS = [
  'cabinet-grid', 'spec-sheet', 'warehouse-shelf', 'flight-case', 'night-load-in',
  'pixel-map', 'wayfinding', 'load-chart', 'optics', 'swatch-book', 'slate',
]

mkdirSync(OUT, { recursive: true })

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--hide-scrollbars', '--disable-gpu'],
})

const page = await browser.newPage()

for (const slug of ['', ...SLUGS]) {
  for (const d of [
    { name: 'desktop', width: 1440, height: 900 },
    { name: 'mobile', width: 390, height: 844, mobile: true },
  ]) {
    await page.setViewport({
      width: d.width,
      height: d.height,
      isMobile: Boolean(d.mobile),
      hasTouch: Boolean(d.mobile),
    })
    await page.goto(`${URL}/${slug ? `#/${slug}` : ''}`, { waitUntil: 'load' })
    await page.evaluate(() => document.fonts.ready)
    await new Promise((r) => setTimeout(r, slug === 'cabinet-grid' ? 2600 : 700))
    const file = `${OUT}/${slug || 'gallery'}-${d.name}.png`
    await page.screenshot({ path: file, fullPage: true })
  }
  console.log(`shot ${slug || 'gallery'}`)
}

await browser.close()
