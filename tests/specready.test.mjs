import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'

class SpecReadyVerifier {
  static rootDir = path.resolve(import.meta.dirname, '..')

  static expectedTemplate = [
    '---',
    'name: SpecReady',
    'about: Put the substance of the ask in the issue. End with one ask, or acceptance criteria if necessary.',
    'title: ""',
    'labels: []',
    '---',
    '',
    '<!--',
    'SpecReady is the internal template for House Forge issues.',
    "Fill Context, What's known, and Constraints, then use exactly one of",
    'Ask or Acceptance criteria — not both. Delete the heading you do not use.',
    'The daily Forge routine files issues in this shape.',
    '-->',
    '',
    '## Context',
    '',
    '<!-- Why this exists and who it is for. -->',
    '',
    "## What's known",
    '',
    '<!-- What is already decided or already done. -->',
    '',
    '## Constraints',
    '',
    '<!-- What is out of scope, or must not change. -->',
    '',
    '## Ask',
    '',
    '<!-- Exactly one question or request. If the work needs a definition of done instead, delete this heading and use Acceptance criteria below. -->',
    '',
    '<!--',
    '## Acceptance criteria',
    '',
    'Use this instead of Ask when the issue can be accepted against a checklist. Delete the Ask heading if you use this.',
    '',
    '- [ ]',
    '-->',
    '',
  ].join('\n')

  static read(relPath) {
    return fs.readFileSync(path.join(SpecReadyVerifier.rootDir, relPath), 'utf8')
  }

  static extractTemplateBlock(markdown) {
    const match = markdown.match(/```markdown\n([\s\S]*?)```/)
    assert.ok(match, 'expected a fenced markdown code block for the template')
    return match[1]
  }

  static extractWorkedExample(markdown) {
    const start = markdown.indexOf('## Worked example')
    assert.notEqual(start, -1, 'expected a Worked example section')
    return markdown.slice(start)
  }
}

const page = SpecReadyVerifier.read('src/specready.md')

test('specready page is public and titled SpecReady for Grok Bots', () => {
  assert.match(page, /^---\n[\s\S]*?^title: SpecReady for Grok Bots$/m)
  assert.doesNotMatch(page, /^draft:\s*true$/m)
  assert.match(page, /^# SpecReady for Grok Bots$/m)
})

test('specready page states the four sections in order and the single-ending rule', () => {
  const sectionsStart = page.indexOf('## Sections')
  const templateStart = page.indexOf('## Template')
  assert.ok(sectionsStart !== -1 && templateStart > sectionsStart)
  const sections = page.slice(sectionsStart, templateStart)

  const order = ['Context', "What's known", 'Constraints', 'Ending']
  let cursor = -1
  for (const label of order) {
    const idx = sections.indexOf(label, cursor + 1)
    assert.ok(idx > cursor, `expected "${label}" in order inside Sections`)
    cursor = idx
  }

  assert.match(sections, /End with exactly one of Ask or Acceptance criteria, never both\./)
})

test('specready template code block matches verbatim including front matter and comments', () => {
  const actual = SpecReadyVerifier.extractTemplateBlock(page)
  assert.equal(
    Buffer.compare(Buffer.from(actual, 'utf8'), Buffer.from(SpecReadyVerifier.expectedTemplate, 'utf8')),
    0,
  )
})

test('worked example follows the template shape and ends with only one ending', () => {
  const example = SpecReadyVerifier.extractWorkedExample(page)
  assert.match(example, /Example/i)
  assert.match(example, /^#### Context$/m)
  assert.match(example, /^#### What's known$/m)
  assert.match(example, /^#### Constraints$/m)

  const hasAsk = /^#### Ask$/m.test(example)
  const hasCriteria = /^#### Acceptance criteria$/m.test(example)
  assert.notEqual(hasAsk, hasCriteria, 'worked example must end with exactly one of Ask or Acceptance criteria')
})

test('specready is wired into site navigation and sidebar discovery', () => {
  const config = SpecReadyVerifier.read('src/.vitepress/config.mts')
  const site = SpecReadyVerifier.read('src/.vitepress/site.mts')
  assert.match(config, /link:\s*'\/specready'/)
  assert.match(site, /link:\s*'\/specready',\s*file:\s*'specready\.md'/)
})
