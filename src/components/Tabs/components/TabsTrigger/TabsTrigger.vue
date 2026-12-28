<template>
  <button
    :id="context.getTriggerId(value)"
    type="button"
    role="tab"
    :class="styles.trigger"
    :aria-selected="isActive"
    :aria-controls="context.getContentId(value)"
    :data-state="isActive ? 'active' : 'inactive'"
    :tabindex="isActive || !context.hasActiveTrigger.value ? 0 : -1"
    @click="context.select(value)"
    @focus="handleFocus"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount } from 'vue'
import { useTabsContext } from '../../Tabs.context'
import type { TabsTriggerProps } from './TabsTrigger.types'
import styles from './TabsTrigger.module.scss'

const props = defineProps<TabsTriggerProps>()

defineSlots<{
  /** Tab label. */
  default?: () => unknown
}>()

const context = useTabsContext('TabsTrigger')
const isActive = computed(() => context.activeValue.value === props.value)

onBeforeUnmount(context.registerTrigger(() => props.value))

const handleFocus = () => {
  if (context.activationMode.value === 'automatic') {
    context.select(props.value)
  }
}
</script>
