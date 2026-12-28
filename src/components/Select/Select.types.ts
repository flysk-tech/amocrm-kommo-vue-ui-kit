import type { Component, VNode } from 'vue'
import type { SelectRootThemeType } from './Select.themes'

export interface SelectItem<TOption = string> {
  /** Value of the option. */
  value: number | string
  /** Label shown in the list and, once selected, in the trigger. */
  option: TOption
  /** Native tooltip text; a string `option` is used when omitted. */
  title?: string
}

/** Item with a VNode or a component as the label, it has no text to fall back to. */
export type ContentSelectItem = SelectItem<VNode | Component> & { title: string }

/** Item with any kind of label. `any` keeps handlers typed with a string `SelectItem` valid. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type AnySelectItem = SelectItem<any>

export interface SelectProps {
  /** Object with CSS theme properties. */
  theme: SelectRootThemeType
  /** Selected item when the parent stores it; update it in `@change`. */
  value?: AnySelectItem
  /** Item selected on the first render when the component stores it itself. */
  defaultValue?: AnySelectItem
  /** Error state of the trigger. */
  isInvalid?: boolean
  /** Disables the select. */
  isDisabled?: boolean
  /** Open state stored by the parent. Update it in `@openChange`. */
  isOpen?: boolean
  /** The list is open on the first render. */
  isDefaultOpen?: boolean
}

export interface SelectContextProps {
  value?: AnySelectItem
  defaultValue?: AnySelectItem
  isInvalid?: boolean
  isDisabled?: boolean
  onChange?: (item: AnySelectItem) => void
  onOpen: (isOpen: boolean) => void
  onHoveredIndexChange: (index: number) => void
  hoveredIndex: number
  isOpened: boolean
}
