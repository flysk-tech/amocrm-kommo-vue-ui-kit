export interface VisuallyHiddenInputProps {
  /** `disabled` status. */
  isDisabled?: boolean
  /** `readonly` status. */
  isReadonly?: boolean
  /** Native `value` attribute. */
  value?: string | number
  /** Native `name` attribute. */
  name?: string
  /** Native `id` attribute. */
  id?: string
  /** Checked state when the parent stores it. The input still toggles on click, so update it in `@change`. */
  isChecked?: boolean
  /** Checked on the first render when the input stores its state itself. */
  isDefaultChecked?: boolean
}
