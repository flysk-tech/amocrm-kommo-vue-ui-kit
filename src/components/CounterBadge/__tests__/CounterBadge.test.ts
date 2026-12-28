import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { CounterBadge, CounterBadgePrimaryTheme } from '@/components'
import styles from '../CounterBadge.module.scss'

describe('CounterBadge', () => {
  it('renders the slot with the theme', () => {
    const wrapper = mount(CounterBadge, {
      props: { theme: CounterBadgePrimaryTheme },
      slots: { default: '99+' },
    })

    expect(wrapper.text()).toBe('99+')
    expect(wrapper.classes()).toContain(styles.badge)
    expect(
      (wrapper.element as HTMLElement).style.getPropertyValue(
        '--crm-ui-kit-counter-badge-background-color'
      )
    ).toBe('var(--crm-ui-kit-palette-counter-badge-background)')
  })

  it('passes attributes to the root', () => {
    const wrapper = mount(CounterBadge, {
      props: { theme: CounterBadgePrimaryTheme },
      attrs: { class: 'custom', 'aria-label': '3 new' },
    })

    expect(wrapper.classes()).toContain('custom')
    expect(wrapper.attributes('aria-label')).toBe('3 new')
  })
})
