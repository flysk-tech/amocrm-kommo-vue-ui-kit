<template>
  <div
    v-bind="$attrs"
    ref="calloutRef"
    :class="[styles.wrapper, $slots.action && styles.withAction, isClosable && styles.closable]"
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
    <Button
      v-if="isClosable"
      :theme="ButtonIconSmallGhostTheme"
      :class="styles.closeButton"
      aria-label="Закрыть"
      @click="emit('close', $event)"
    >
      <CloseIcon />
    </Button>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import Button from '../Button/Button.vue'
import { ButtonIconSmallGhostTheme } from '../Button/Button.themes'
import CloseIcon from '@/icons/close.svg'
import type { CalloutProps } from './Callout.types'
import styles from './Callout.module.scss'

type Props = CalloutProps

const props = withDefaults(defineProps<Props>(), {
  isIconAvailable: true,
  isClosable: false,
})

const emit = defineEmits<{
  /** The close cross is clicked. The callout stays visible: hide it in the parent. */
  (e: 'close', event: MouseEvent): void
}>()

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
