import { createApp, h } from 'vue'
import { describe, expect, it } from 'vitest'
import ExternalLink from '@/components/ExternalLink.vue'

function render(href: string) {
  const host = document.createElement('div')
  createApp({ render: () => h(ExternalLink, { href }, () => 'Quelle') }).mount(host)
  return host.querySelector('a')
}

describe('ExternalLink', () => {
  it('opens https links in a new tab without opener or referrer', () => {
    const link = render('https://www.who.int/')
    expect(link?.getAttribute('target')).toBe('_blank')
    expect(link?.getAttribute('rel')).toBe('noopener noreferrer')
  })

  it('renders nothing for a non-https link', () => {
    expect(render('javascript:alert(1)')).toBeNull()
  })
})
