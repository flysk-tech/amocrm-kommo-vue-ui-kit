import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/vue'
import ContentBlock from '../ContentBlock.vue'
import {
  ContentBlockTheme,
  ContentBlockPrimaryTheme,
  ContentBlockSecondaryTheme,
} from '..'

const renderBlock = (theme: typeof ContentBlockTheme) =>
  render(ContentBlock, { props: { theme }, slots: { default: 'Content' } }).getByText('Content')

const isBordered = (element: Element) => element.className.includes('bordered')

describe('ContentBlock themes', () => {
  it('keeps ContentBlockTheme and the primary theme without a border', () => {
    expect(ContentBlockPrimaryTheme).toBe(ContentBlockTheme)
    expect(isBordered(renderBlock(ContentBlockPrimaryTheme))).toBe(false)
  })

  it('adds a border and drops the shadow with the secondary theme', () => {
    const element = renderBlock(ContentBlockSecondaryTheme) as HTMLElement

    expect(isBordered(element)).toBe(true)
    expect(element.style.getPropertyValue('--crm-ui-kit-content-block-border')).toContain(
      '1px solid'
    )
    expect(element.style.getPropertyValue('--crm-ui-kit-content-block-box-shadow')).toBe('none')
  })
})
