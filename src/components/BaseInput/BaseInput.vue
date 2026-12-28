<template>
  <input
    v-bind="$attrs"
    ref="inputRef"
    :class="[
      styles.input,
      {
        [styles.placeholder_visible]: isPlaceholderVisibleOnFocus
      }
    ]"
    :disabled="isDisabled"
    :readonly="isReadonly"
  />
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { BaseInputProps } from './BaseInput.types'
import styles from './BaseInput.module.scss'

defineOptions({ inheritAttrs: false })

type Props = BaseInputProps

const props = withDefaults(defineProps<Props>(), {
  isDisabled: false,
  isReadonly: false,
  isPlaceholderVisibleOnFocus: false,
})

const inputRef = ref<HTMLInputElement | null>(null)

defineExpose({
  /** Native input element. */
  inputRef,
})
</script>

<script lang="ts">
/** Unstyled native input, the base of `Input` and `InlineInput`. Other attributes and events go to the `<input>`. */
export default {}
</script>
