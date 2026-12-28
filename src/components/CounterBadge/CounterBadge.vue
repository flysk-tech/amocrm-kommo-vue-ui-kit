<template>
  <span :class="styles.badge" :style="theme">
    <slot />
  </span>
</template>

<script setup lang="ts">
import type { CounterBadgeProps } from './CounterBadge.types'
import styles from './CounterBadge.module.scss'

defineProps<CounterBadgeProps>()

defineSlots<{
  /** The number or a short mark like `99+`. */
  default?: () => unknown
}>()
</script>
