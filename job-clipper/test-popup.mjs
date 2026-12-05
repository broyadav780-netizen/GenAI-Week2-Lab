import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { runInNewContext } from 'node:vm'

class Element {
  constructor(value = '') {
    this.value = value
    this.textContent = ''
  }

  focus() {}
}

const fields = new Map([
  ['role', new Element()],
  ['company', new Element()],
  ['link', new Element()],
  ['deadline', new Element()],
  ['msg', new Element()],
  ['save', new Element()],
  ['open', new Element()],
])
const jobPosting = {
  '@context': 'https://schema.org',
  '@type': 'JobPosting',
  title: 'Senior Engineer',
  validThrough: '2027-01-30T00:00:00Z',
  hiringOrganization: { name: 'Example Company' },
}
const pageDocument = {
  querySelectorAll: () => [{ textContent: JSON.stringify({ '@graph': [jobPosting] }) }],
  querySelector: () => ({ content: 'Example Careers' }),
}
let jobs = []
let injection
const chrome = {
  storage: {
    local: {
      async get() {
        return { jobs }
      },
      async set(value) {
        jobs = value.jobs
      },
    },
  },
  tabs: {
    query(_query, callback) {
      injection = callback([{ url: 'https://jobs.example.test/123', title: 'Careers' }])
    },
  },
  scripting: {
    async executeScript({ func }) {
      const result = runInNewContext(`(${func.toString()})()`, { document: pageDocument })
      return [{ result }]
    },
  },
}

const source = await readFile(new URL('./popup.js', import.meta.url), 'utf8')
runInNewContext(source, {
  chrome,
  document: {
    getElementById(id) {
      return fields.get(id)
    },
  },
})
await injection

assert.equal(fields.get('role').value, 'Senior Engineer')
assert.equal(fields.get('company').value, 'Example Company')
assert.equal(fields.get('link').value, 'https://jobs.example.test/123')
assert.equal(fields.get('deadline').value, '2027-01-30')
assert.match(fields.get('msg').textContent, /review them/)

await fields.get('save').onclick()
assert.equal(jobs.length, 1)
assert.equal(jobs[0].role, 'Senior Engineer')
assert.equal(jobs[0].company, 'Example Company')
assert.equal(jobs[0].status, 'Saved')

console.log('OfferTrail popup extraction and save smoke test passed.')
