<template>
  <div :class="styles.tabs" :style="theme">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed, ref, shallowReactive } from 'vue'
import { nanoid } from 'nanoid'
import { provideTabsContext } from './Tabs.context'
import type { TabsProps } from './Tabs.types'
import styles from './Tabs.module.scss'

const props = withDefaults(defineProps<TabsProps>(), {
  modelValue: undefined,
  defaultValue: undefined,
  activationMode: 'automatic',
})

const emit = defineEmits<{
  /** Another tab is selected, for `v-model`. */
  (e: 'update:modelValue', value: string): void
  /** Another tab is selected. Selecting the active tab does not emit it. */
  (e: 'change', value: string): void
}>()

defineSlots<{
  /** `TabsList` and `TabsContent` components. */
  default?: () => unknown
}>()

const internalValue = ref(props.defaultValue)
const activeValue = computed(() => props.modelValue ?? internalValue.value)

const triggers = shallowReactive(new Set<() => string>())
const hasActiveTrigger = computed(() =>
  [...triggers].some((getValue) => getValue() === activeValue.value)
)

const select = (value: string) => {
  if (value === activeValue.value) {
    return
  }

  internalValue.value = value
  emit('update:modelValue', value)
  emit('change', value)
}

const baseId = `crm-ui-kit-tabs-${nanoid(8)}`

provideTabsContext({
  activeValue,
  hasActiveTrigger,
  activationMode: computed(() => props.activationMode),
  select,
  registerTrigger: (getValue) => {
    triggers.add(getValue)

    return () => triggers.delete(getValue)
  },
  // Encoding keeps the ids free of spaces, which would break aria references
  getTriggerId: (value) => `${baseId}-trigger-${encodeURIComponent(value)}`,
  getContentId: (value) => `${baseId}-content-${encodeURIComponent(value)}`,
})
</script>
