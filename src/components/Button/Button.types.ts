import { type ButtonThemeType } from './Button.themes'

export interface ButtonProps {
  /** Native button type. */
  type?: 'button' | 'submit' | 'reset'
  /** Object with CSS theme properties. */
  theme: ButtonThemeType
  /** Shows a spinner instead of the content and blocks clicks. The button keeps its size. */
  isLoading?: boolean
  /** Disabled state. */
  isDisabled?: boolean
  /** Text before the label; also turns on the `before` slot. */
  before?: any
  /** Text after the label; also turns on the `after` slot. */
  after?: any
  /** Text shown after `showSuccessfulState()` is called. */
  successfulStateText?: string
  /** Keeps the disabled button clickable. */
  isClickableWhileDisabled?: boolean
}
