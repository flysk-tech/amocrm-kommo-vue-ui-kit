import { createComponentContext } from '@/lib/vue'
import type { TabsContextProps } from './Tabs.types'

const DISPLAY_NAME = 'Tabs'

const [provideTabsContext, useTabsContext] =
  createComponentContext<TabsContextProps>(DISPLAY_NAME)

export { provideTabsContext, useTabsContext, DISPLAY_NAME }
