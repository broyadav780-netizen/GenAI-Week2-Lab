import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { runInNewContext } from 'node:vm'

class Element {
  constructor() {
    this.children = []
    this.listeners = {}
    this.value = ''
    this.className = ''
  }

  set innerHTML(value) {
    if (value === '') this.children = []
  }

  append(...children) {
    this.children.push(...children)
  }

  click() {}

  addEventListener(name, callback) {
    this.listeners[name] = callback
  }

  setAttribute() {}
}

const elements = new Map()
let csvBlob
const document = {
  getElementById(id) {
    if (!elements.has(id)) elements.set(id, new Element())
    return elements.get(id)
  },
  createElement() {
    return new Element()
  },
}
let jobs = [
  { id: 1, role: 'Frontend engineer', company: 'Example A', status: 'Saved', link: 'https://jobs.example.test/1' },
  { id: 2, role: 'Product designer', company: 'Example B', status: 'Saved', link: 'javascript:alert(1)' },
]
const chrome = {
  storage: {
    local: {
      async get() {
        return {
          jobs,
        }
      },
      async set(value) {
        jobs = value.jobs
      },
    },
  },
}

const html = await readFile(new URL('./board.html', import.meta.url), 'utf8')
assert.doesNotMatch(html, /\soninput\s*=/i, 'extension pages must not use inline event handlers')

const source = await readFile(new URL('./board.js', import.meta.url), 'utf8')
runInNewContext(source, {
  chrome,
  document,
  URL: {
    createObjectURL(blob) {
      csvBlob = blob
      return 'blob:csv'
    },
  },
  Blob,
  prompt: (_label, value) => _label === 'role' ? ' =SUM(1,1)' : value,
})
await new Promise(resolve => setImmediate(resolve))

const board = document.getElementById('b')
const countCards = () => board.children[0].children.filter(child => child.className === 'card').length
assert.equal(countCards(), 2, 'both saved jobs should initially be visible')
assert.equal(board.children[0].children[2].children[2].href, '#', 'unsafe job URLs should not be opened')

const search = document.getElementById('q')
assert.equal(typeof search.listeners.input, 'function', 'search must be wired by extension JavaScript')
search.value = 'frontend'
search.listeners.input()
assert.equal(countCards(), 1, 'typing a search term should filter saved jobs')
assert.equal(board.children[0].children[1].children[0].textContent, 'Frontend engineer')

search.value = ''
search.listeners.input()
const firstCard = board.children[0].children.find(child => child.className === 'card')
firstCard.children[4].onclick()
assert.ok(board.children[0].children.some(child => child.className === 'card' && child.children[0].textContent === ' =SUM(1,1)'), 'editing should update the displayed job')

let draggedId
const editedCard = board.children[0].children.find(child => child.className === 'card')
editedCard.ondragstart({ dataTransfer: { setData: (_type, value) => { draggedId = value } } })
board.children[1].ondrop({ preventDefault() {}, dataTransfer: { getData: () => draggedId } })
assert.equal(board.children[1].children[1].children[0].textContent, ' =SUM(1,1)', 'dragging should move jobs between stages')

const remainingCard = board.children[0].children.find(child => child.className === 'card')
remainingCard.children[5].onclick()
assert.equal(countCards(), 0, 'delete should remove the selected job')

document.getElementById('csv').onclick()
const csv = await csvBlob.text()
assert.match(csv, /"' =SUM\(1,1\)"/, 'CSV export should escape spreadsheet formulas')

console.log('OfferTrail board search, workflow, and CSV smoke test passed.')
