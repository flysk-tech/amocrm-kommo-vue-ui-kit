<template>
  <div
    v-bind="$attrs"
    ref="radiogroupRef"
    role="radiogroup"
    :class="[
      styles.radiogroup,
      {
        [styles.horizontal]: orientation === 'horizontal'
      }
    ]"
    :style="theme"
  >
    <slot />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { provideRadioGroupContext, DISPLAY_NAME } from './RadioGroup.context'
import type { RadioGroupProps } from './RadioGroup.types'
import styles from './RadioGroup.module.scss'

type Props = RadioGroupProps

const props = withDefaults(defineProps<Props>(), {
  isDisabled: false,
  orientation: 'vertical',
})

const emit = defineEmits<{
  /** Another radio button is selected: its value, for `v-model`. */
  (e: 'update:modelValue', value: string): void
  /** Another radio button is selected: its value. */
  (e: 'change', value: string): void
}>()

const radiogroupRef = ref<HTMLDivElement | null>(null)

defineSlots<{
  /** `ItemRoot` components, one per option. */
  default?: () => unknown
}>()

const handleChange = (event: Event) => {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.value)
  emit('change', target.value)
}

// Use reactive getters for proper reactivity propagation
const context = reactive({
  get name() { return props.name },
  get value() { return props.modelValue ?? props.value },
  get defaultValue() { return props.modelValue === undefined ? props.defaultValue : undefined },
  get isDisabled() { return props.isDisabled },
  onChange: handleChange,
})

provideRadioGroupContext(context as any)

defineExpose({
  /** Root element of the group. */
  radiogroupRef,
})
</script>

<script lang="ts">
import { defineComponent } from 'vue'
import Label from '@/components/Label/Label.vue'
import { ItemRoot } from './components/ItemRoot'
import { Radio } from './components/Radio'

export default defineComponent({
  name: DISPLAY_NAME,
})
</script>
