<template>
  <slot v-if="$slots.default" />
  <template v-else>
    <Option ref="optionRef" :class="styles.text">
      {{ displayText }}
    </Option>
  </template>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import Option from '@/components/Select/components/Option/Option.vue'
import { useMultiSelectContext } from '../../MultiSelect.context'
import styles from './Value.module.scss'

const DISPLAY_NAME = 'MultiSelect.Value'

defineSlots<{
  /** Custom content instead of the generated text. */
  default?: () => unknown
}>()

const props = withDefaults(defineProps<{
  /** Text shown while nothing is selected. */
  placeholder?: string
  /** Show the number of selected items or their names. */
  displayMode?: 'count' | 'names'
  /** In `names` mode, how many names are shown before `+N`. */
  maxDisplayItems?: number
  /** Text of `count` mode, `{n}` is replaced with the number. */
  countTemplate?: string
  /** CSS class. Declared but not applied. */
  class?: string
}>(), {
  placeholder: '',
  displayMode: 'count',
  maxDisplayItems: 2,
  countTemplate: '{n} выбрано',
})

const multiSelectContext = useMultiSelectContext(DISPLAY_NAME)

const optionRef = ref<InstanceType<typeof Option> | null>(null)

const displayText = computed(() => {
  const selected = multiSelectContext.selectedItems

  if (selected.length === 0) {
    return props.placeholder
  }

  if (props.displayMode === 'count') {
    return props.countTemplate.replace('{n}', String(selected.length))
  }

  // names mode
  const visible = selected.slice(0, props.maxDisplayItems)
  const rest = selected.length - visible.length
  const names = visible.map(item => item.option).join(', ')

  if (rest > 0) {
    return `${names} +${rest}`
  }
  return names
})

defineExpose({
  /** `SelectOption` instance. */
  optionRef,
})
</script>

<script lang="ts">
/** Summary of the selection inside `MultiSelectTrigger`. */
export default {}
</script>
