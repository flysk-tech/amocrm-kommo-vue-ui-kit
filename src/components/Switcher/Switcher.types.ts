import type { VisuallyHiddenInputProps } from '@/components/VisuallyHiddenInput'
import type { SwitcherTheme } from './Switcher.themes'

type BaseSwitcherProps = {
  /**
   * Checked state for `v-model`. Takes precedence over `isChecked` and `isDefaultChecked`.
   */
  modelValue?: boolean
  /**
   * Object with CSS properties of the theme.
   */
  theme: SwitcherTheme
}

export type SwitcherProps = VisuallyHiddenInputProps & BaseSwitcherProps
