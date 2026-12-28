<template>
  <div
    v-bind="$attrs"
    ref="calloutRef"
    :class="[styles.wrapper, $slots.action && styles.withAction]"
    :style="themeStyles"
  >
    <template v-if="$slots.action">
      <div :class="styles.body">
        <component
          :is="theme.Icon"
          v-if="isIconAvailable"
          :class="styles.icon"
        />
        <slot />
      </div>
      <div :class="styles.action">
        <slot name="action" />
      </div>
    </template>
    <template v-else>
      <component
        :is="theme.Icon"
        v-if="isIconAvailable"
        :class="styles.icon"
      />
      <slot />
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import type { CalloutProps } from './Callout.types'
import styles from './Callout.module.scss'

type Props = CalloutProps

const props = withDefaults(defineProps<Props>(), {
  isIconAvailable: true,
})

const calloutRef = ref<HTMLDivElement | null>(null)

defineSlots<{
  /** Message text. */
  default?: () => unknown
  /** Button or link shown next to the message. */
  action?: () => unknown
}>()

const themeStyles = computed(() => {
  const { Icon, ...cssVars } = props.theme
  return cssVars
})

defineExpose({
  /** Root element of the callout. */
  calloutRef,
})
</script>
