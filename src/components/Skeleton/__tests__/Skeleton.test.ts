import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { Skeleton, SkeletonPrimaryTheme, SkeletonCirclePrimaryTheme } from '@/components'
import styles from '../Skeleton.module.scss'

describe('Skeleton', () => {
  it('renders a div placeholder with the given size and theme', () => {
    const wrapper = mount(Skeleton, {
      props: { theme: SkeletonPrimaryTheme, width: '120px', height: '1rem' },
    })
    const element = wrapper.element as HTMLElement

    expect(element.tagName).toBe('DIV')
    expect(element.classList.contains(styles.skeleton)).toBe(true)
    expect(element.getAttribute('aria-hidden')).toBe('true')
    expect(element.style.width).toBe('120px')
    expect(element.style.height).toBe('1rem')
    expect(element.style.getPropertyValue('--crm-ui-kit-skeleton-border-radius')).toBe(
      'var(--crm-ui-kit-border-radius-default)'
    )
    expect(wrapper.find(`.${styles.layer}`).exists()).toBe(true)
  })

  it('renders an inline span', () => {
    const wrapper = mount(Skeleton, { props: { theme: SkeletonPrimaryTheme, as: 'span' } })

    expect(wrapper.element.tagName).toBe('SPAN')
    expect(wrapper.classes()).toContain(styles.inline)
  })

  it('applies min and max sizes', () => {
    const wrapper = mount(Skeleton, {
      props: {
        theme: SkeletonPrimaryTheme,
        minWidth: '60px',
        maxWidth: '50%',
        minHeight: '1rem',
        maxHeight: '40px',
      },
    })
    const { style } = wrapper.element as HTMLElement

    expect([style.minWidth, style.maxWidth, style.minHeight, style.maxHeight]).toEqual([
      '60px',
      '50%',
      '1rem',
      '40px',
    ])
  })

  it('shows the content and keeps the size when not loading', () => {
    const wrapper = mount(Skeleton, {
      props: { theme: SkeletonPrimaryTheme, isLoading: false, width: '100px' },
      attrs: { class: 'custom' },
      slots: { default: '<p>Content</p>' },
    })

    expect(wrapper.classes()).toEqual(['custom'])
    expect(wrapper.attributes('aria-hidden')).toBeUndefined()
    expect(wrapper.find(`.${styles.layer}`).exists()).toBe(false)
    expect((wrapper.element as HTMLElement).style.width).toBe('100px')
    expect(wrapper.text()).toBe('Content')
  })

  it('keeps the content mounted when loading toggles', async () => {
    const wrapper = mount(Skeleton, {
      props: { theme: SkeletonPrimaryTheme, isLoading: false },
      slots: { default: '<input />' },
    })
    const input = wrapper.find('input').element
    input.value = 'John'

    await wrapper.setProps({ isLoading: true })
    await wrapper.setProps({ isLoading: false })

    expect(wrapper.find('input').element).toBe(input)
    expect(input.value).toBe('John')
  })

  it('has a circle theme', () => {
    expect(SkeletonCirclePrimaryTheme['--crm-ui-kit-skeleton-border-radius']).toBe('50%')
  })
})
