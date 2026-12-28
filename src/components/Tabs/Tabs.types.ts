import type { ComputedRef } from 'vue'
import type { TabsThemeType } from './Tabs.themes'

export type TabsActivationMode = 'automatic' | 'manual'

export interface TabsProps {
  /** Object with CSS theme properties. */
  theme: TabsThemeType
  /** Active tab when the parent stores it (`v-model`). */
  modelValue?: string
  /** Tab that is active on the first render when the component stores it itself. */
  defaultValue?: string
  /**
   * When a tab is selected with the arrow keys: right on focus (`automatic`)
   * or by Enter / Space (`manual`).
   */
  activationMode?: TabsActivationMode
}

export interface TabsContextProps {
  activeValue: ComputedRef<string | undefined>
  /** `false` when no trigger matches the active value. */
  hasActiveTrigger: ComputedRef<boolean>
  activationMode: ComputedRef<TabsActivationMode>
  select: (value: string) => void
  registerTrigger: (value: () => string) => () => void
  getTriggerId: (value: string) => string
  getContentId: (value: string) => string
}
