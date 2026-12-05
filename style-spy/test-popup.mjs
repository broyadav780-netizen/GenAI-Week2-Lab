import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { runInNewContext } from 'node:vm'

class Element {
  constructor(text = '', computed = {}) {
    this.children = []
    this.attributes = {}
    this.style = {}
    this.innerText = text
    this.computed = computed
    this.className = ''
  }

  set innerHTML(value) {
    if (value === '') this.children = []
  }

  append(child) {
    this.children.push(child)
  }

  setAttribute(name, value) {
    this.attributes[name] = value
  }

  getBoundingClientRect() {
    return { width: 100, height: 100 }
  }
}

const root = new Element('', { backgroundColor: 'rgb(17, 34, 51)', color: 'rgb(1, 2, 3)', fontFamily: 'Arial', fontWeight: '400', fontSize: '16px' })
const body = new Element('Body text', { backgroundColor: 'rgb(68, 85, 102)', color: 'rgb(7, 8, 9)', fontFamily: 'Arial', fontWeight: '400', fontSize: '16px' })
const heading = new Element('Heading text', { backgroundColor: 'rgba(0, 0, 0, 0)', color: 'rgb(10, 20, 30)', fontFamily: 'Georgia', fontWeight: '700', fontSize: '24px' })
const pageDocument = {
  documentElement: root,
  body,
  querySelectorAll: () => [heading],
}
const elements = new Map()
const popupDocument = {
  getElementById(id) {
    if (!elements.has(id)) elements.set(id, new Element())
    return elements.get(id)
  },
  createElement() {
    return new Element()
  },
}
let clipboardText = ''
let clipboardFails = false
let injection
const chrome = {
  storage: { local: { async get() { return { kits: {} } }, async set() {} } },
  tabs: { query(_query, callback) { injection = callback([{ id: 1 }]) } },
  scripting: {
    async executeScript({ func }) {
      const result = runInNewContext(`(${func.toString()})()`, {
        document: pageDocument,
        getComputedStyle: element => element.computed,
      })
      return [{ result }]
    },
  },
}

const source = await readFile(new URL('./popup.js', import.meta.url), 'utf8')
runInNewContext(source, {
  chrome,
  document: popupDocument,
  navigator: {
    clipboard: {
      async writeText(text) {
        if (clipboardFails) throw new Error('clipboard unavailable')
        clipboardText = text
      },
    },
  },
  console: { error() {} },
  location: { reload() {} },
})
await injection

const colorButtons = popupDocument.getElementById('cols').children
const fontButtons = popupDocument.getElementById('fonts').children
assert.ok(colorButtons.some(button => button.textContent === '#112233'), 'document background color should be included')
assert.ok(colorButtons.every(button => button.type === 'button' && button.attributes['aria-label']), 'color copy actions should be accessible buttons')
assert.ok(fontButtons.some(button => button.textContent.startsWith('Georgia')), 'visible typography should be listed')

await colorButtons.find(button => button.textContent === '#112233').onclick()
assert.equal(clipboardText, '#112233')
assert.equal(popupDocument.getElementById('message').textContent, 'Copied to clipboard.')

clipboardFails = true
await colorButtons.find(button => button.textContent === '#112233').onclick()
assert.match(popupDocument.getElementById('message').textContent, /Copy unavailable/)

console.log('Swatchling popup smoke test passed.')
