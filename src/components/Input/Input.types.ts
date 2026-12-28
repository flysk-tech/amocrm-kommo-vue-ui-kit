import type { InputTheme } from './Input.themes'

export type InputInvalidDescriptionPlacement = 'bottom' | 'right'

// Основные пропсы для Input компонента
export interface InputProps {
  /**
   * `disabled` status.
   */
  isDisabled?: boolean
  /**
   * `readonly` status.
   */
  isReadonly?: boolean
  /**
   * Is `placeholder` should be visible when Input in `focus`.
   */
  isPlaceholderVisibleOnFocus?: boolean
  /**
   * Valid value is entered or not.
   *
   * If true, the appropriate styles will be applied.
   * @default false
   */
  isInvalid?: boolean
  /**
   * Text shown inside the field on the right; the `after` slot replaces it.
   */
  after?: string
  /**
   * Error message, shown when `isInvalid` is set.
   */
  invalidDescription?: string
  /**
   * Error message placement.
   * @default 'bottom'
   */
  invalidDescriptionPlacement?: InputInvalidDescriptionPlacement
  /**
   * Object with CSS properties of the theme.
   * `InputLightTheme` is used when not provided.
   */
  theme?: InputTheme
}

export type InputThemeType = InputTheme