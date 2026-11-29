import { describe, expect, it } from 'vitest'
import { safeExternalUrl, splitStoryTitle } from '@/content/links'
import { findValue, values } from '@/content/values'

describe('values content', () => {
  it('has four values with unique slugs', () => {
    expect(values.map((value) => value.slug)).toEqual([
      'selbstwirksam',
      'gemeinsam',
      'verantwortlich',
      'dankbar'
    ])
  })

  it('orders the values as a path from self to world, resting on gratitude', () => {
    expect(values.map((value) => value.reach)).toEqual([1, 2, 3, 0])
    expect(values.map((value) => value.stage)).toEqual(['Ich', 'Wir', 'Die Welt', 'Das Fundament'])
  })

  it('finds a value by slug and rejects unknown slugs', () => {
    expect(findValue('dankbar')?.name).toBe('Dankbar')
    expect(findValue('__proto__')).toBeUndefined()
  })

  it('gives every narrative and story text, an image and an https source', () => {
    for (const value of values) {
      for (const item of [...value.narratives, ...value.stories]) {
        expect(item.title).not.toBe('')
        expect(item.content).not.toBe('')
        expect(item.image).toBeTruthy()
        expect(safeExternalUrl(item.dataLink), `${value.slug}: ${item.title}`).toBeDefined()
      }
    }
  })
})

describe('safeExternalUrl', () => {
  it('keeps https links', () => {
    expect(safeExternalUrl('https://www.who.int/x')).toBe('https://www.who.int/x')
  })

  it.each([
    'javascript:alert(1)',
    'data:text/html,<script>1</script>',
    'http://example.com',
    '/x',
    '',
    undefined
  ])('drops %s', (raw) => {
    expect(safeExternalUrl(raw)).toBeUndefined()
  })
})

describe('splitStoryTitle', () => {
  it('splits a name from its tagline', () => {
    expect(splitStoryTitle('Rosa Parks: Der Funke der Bürgerrechtsbewegung')).toEqual({
      name: 'Rosa Parks',
      tagline: 'Der Funke der Bürgerrechtsbewegung'
    })
  })

  it('keeps titles without a tagline whole', () => {
    expect(splitStoryTitle('Viktor Frankl')).toEqual({ name: 'Viktor Frankl', tagline: '' })
  })
})
