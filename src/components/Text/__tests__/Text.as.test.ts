import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/vue'
import { defineComponent, h } from 'vue'
import Text from '../Text.vue'
import { TextPrimaryTheme, TextInheritColorTheme } from '..'

const renderText = (props: Record<string, unknown> = {}) =>
  render(Text, {
    props: { size: 'm', theme: TextPrimaryTheme, ...props },
    slots: { default: 'Hello' },
  })

describe('Text `as` prop', () => {
  it('renders a span by default', () => {
    expect(renderText().getByText('Hello').tagName).toBe('SPAN')
  })

  it('renders the given tag with the same classes and theme', () => {
    const element = renderText({ as: 'p' }).getByText('Hello')

    expect(element.tagName).toBe('P')
    expect(element.className).not.toBe('')
    expect(element.style.getPropertyValue('--crm-ui-kit-text-color')).toBe(
      TextPrimaryTheme['--crm-ui-kit-text-color']
    )
  })

  it('renders a component and passes the slot to it', () => {
    const Wrapper = defineComponent({
      setup: (_, { slots }) => () => h('section', slots.default?.()),
    })

    expect(renderText({ as: Wrapper }).getByText('Hello').tagName).toBe('SECTION')
  })

  it('inherits the colour with TextInheritColorTheme', () => {
    const element = renderText({ theme: TextInheritColorTheme }).getByText('Hello')

    expect(element.style.getPropertyValue('--crm-ui-kit-text-color')).toBe('inherit')
  })
})
