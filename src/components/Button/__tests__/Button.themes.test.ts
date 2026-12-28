import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/vue'
import Button from '../Button.vue'
import * as themes from '..'
import type { ButtonThemeType } from '..'

const NEW_THEMES = [
  'ButtonDangerPrimaryTheme',
  'ButtonDangerTertiaryTheme',
  'ButtonIconSecondaryTheme',
  'ButtonIconGhostTheme',
  'ButtonIconDangerGhostTheme',
  'ButtonIconSmallGhostTheme',
  'ButtonIconSmallDangerGhostTheme',
  'ButtonContextTheme',
  'ButtonIconContextTheme',
] as const

describe('Button additional themes', () => {
  it.each(NEW_THEMES)('%s is complete and applied to the button', (name) => {
    const theme: ButtonThemeType = themes[name]
    const { getByRole } = render(Button, {
      props: { theme },
      slots: { default: 'Label' },
    })
    const button = getByRole('button')

    for (const key of Object.keys(themes.ButtonPrimaryTheme)) {
      expect(theme).toHaveProperty([key])
    }
    expect(button.style.getPropertyValue('--crm-ui-kit-button-height')).toBe(
      theme['--crm-ui-kit-button-height']
    )
  })

  it('takes the spinner colour and the radius from the palette', () => {
    const theme = themes.ButtonNeutralTheme

    expect(theme['--crm-ui-kit-button-spinner-border-color']).toBe(
      'var(--crm-ui-kit-palette-spinner-border-color)'
    )
    expect(theme['--crm-ui-kit-button-border-radius']).toBe(
      'var(--crm-ui-kit-border-radius-default)'
    )
  })

  it('makes small icon themes lower than the regular ones', () => {
    expect(themes.ButtonIconGhostTheme['--crm-ui-kit-button-height']).toBe('36px')
    expect(themes.ButtonIconSmallGhostTheme['--crm-ui-kit-button-height']).toBe('24px')
    expect(themes.ButtonIconSmallDangerGhostTheme['--crm-ui-kit-button-height']).toBe('24px')
  })
})
