import type { TextAreaTheme } from './TextArea.themes'

export interface TextAreaProps {
  /**
   * Initial height of the field in lines of text.
   *
   * Positive integer. Values less than 1 are ignored and the default is used.
   * There is no upper limit, use `maxHeight` to cap the height.
   * @default 2
   */
  rows?: number | string
  /**
   * Valid value is entered or not.
   *
   * If true the appropriate styles will be applied.
   * @default false
   */
  isInvalid?: boolean
  /**
   * Error text.
   *
   * Used with `isInvalid: true`.
   */
  invalidDescription?: string
  /**
   * Fit the height to the text on every change of the value.
   * @default false
   */
  isAutosized?: boolean
  /**
   * Maximum field height in pixels.
   */
  maxHeight?: number
  /**
   * Is `placeholder` should be visible when TextArea in `focus`.
   *
   * If true the appropriate styles will be applied.
   * @default false
   */
  isPlaceholderVisibleOnFocus?: boolean
  /**
   * `disabled` status.
   */
  isDisabled?: boolean
  /**
   * `readonly` status.
   */
  isReadOnly?: boolean
  /**
   * Object with CSS properties of the theme.
   */
  theme: TextAreaTheme
}
