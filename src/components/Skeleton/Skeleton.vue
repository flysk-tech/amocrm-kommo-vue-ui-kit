<template>
  <component
    :is="as"
    :class="{ [styles.inline]: as === 'span', [styles.skeleton]: isLoading }"
    :style="[isLoading ? theme : undefined, sizeStyle]"
    :aria-hidden="isLoading || undefined"
  >
    <span v-if="isLoading" :class="styles.layer" />
    <slot />
  </component>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { SkeletonProps } from './Skeleton.types'
import styles from './Skeleton.module.scss'

const props = withDefaults(defineProps<SkeletonProps>(), {
  as: 'div',
  isLoading: true,
  width: undefined,
  minWidth: undefined,
  maxWidth: undefined,
  height: undefined,
  minHeight: undefined,
  maxHeight: undefined,
})

defineSlots<{
  /**
   * Content that the placeholder covers. While loading it stays mounted and takes up space,
   * but is hidden from view, screen readers and Tab navigation. It is not disabled.
   */
  default?: () => unknown
}>()

const sizeStyle = computed(() => ({
  width: props.width,
  minWidth: props.minWidth,
  maxWidth: props.maxWidth,
  height: props.height,
  minHeight: props.minHeight,
  maxHeight: props.maxHeight,
}))
</script>
