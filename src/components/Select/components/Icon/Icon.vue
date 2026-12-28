<template>
  <span v-if="$slots.default" ref="iconRef" :class="styles.wrapper" :style="theme">
    <slot />
  </span>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { SelectIconThemeType } from './Icon.themes'
import styles from './Icon.module.scss'

defineProps<{
  /** Object with CSS theme properties. */
  theme: SelectIconThemeType
}>()

const iconRef = ref<HTMLSpanElement | null>(null)

defineSlots<{
  /** Icon; without it nothing is rendered. */
  default?: () => unknown
}>()

defineExpose({
  /** Wrapper element. */
  iconRef,
})
</script>

<script lang="ts">
/** Icon inside `SelectTrigger`. */
export default {}
</script>
