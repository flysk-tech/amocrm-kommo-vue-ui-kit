<template>
  <span ref="optionRef" :class="[styles.text, props.class]">
    <Text :theme="OptionTextTheme" size="l" :is-ellipsis="true">
      <slot />
    </Text>
  </span>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import Text from '@/components/Text/Text.vue'
import { TextPrimaryTheme, type TextTheme } from '@/components/Text'
import styles from './Option.module.scss'

const props = defineProps<{
  /** CSS class of the wrapper. */
  class?: string
}>()

const OptionTextTheme: TextTheme = {
  ...TextPrimaryTheme,
  '--crm-ui-kit-text-color': 'inherit',
}

const optionRef = ref<HTMLSpanElement | null>(null)

defineSlots<{
  /** Option text. */
  default?: () => unknown
}>()

defineExpose({
  /** Wrapper element. */
  optionRef,
})
</script>

<script lang="ts">
/** Single-line text with an ellipsis for custom content of `SelectItem`, exported as `SelectOption`. */
export default {}
</script>
