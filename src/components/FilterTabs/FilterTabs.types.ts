import type { FilterTabsThemeType } from './FilterTabs.themes'

export type FilterTabsOrientation = 'horizontal' | 'vertical'

export type FilterTabsChangeEvent = <T>(
  updatedValues: T[],
  trigger?: T
) => void

export interface FilterTabsContextProps {
  values: string[]
  isMultiSelect?: boolean
  isDisabled?: boolean
  onChange: (name?: string) => void
  registerActiveName: (name: string) => void
}

export interface FilterTabsProps {
  /** Object with CSS theme properties. */
  theme: FilterTabsThemeType
  /** Layout of the tabs, `'horizontal'` by default. */
  orientation?: FilterTabsOrientation
  /** Allows several active tabs at once. */
  isMultiSelect?: boolean
  /** Disables all tabs. */
  isDisabled?: boolean
}
