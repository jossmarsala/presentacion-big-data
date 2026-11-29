import { readFileSync } from 'node:fs'

const source = readFileSync(new URL('../public/sources.md', import.meta.url), 'utf8')
const deck = JSON.parse(readFileSync(new URL('../src/data/slidesData.json', import.meta.url), 'utf8'))

const norm = value =>
  value
    .replace(/^`([\s\S]*)`$/m, '$1')
    .replace(/\s+/g, ' ')
    .trim()

const jsonStrings = new Set()
const walk = value => {
  if (typeof value === 'string') jsonStrings.add(norm(value))
  else if (Array.isArray(value)) value.forEach(walk)
  else if (value && typeof value === 'object') Object.values(value).forEach(walk)
}
walk(deck)

const expected = []
let pendingList = null

for (const rawLine of source.split('\n')) {
  const line = rawLine.trim()
  if (!line) continue

  if (line.startsWith('- ')) {
    expected.push({ kind: 'bullet', text: line.slice(2) })
    continue
  }

  const title = line.match(/^\d+\.\s\*\*Título:\*\*\s*(.+)$/)
  if (title) {
    expected.push({ kind: 'title', text: title[1] })
    pendingList = null
    continue
  }

  const main = line.match(/^\d+\.\s\*\*Texto principal:\*\*\s*(.+)$/)
  if (main) {
    expected.push({ kind: 'body', text: main[1] })
    continue
  }

  if (/^\d+\.\s\*\*Texto principal:\*\*$/.test(line)) {
    pendingList = 'body'
    continue
  }

  const subtitle = line.match(/^\d+\.\s\*\*Subtítulo:\*\*\s*(.+)$/)
  if (subtitle) {
    expected.push({ kind: 'subtitle', text: subtitle[1] })
    continue
  }

  const keywords = line.match(/^\d+\.\s\*\*(?:Keywords|Keyworkd):\*\*\s*(.+)$/)
  if (keywords) {
    expected.push({ kind: 'keywords', text: keywords[1] })
    continue
  }
}

const missing = expected.filter(item => !jsonStrings.has(norm(item.text)))

console.log(`expected strings: ${expected.length}`)
console.log(`missing: ${missing.length}`)
for (const item of missing) console.log(`- [${item.kind}] ${item.text.slice(0, 160)}`)

// Reverse check: strings in JSON that look like presentation copy but are absent from sources.md.
const normalizedSource = norm(source)
const extra = [...jsonStrings].filter(value => {
  if (value.length < 25) return false
  if (normalizedSource.includes(value)) return false
  return true
})
console.log(`\njson strings not found verbatim in sources.md: ${extra.length}`)
for (const value of extra) console.log(`- ${value.slice(0, 200)}`)
