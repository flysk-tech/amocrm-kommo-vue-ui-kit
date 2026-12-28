import type { MultiSelectRootThemeType } from './MultiSelect.themes'

export interface MultiSelectItem {
  value: string | number
  option: string
  group?: string | number
  isOnline?: boolean
}

export interface MultiSelectGroup {
  id: string | number
  label: string
  color?: string
}

export interface MultiSelectProps {
  /** Object with CSS theme properties. */
  theme: MultiSelectRootThemeType
  /** `'single'` closes the list after a choice; `'multi'` (default) shows checkboxes and keeps it open. */
  mode?: 'single' | 'multi'
  /** Group headers get a checkbox that toggles the whole group. */
  groupSelectable?: boolean
  /** Selected items when the parent stores them; update them in `@change`. */
  value?: MultiSelectItem[]
  /** Items selected on the first render when the component stores them itself. */
  defaultValue?: MultiSelectItem[]
  /** All available items. Required in practice: selection, groups and "select all" are computed from it. */
  items?: MultiSelectItem[]
  /** Error state of the trigger. */
  isInvalid?: boolean
  /** Disables the select. */
  isDisabled?: boolean
  /** Open state stored by the parent; follow `openChange` to update it. */
  isOpen?: boolean
  /** The list is open on the first render. */
  isDefaultOpen?: boolean
}

export interface MultiSelectContextProps {
  // State (reactive getters)
  values: Set<string | number>
  selectedItems: MultiSelectItem[]
  isOpened: boolean
  isDisabled: boolean
  isInvalid: boolean
  hoveredItemValue: string | number | null
  mode: 'single' | 'multi'
  groupSelectable: boolean
  searchQuery: string

  // Actions
  onOpen: (isOpen: boolean) => void
  onToggleItem: (item: MultiSelectItem) => void
  onToggleGroup: (groupId: string | number) => void
  onToggleAll: () => void
  onHoveredItemChange: (value: string | number | null) => void
  onSearchChange: (query: string) => void

  // Search helpers
  isItemMatchingSearch: (item: MultiSelectItem) => boolean
  isGroupMatchingSearch: (groupId: string | number) => boolean

  // Group helpers
  getGroupItems: (groupId: string | number) => MultiSelectItem[]
  isGroupAllSelected: (groupId: string | number) => boolean
  isGroupPartiallySelected: (groupId: string | number) => boolean
  isAllSelected: () => boolean
  isPartiallySelected: () => boolean
}
