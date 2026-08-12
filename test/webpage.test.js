import { describe, it, expect, beforeEach } from 'vitest'
import { readFileSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { JSDOM } from 'jsdom'

const path = (rel) => fileURLToPath(new URL(rel, import.meta.url))
const read = (rel) => readFileSync(path(rel), 'utf8')

const html = read('../src/index.html')
const scriptSource = (() => {
  try { return read('../src/script.js') } catch { return '' }
})()

const staticDoc = new JSDOM(html).window.document

// Regex checks below run against the code with comments stripped. The starter
// ships worked examples in its comments, so scanning the raw source would hand
// out points to a student who edited nothing.
const codeOnly = (src) => src
  .replace(/\/\*[\s\S]*?\*\//g, ' ')
  .replace(/(^|[^:'"`\\])\/\/.*$/gm, '$1')
const code = codeOnly(scriptSource)


async function freshPage () {
  const dom = new JSDOM(html, {
    runScripts: 'dangerously',
    resources: 'usable',
    url: pathToFileURL(path('../src/index.html')).href,
  })
  await new Promise((resolve) => {
    if (dom.window.document.readyState === 'complete') return resolve()
    dom.window.addEventListener('load', resolve)
    setTimeout(resolve, 3000)
  })
  const doc = dom.window.document

  const search = (text) => {
    const el = doc.querySelector('#search')
    if (!el) throw new Error('no element matches #search')
    el.value = String(text)
    el.dispatchEvent(new dom.window.Event('input', { bubbles: true }))
    el.dispatchEvent(new dom.window.Event('keyup', { bubbles: true }))
    el.dispatchEvent(new dom.window.Event('change', { bubbles: true }))
  }
  const items = () => [...doc.querySelectorAll('#menu li')]
  // The dish name is whatever text is left once the price and any badge are
  // taken out, so a student's own markup inside the <li> does not matter.
  const nameOf = (li) => {
    let text = li.textContent
    for (const part of li.querySelectorAll('.price, .spicy')) {
      text = text.replace(part.textContent, ' ')
    }
    return text.replace(/\s+/g, ' ').trim()
  }
  const names = () => items().map(nameOf)
  const textOf = (sel) => (doc.querySelector(sel)?.textContent ?? '').trim()
  return { doc, search, items, names, textOf }
}

const numbersIn = (text) =>
  (String(text).replace(/,/g, '').match(/-?\d+(?:\.\d+)?/g) ?? []).map(Number)

const oneNumber = (text) => {
  const found = numbersIn(text)
  return found.length ? found[found.length - 1] : NaN
}

let page
beforeEach(async () => { page = await freshPage() })

// ---- Foundation ----
describe('Foundation - a valid HTML5 page', () => {
  it('has a doctype, <html lang>, a <head> with <title> + charset, and a <body>', () => {
    expect(staticDoc.doctype?.name?.toLowerCase(), 'Start the file with <!DOCTYPE html>').toBe('html')
    expect(staticDoc.documentElement.getAttribute('lang'), 'Set a language, e.g. <html lang="en">').toBeTruthy()
    expect(staticDoc.querySelector('head title'), 'Add a <title> inside <head>').not.toBeNull()
    expect(staticDoc.title.trim(), 'Put some text inside <title>').toBeTruthy()
    expect(staticDoc.querySelector('meta[charset]'), 'Add <meta charset="utf-8"> inside <head>').not.toBeNull()
    expect(staticDoc.body, 'Wrap your page content in a <body>').not.toBeNull()
  })
})

// ---- The page ----
describe('The search page', () => {
  it('has an empty #menu, a #search box, a #count and an #empty message slot', () => {
    const list = staticDoc.querySelector('#menu')
    expect(list, 'Add an empty <ul id="menu"></ul>').not.toBeNull()
    expect(list.querySelectorAll('li').length,
      'Leave #menu EMPTY in the HTML. JavaScript builds the list').toBe(0)
    const box = staticDoc.querySelector('#search')
    expect(box, 'Add a text input with id="search"').not.toBeNull()
    expect(box.tagName.toLowerCase(), 'id="search" should be an <input>').toBe('input')
    expect(staticDoc.querySelector('#count'), 'Add an element with id="count"').not.toBeNull()
    const empty = staticDoc.querySelector('#empty')
    expect(empty, 'Add an empty element with id="empty" for the no-results message').not.toBeNull()
    expect(empty.textContent.trim(),
      'Leave #empty with no text in the HTML. Your code fills it in only when nothing matches').toBe('')
  })

  it('links an external script.js and keeps no JavaScript in the HTML', () => {
    const linked = [...staticDoc.querySelectorAll('script[src]')]
    expect(linked.some((s) => /script\.js$/i.test(s.getAttribute('src').trim())),
      'Link your JavaScript with <script src="script.js" defer></script>').toBe(true)
    const inline = [...staticDoc.querySelectorAll('script:not([src])')].map((s) => s.textContent.trim()).filter(Boolean)
    expect(inline.length, 'Move your code out of the HTML and into src/script.js').toBe(0)
  })
})

// ---- The code ----
describe('Filtering and deciding', () => {
  it('makes a decision per dish with if or the conditional operator', () => {
    expect(/\bif\s*\(|\?[\s\S]{0,80}:/.test(code),
      'Mark the spicy dishes with an if statement or a conditional (spicy ? ... : ...)').toBe(true)
  })

  it('compares the search text without caring about capitals', () => {
    expect(/toLowerCase\s*\(\s*\)|toUpperCase\s*\(\s*\)/.test(code),
      '"pad" should still find "Pad Thai". Lowercase BOTH the search text and the dish name').toBe(true)
  })
})

// ---- Behaviour ----
describe('The live search', () => {
  it('shows the whole menu when the box is empty', () => {
    expect(page.items().length,
      'With an empty search box every dish should be listed, and there should be at least four').toBeGreaterThanOrEqual(4)
  })

  it('narrows the list to the dishes that match what was typed', () => {
    const all = page.names()
    const target = all[0]
    const needle = target.slice(0, Math.min(4, target.length))
    page.search(needle)
    const shown = page.names()
    expect(shown.length, `Typing "${needle}" should still show at least the dish it came from`).toBeGreaterThanOrEqual(1)
    for (const name of shown) {
      expect(name.toLowerCase().includes(needle.toLowerCase()),
        `Typing "${needle}" left "${name}" on the page, which does not contain it`).toBe(true)
    }
  })

  it('finds a dish regardless of capitals', () => {
    const target = page.names()[0]
    page.search(target.toUpperCase())
    expect(page.names().length,
      `Searching "${target.toUpperCase()}" found nothing. Lowercase both sides before comparing`).toBeGreaterThanOrEqual(1)
  })

  it('shows nothing and explains why when there is no match', () => {
    page.search('zzqqxx')
    expect(page.items().length, 'A search that matches nothing should leave no dishes on the page').toBe(0)
    expect(page.textOf('#empty').length,
      'When nothing matches, put a short message into #empty so the page does not just look broken').toBeGreaterThan(0)
  })

  it('clears the empty message again once something matches', () => {
    page.search('zzqqxx')
    page.search('')
    expect(page.textOf('#empty'),
      'Clear #empty again when there are results, otherwise the "nothing found" message never goes away').toBe('')
  })

  it('keeps #count in step with what is on the page', () => {
    const target = page.names()[0]
    page.search(target.slice(0, Math.min(4, target.length)))
    const shown = page.items().length
    expect(oneNumber(page.textOf('#count')),
      `${shown} dishes are shown, so #count should read ${shown}, it reads "${page.textOf('#count')}"`).toBe(shown)
  })
})

// ---- The decision ----
describe('The spicy badge', () => {
  it('marks some dishes and not others', () => {
    const items = page.items()
    const spicy = items.filter((li) => li.querySelector('.spicy'))
    expect(spicy.length,
      'At least one dish should carry a spicy marker: an element with class="spicy" inside its <li>').toBeGreaterThanOrEqual(1)
    expect(spicy.length,
      'Not every dish should be spicy. The point is the decision, so your menu needs both kinds').toBeLessThan(items.length)
  })
})

// ---- Identity ----
describe('Student info (student.json)', () => {
  const info = JSON.parse(read('../student.json'))
  it('student.json is completely filled in', () => {
    for (const field of ['classCode', 'fullName', 'studentNumber', 'studentEmail', 'personalEmail', 'githubAccount']) {
      expect(info[field], `Set ${field} in student.json`).toBeTruthy()
    }
  })
})
