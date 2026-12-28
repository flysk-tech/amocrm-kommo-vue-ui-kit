<template>
  <button
    ref="buttonRef"
    v-bind="$attrs"
    type="button"
    :class="[
      styles.button,
      {
        [styles.invalid]: isInvalid,
        [styles.disabled]: isDisabled
      }
    ]"
    :style="theme"
    :disabled="isDisabled"
    @click="handleClick"
    @keydown="handleKeyDown"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { SelectButtonProps } from './SelectButton.types'
import styles from './SelectButton.module.scss'

type Props = SelectButtonProps & {}

const props = withDefaults(defineProps<Props>(), {
  isInvalid: false,
  isDisabled: false,
})

const emit = defineEmits<{
  /** Clicked, or Enter / Space is pressed. */
  (e: 'toggle'): void
}>()

const buttonRef = ref<HTMLButtonElement | null>(null)

defineSlots<{
  /** Button content. */
  default?: () => unknown
}>()

const ENTER = 'Enter'
const SPACEBAR = 'Space'

const handleClick = () => {
  emit('toggle')
}

const handleKeyDown = (e: KeyboardEvent) => {
  if ([ENTER, SPACEBAR].includes(e.code)) {
    e.preventDefault()
    handleClick()
  }
}

defineExpose({
  /** Native button element. */
  buttonRef,
})
</script>

<script lang="ts">
/** Button that looks like a select field, the base of `SelectTrigger` and `MultiSelectTrigger`. */
export default {}
</script>
