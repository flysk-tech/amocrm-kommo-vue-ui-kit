import type { SkeletonThemeType } from './Skeleton.themes'

export interface SkeletonProps {
  /** Object with CSS theme properties. */
  theme: SkeletonThemeType
  /** Wrapper tag: `div` is a block, `span` is an inline block for use inside text. */
  as?: 'div' | 'span'
  /**
   * Shows the placeholder over the content. When `false`, the wrapper keeps its size
   * and the content is shown as is.
   */
  isLoading?: boolean
  /** Wrapper width, any CSS length. */
  width?: string
  /** Minimum wrapper width. */
  minWidth?: string
  /** Maximum wrapper width. */
  maxWidth?: string
  /** Wrapper height, any CSS length. */
  height?: string
  /** Minimum wrapper height. */
  minHeight?: string
  /** Maximum wrapper height. */
  maxHeight?: string
}
