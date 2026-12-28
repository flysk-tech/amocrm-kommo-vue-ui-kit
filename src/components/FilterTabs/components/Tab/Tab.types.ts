import type { TabThemeType } from './Tab.themes'

export interface TabProps {
  /** CSS class of the button. */
  class?: string
  /** Object with CSS theme properties. */
  theme: TabThemeType
  /** Called on click in addition to the selection. */
  onClick?: (event: MouseEvent) => void
}
