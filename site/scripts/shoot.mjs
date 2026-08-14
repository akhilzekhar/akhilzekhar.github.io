/*
  Screenshot harness. Captures the running dev server at the two device classes
  the site ships for, full page and first viewport, into ../.impeccable/review/.

  Usage: node scripts/shoot.mjs [url]
*/
import { mkdirSync } from 'node:fs'
import { resolve } from 'node:path'
import puppeteer from 'puppeteer-core'

const URL = process.argv[2] ?? 'http://localhost:5173'
const OUT = resolve(process.cwd(), '../.impeccable/review')
const CHROME =
  process.env.CHROME_PATH ??
  'C:/Program Files/Google/Chrome/Application/chrome.exe'

const DEVICES = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844, mobile: true },
]

mkdirSync(OUT, { recursive: true })

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--hide-scrollbars', '--disable-gpu'],
})

for (const d of DEVICES) {
  const page = await browser.newPage()
  await page.setViewport({
    width: d.width,
    height: d.height,
    deviceScaleFactor: 1,
    isMobile: Boolean(d.mobile),
    hasTouch: Boolean(d.mobile),
  })
  // 'load', not 'networkidle0': the dev server holds an HMR socket open for ever.
  await page.goto(URL, { waitUntil: 'load' })
  await page.evaluate(() => document.fonts.ready)
  // Let the wall finish its scan-order boot before the shutter.
  await new Promise((r) => setTimeout(r, 2600))

  await page.screenshot({ path: `${OUT}/${d.name}.png` })
  await page.screenshot({ path: `${OUT}/${d.name}-full.png`, fullPage: true })

  // The signature control, in its second state.
  const toggle = await page.$('[aria-pressed]')
  if (toggle) {
    await toggle.click()
    await new Promise((r) => setTimeout(r, 700))
    await page.screenshot({ path: `${OUT}/${d.name}-calibrated.png` })
  }
  await page.close()
}

await browser.close()
console.log(`shot ${DEVICES.length} device classes into ${OUT}`)
