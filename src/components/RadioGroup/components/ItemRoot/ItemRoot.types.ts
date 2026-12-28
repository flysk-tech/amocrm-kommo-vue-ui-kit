import type { ItemRootThemeType } from './ItemRoot.themes'

export interface ItemRootProps {
  /**
   * Object with CSS theme properties.
   */
  theme: ItemRootThemeType
  /**
   * `disabled` status.
   */
  isDisabled?: boolean
  /**
   * `readonly` status.
   */
  isReadonly?: boolean
  // Common input attributes
  /** Value of the option. */
  value?: string | number
  /** `id` of the input. */
  id?: string
  /** CSS class of the radio. */
  class?: string
  /** `input` handler of the radio. */
  onInput?: any
  /** `focus` handler of the radio. */
  onFocus?: any
  /** `blur` handler of the radio. */
  onBlur?: any
}

// Explicitly defined without Omit to avoid Vue compiler issues
export interface RadioItemContextProps {
  isDisabled?: boolean
  isReadonly?: boolean
  value?: string | number
  id?: string
  class?: string
  onInput?: any
  onFocus?: any
  onBlur?: any
}
