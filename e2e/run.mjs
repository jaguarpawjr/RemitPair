/**
 * Browser checks against the production build. Run `npm run build` first.
 * Uses the installed Chrome (set E2E_CHANNEL=msedge for Edge). No test server needed.
 */
import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'
import { preview } from 'vite'

const SHOTS = fileURLToPath(new URL('./screenshots/', import.meta.url))
const AXE = createRequire(import.meta.url).resolve('axe-core')
await mkdir(SHOTS, { recursive: true })

const FRESH = '2026-12-27T15:20:00Z'
const NEXT_WEEK = '2027-01-03T10:00:00Z'
const ALL3 = 'providers=remitly,taptap-send,worldremit'
const PAGES = {
  landing: '/',
  setup: `/setup?from=us&amount=200&${ALL3}`,
  'results-today': `/results?from=uk&amount=200&wallet=airteltigo&when=today&providers=remitly,sendwave,worldremit`,
  results: `/results?from=us&amount=200&wallet=mtn&${ALL3}`,
  'results-limit': `/results?from=uk&amount=1000&${ALL3}`,
  empty: '/results?from=uk&amount=200',
  examples: '/examples',
  methodology: '/methodology',
}

const server = await preview({ preview: { port: 0, open: false }, logLevel: 'error' })
const base = server.resolvedUrls.local[0].replace(/\/$/, '')
const browser = await chromium.launch({ channel: process.env.E2E_CHANNEL ?? 'chrome' })

async function open(path, { width = 1280, height = 900, time = FRESH } = {}) {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce' })
  await context.clock.setFixedTime(new Date(time))
  const page = await context.newPage()
  page.setDefaultTimeout(8000)
  page.problems = []
  page.on('console', (m) => ['error', 'warning'].includes(m.type()) && page.problems.push(m.text()))
  page.on('pageerror', (e) => page.problems.push(e.message))
  await page.goto(base + path)
  await page.evaluate(() => document.fonts.ready)
  return page
}
const text = (page) => page.locator('main').innerText()
const params = (page) => new URL(page.url()).searchParams

const tests = {
  async 'full journey from landing to provider link'() {
    const p = await open('/')
    await p.getByLabel('Sending from').selectOption('us')
    await p.getByLabel('Total you want to spend').fill('300')
    await p.getByLabel('Recipient’s wallet').selectOption('telecel')
    await p.getByRole('button', { name: 'Compare transfers' }).click()
    await p.waitForURL(/\/setup/)
    assert.equal(await p.getByLabel('Total you want to spend').inputValue(), '300')
    await p.getByRole('button', { name: 'See comparison' }).click()
    assert.match(await text(p), /Choose at least two providers to compare/)
    await p.getByRole('checkbox', { name: /Taptap Send/ }).check()
    await p.getByRole('button', { name: 'See comparison' }).click()
    assert.match(await text(p), /Choose one more provider/)
    await p.getByRole('checkbox', { name: /WorldRemit/ }).check()
    await p.getByRole('checkbox', { name: /Remitly/ }).check()
    assert.equal(await p.getByRole('checkbox', { name: 'Sendwave' }).isDisabled(), true)
    await p.getByRole('button', { name: 'See comparison' }).click()
    await p.waitForURL(/\/results/)
    const t = await text(p)
    assert.match(t, /Taptap Send costs the least/)
    assert.match(t, /GHS 3,607\.50 to Telecel Cash/)
    const link = p.getByRole('link', { name: /Visit Taptap Send/ })
    assert.match(await link.getAttribute('href'), /^https:\/\/www\.taptapsend\.com/)
    assert.equal(await link.getAttribute('target'), '_blank')
    assert.match(await link.getAttribute('rel'), /noreferrer/)
    return p
  },
  async 'amount validation blocks bad input'() {
    const p = await open('/')
    for (const [value, message] of [['', /Enter the amount/], ['abc', /in numbers/], ['5', /between £20 and £2,000/], ['5000', /between £20/]]) {
      await p.getByLabel('Total you want to spend').fill(value)
      await p.getByRole('button', { name: 'Compare transfers' }).click()
      assert.match(await p.getByRole('alert').innerText(), message)
      assert.equal(new URL(p.url()).pathname, '/')
    }
    return p
  },
  async 'typing in the middle of the amount keeps the caret in place'() {
    const p = await open('/')
    const box = p.getByLabel('Total you want to spend')
    await box.fill('100')
    await box.press('Home')
    await box.press('ArrowRight')
    await box.pressSequentially('55')
    assert.equal(await box.inputValue(), '15500')
    return p
  },
  async 'priority, sorting, swapping, adding and removing'() {
    const p = await open(PAGES.results)
    const heads = () => p.getByRole('columnheader').locator('select').evaluateAll((s) => s.map((x) => x.selectedOptions[0].text))
    assert.deepEqual(await heads(), ['Taptap Send', 'WorldRemit', 'Remitly'])
    await p.getByLabel('Order columns by').selectOption('name')
    assert.deepEqual(await heads(), ['Remitly', 'Taptap Send', 'WorldRemit'])
    await p.getByText('Need it today', { exact: true }).first().click()
    assert.equal(params(p).get('when'), 'today')
    assert.match(await text(p), /Remitly: It does not publish a maximum delivery time/)
    await p.getByLabel('Change Remitly').selectOption('sendwave')
    assert.ok((await heads()).includes('Sendwave'))
    await p.getByRole('button', { name: 'Remove Sendwave' }).click()
    assert.equal((await heads()).length, 2)
    assert.equal(await p.getByRole('button', { name: /^Remove/ }).count(), 0)
    await p.getByLabel('Add a provider').selectOption('remitly')
    assert.equal((await heads()).length, 3)
    return p
  },
  async 'differences only and folding sections'() {
    const p = await open(PAGES.results)
    const header = (name) => p.getByRole('rowheader', { name })
    assert.equal(await header('Mid-market recorded').count(), 1)
    await p.getByLabel('Show only differences').check()
    assert.equal(await header('Mid-market recorded').count(), 0)
    assert.equal(await header('Recipient gets').count(), 1)
    await p.getByRole('button', { name: 'Recipient payout' }).click()
    assert.equal(await header('Recipient gets').count(), 0)
    await p.getByRole('button', { name: 'Open all sections' }).click()
    assert.equal(await header('Recipient gets').count(), 1)
    return p
  },
  async 'UK tie is reported as a tie'() {
    const p = await open(`/results?from=uk&amount=200&${ALL3}`)
    assert.match(await text(p), /(Remitly and Taptap Send|Taptap Send and Remitly) are level/)
    assert.match(await text(p), /treat them as about equal/)
    return p
  },
  async 'stale quotes use a warning and the past tense'() {
    const p = await open(PAGES.results, { time: NEXT_WEEK })
    const t = await text(p)
    assert.match(t, /These quotes are out of date/)
    assert.match(t, /Taptap Send cost the least/)
    assert.doesNotMatch(t, /costs the least/)
    assert.match(t, /Stale/)
    return p
  },
  async 'limits and unconfirmed rates are explained'() {
    const p = await open(PAGES['results-limit'])
    assert.match(await text(p), /Taptap Send: GHS 15,330\.00 is above its GHS 15,000\.00 limit/)
    assert.match(await text(p), /Only Remitly has a usable quote here/)
    assert.doesNotMatch(await text(p), /Yes, by its estimate/)
    const r = await open(PAGES['results-today'])
    assert.match(await text(r), /Check first with WorldRemit: This payout may be above a wallet limit/)
    const q = await open(`/results?from=us&amount=150&${ALL3}`)
    assert.match(await text(q), /Remitly: Its rate for \$150 could not be confirmed/)
    assert.deepEqual(q.problems, [])
    return p
  },
  async 'cost breakdown matches the table'() {
    const p = await open(PAGES.results)
    await p.getByRole('radio', { name: 'Remitly' }).check({ force: true })
    const t = await text(p)
    assert.match(t, /Total effective cost\s+GHS 24\.60/)
    assert.match(t, /or 1\.03% of your money\. No fee is shown/)
    return p
  },
  async 'worked examples show each lesson'() {
    const p = await open('/examples')
    const pick = (name) => p.getByText(name, { exact: true }).click()
    assert.match(await text(p), /Example A costs the least/)
    assert.match(await text(p), /£3\.99, added on top/)
    await pick('Similar rates, different speeds')
    await p.getByText('Need it today', { exact: true }).first().click()
    assert.match(await text(p), /Example B pays most among same-day options/)
    await pick('No mid-market rate')
    assert.match(await text(p), /Unable to calculate/)
    await pick('Not enough information')
    assert.match(await text(p), /No reliable answer from these quotes/)
    await p.getByText('Example A', { exact: true }).last().click()
    return p
  },
  async 'bad addresses are handled'() {
    const p = await open('/results?from=xx&amount=200&wallet=zzz&providers=nope,remitly,remitly')
    assert.match(await text(p), /Choose at least two providers/)
    const q = await open('/results?amount=%3Cscript%3E&providers=remitly,sendwave')
    assert.match(await text(q), /Enter an amount in numbers/)
    const r = await open('/nowhere')
    assert.match(await text(r), /This page does not exist/)
    return p
  },
  async 'keyboard: skip link, tips and Escape'() {
    const p = await open(PAGES.results)
    await p.keyboard.press('Tab')
    assert.equal(await p.evaluate(() => document.activeElement.textContent), 'Skip to content')
    const tip = p.getByRole('button', { name: 'About Transfer fee' })
    await tip.focus()
    await p.keyboard.press('Enter')
    assert.equal(await tip.getAttribute('aria-expanded'), 'true')
    await p.keyboard.press('Escape')
    assert.equal(await tip.getAttribute('aria-expanded'), 'false')
    return p
  },
  async 'table header stays pinned while scrolling'() {
    const p = await open(PAGES.results, { width: 375, height: 700 })
    await p.getByRole('rowheader', { name: 'Quote expires' }).scrollIntoViewIfNeeded()
    const top = await p.getByRole('columnheader', { name: 'Taptap Send' }).evaluate((e) => e.getBoundingClientRect().top)
    assert.ok(top >= -1 && top < 5, `header top is ${top}`)
    await p.screenshot({ path: `${SHOTS}mobile-pinned.png` })
    return p
  },
}

// Each page at each width: accessibility scan, no sideways scrolling, screenshot.
for (const [name, path] of Object.entries(PAGES)) {
  for (const width of [320, 375, 768, 1280]) {
    tests[`layout and accessibility: ${name} at ${width}px`] = async () => {
      const p = await open(path, { width })
      const overflow = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth)
      assert.ok(overflow <= 0, `page is ${overflow}px too wide`)
      await p.addScriptTag({ path: AXE })
      const found = await p.evaluate(async () => (await window.axe.run()).violations.map((v) => `${v.impact} ${v.id}: ${v.nodes[0].html.slice(0, 140)} (${v.nodes.length})`))
      assert.deepEqual(found, [])
      if (width !== 320) await p.screenshot({ path: `${SHOTS}${name}-${width}.png`, fullPage: true })
      return p
    }
  }
}

let failed = 0
const queue = Object.entries(tests)
await Promise.all(Array.from({ length: 6 }, async () => {
  for (let next = queue.shift(); next; next = queue.shift()) {
    const [name, run] = next
    try {
      const page = await run()
      assert.deepEqual(page.problems, [], 'console errors')
      console.log(`pass  ${name}`)
    } catch (error) {
      failed++
      console.log(`FAIL  ${name}\n      ${error.message.slice(0, 700)}`)
    }
  }
}))
console.log(`\n${Object.keys(tests).length - failed} passed, ${failed} failed`)
await browser.close()
await server.close()
process.exit(failed ? 1 : 0)
