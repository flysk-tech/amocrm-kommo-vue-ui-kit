import type { ListThemeType } from './List.themes'

export interface ListProps {
  /**
   * Object with CSS theme properties.
   */
  theme: ListThemeType
  /**
   * The list is rendered only when `true`.
   */
  isOpened?: boolean
  /**
   * Index of the hovered element.
   * @default 0
   */
  hoveredIndex?: number
}
