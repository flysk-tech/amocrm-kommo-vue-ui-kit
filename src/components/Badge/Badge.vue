<template>
  <span :class="styles.badge" :style="theme">
    <span :class="styles.text">
      <slot />
    </span>
  </span>
</template>

<script setup lang="ts">
import type { BadgeProps } from './Badge.types'
import styles from './Badge.module.scss'

defineProps<BadgeProps>()

defineSlots<{
  /** Badge text, cut with an ellipsis when it does not fit. */
  default?: () => unknown
}>()
</script>
