import type { InternalCheckboxGroupChangeEvent } from '../../CheckboxGroup.types'
import type { ItemRootThemeType } from './ItemRoot.themes'

export interface ItemRootProps {
  /** Unique name of the checkbox inside the group. */
  name: string
  /** Native `value` of the checkbox. */
  value: string
  /** Disables this checkbox. Read once on mount. */
  isDisabled?: boolean
  /** Checked on the first render. Read once on mount. */
  isDefaultChecked?: boolean
  /** CSS class of the wrapper. */
  class?: string
  /** Object with CSS theme properties. */
  theme: ItemRootThemeType
}

export interface CheckboxItemContextProps
  extends Omit<ItemRootProps, 'theme' | 'class'> {
  onChange: (option: InternalCheckboxGroupChangeEvent) => void
}
