import type { SelectRootThemeType } from './Select.themes'

export interface SelectItem {
  value: number | string
  option: string
}

export interface SelectProps {
  /** Object with CSS theme properties. */
  theme: SelectRootThemeType
  /** Selected item when the parent stores it; update it in `@change`. */
  value?: SelectItem
  /** Item selected on the first render when the component stores it itself. */
  defaultValue?: SelectItem
  /** Error state of the trigger. */
  isInvalid?: boolean
  /** Disables the select. */
  isDisabled?: boolean
  /** Open state stored by the parent. While it is passed, `openChange` is not emitted. */
  isOpen?: boolean
  /** The list is open on the first render. */
  isDefaultOpen?: boolean
}

export interface SelectContextProps {
  value?: SelectItem
  defaultValue?: SelectItem
  isInvalid?: boolean
  isDisabled?: boolean
  onChange?: (item: SelectItem) => void
  onOpen: (isOpen: boolean) => void
  onHoveredIndexChange: (index: number) => void
  hoveredIndex: number
  isOpened: boolean
}
