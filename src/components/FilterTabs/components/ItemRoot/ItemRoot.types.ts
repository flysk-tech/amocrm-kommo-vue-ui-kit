import type { ItemRootThemeType } from './ItemRoot.themes'

export interface ItemRootProps {
  /** Disables the tab. */
  isDisabled?: boolean
  /** The tab is active on the first render. */
  isDefaultActive?: boolean
  /** Unique name of the tab, reported by `change`. */
  name: string
  /** Object with CSS theme properties. */
  theme: ItemRootThemeType
  /** CSS class of the wrapper. */
  class?: string
}

export type TabItemContextProps = Omit<
  ItemRootProps,
  'theme' | 'class' | 'isDefaultActive'
>
