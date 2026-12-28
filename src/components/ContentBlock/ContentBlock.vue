<template>
  <div
    v-bind="$attrs"
    ref="blockRef"
    :class="[styles.block, theme['--crm-ui-kit-content-block-border'] && styles.bordered]"
    :style="theme"
  >
    <slot />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { ContentBlockProps } from './ContentBlock.types'
import styles from './ContentBlock.module.scss'

type Props = ContentBlockProps

const props = defineProps<Props>()

defineSlots<{
  /** Block content. */
  default?: () => unknown
}>()

const blockRef = ref<HTMLDivElement | null>(null)

defineExpose({
  /** Root element of the block. */
  blockRef,
})
</script>
