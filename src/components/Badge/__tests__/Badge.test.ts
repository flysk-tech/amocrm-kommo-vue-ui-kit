import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import {
  Badge,
  BadgeNeutralTheme,
  BadgePromoTheme,
  BadgeInfoTheme,
  BadgeSafetyTheme,
  BadgeWarningTheme,
  BadgeDangerTheme,
} from '@/components'
import styles from '../Badge.module.scss'

describe('Badge', () => {
  it('renders the slot inside the text wrapper with the theme', () => {
    const wrapper = mount(Badge, {
      props: { theme: BadgeDangerTheme },
      slots: { default: 'Overdue' },
    })

    expect(wrapper.classes()).toContain(styles.badge)
    expect(wrapper.find(`.${styles.text}`).text()).toBe('Overdue')
    expect(
      (wrapper.element as HTMLElement).style.getPropertyValue('--crm-ui-kit-badge-color')
    ).toBe('var(--crm-ui-kit-palette-badge-color-red)')
  })

  it('passes attributes to the root', () => {
    const wrapper = mount(Badge, {
      props: { theme: BadgeInfoTheme },
      attrs: { class: 'custom', title: 'Hint' },
    })

    expect(wrapper.classes()).toContain('custom')
    expect(wrapper.attributes('title')).toBe('Hint')
  })

  it('has a different color in every theme', () => {
    const colors = [
      BadgeNeutralTheme,
      BadgePromoTheme,
      BadgeInfoTheme,
      BadgeSafetyTheme,
      BadgeWarningTheme,
      BadgeDangerTheme,
    ].map((theme) => theme['--crm-ui-kit-badge-color'])

    expect(new Set(colors).size).toBe(6)
  })
})
