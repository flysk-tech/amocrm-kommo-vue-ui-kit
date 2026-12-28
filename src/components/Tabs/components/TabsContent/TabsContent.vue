<template>
  <div
    :id="context.getContentId(value)"
    role="tabpanel"
    :aria-labelledby="context.getTriggerId(value)"
    :data-state="isActive ? 'active' : 'inactive'"
    :hidden="!isActive"
    tabindex="0"
  >
    <slot v-if="isActive" />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useTabsContext } from '../../Tabs.context'
import type { TabsContentProps } from './TabsContent.types'

const props = defineProps<TabsContentProps>()

defineSlots<{
  /** Panel content, mounted only while the tab is active. */
  default?: () => unknown
}>()

const context = useTabsContext('TabsContent')
const isActive = computed(() => context.activeValue.value === props.value)
</script>

<script lang="ts">
/** Panel of the tab with the same `value`. */
export default {}
</script>
