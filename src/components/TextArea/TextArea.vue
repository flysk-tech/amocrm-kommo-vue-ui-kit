<template>
  <div :class="styles.wrapper" :style="theme">
    <div
      :class="[
        styles.textarea_container,
        {
          [styles.invalid]: isInvalid,
          [styles.disabled]: isDisabled
        }
      ]"
    >
      <textarea
        v-bind="$attrs"
        ref="textareaRef"
        :class="[
          styles.textarea,
          {
            [styles.placeholder_visible]: isPlaceholderVisibleOnFocus
          }
        ]"
        :style="{
          maxHeight: maxHeight ? `${maxHeight}px` : undefined,
          minHeight: rows ? ONE_LINE_HEIGHT : undefined
        }"
        :rows="rows"
        :disabled="isDisabled"
        :readonly="isReadOnly"
        :value="modelValue"
        @input="handleInput"
      />
    </div>
    <Text
      v-if="isInvalid && invalidDescription"
      size="m"
      :theme="TextAreaInvalidTextTheme"
      :class="styles.invalid_description"
    >
      {{ invalidDescription }}
    </Text>
  </div>
</template>

<script setup lang="ts">
defineOptions({ inheritAttrs: false })

import { ref, watch, nextTick } from 'vue'
import Text from '@/components/Text/Text.vue'
import type { TextAreaProps } from './TextArea.types'
import { TextAreaInvalidTextTheme } from './TextArea.themes'
import styles from './TextArea.module.scss'

// With `rows` the theme's minimum height gives way to the requested number of lines
const ONE_LINE_HEIGHT =
  'calc(var(--crm-ui-kit-textarea-line-height) + var(--crm-ui-kit-textarea-padding-top) + var(--crm-ui-kit-textarea-padding-bottom))'

type Props = TextAreaProps & {
  /** Text of the field (`v-model`). Attributes such as `placeholder` go to the `<textarea>`. */
  modelValue?: string | number
}

interface Emits {
  /** The text is changed, for `v-model`. */
  (e: 'update:modelValue', value: string): void
  /** The height was recalculated because of `isAutosized`. */
  (e: 'autosize'): void
}

const props = withDefaults(defineProps<Props>(), {
  isInvalid: false,
  isDisabled: false,
  isReadOnly: false,
  isAutosized: false,
  isPlaceholderVisibleOnFocus: false,
  modelValue: '',
})

const emit = defineEmits<Emits>()

const textareaRef = ref<HTMLTextAreaElement | null>(null)

const handleInput = (event: Event) => {
  const target = event.target as HTMLTextAreaElement
  emit('update:modelValue', target.value)

  if (props.isAutosized) {
    autoResize()
  }
}

const autoResize = () => {
  if (!textareaRef.value || !props.isAutosized) return

  nextTick(() => {
    if (textareaRef.value) {
      textareaRef.value.style.height = 'auto'
      textareaRef.value.style.height = `${textareaRef.value.scrollHeight}px`
      emit('autosize')
    }
  })
}

watch(
  () => props.modelValue,
  () => {
    if (props.isAutosized) {
      autoResize()
    }
  }
)

watch(
  () => props.isAutosized,
  (newValue) => {
    if (newValue) {
      autoResize()
    }
  }
)

defineExpose({
  /** Native `<textarea>` element. */
  textareaRef,
})
</script>
