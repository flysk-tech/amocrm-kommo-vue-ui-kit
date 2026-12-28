<template>
  <div :class="[styles.wrapper, $attrs.class]" :style="effectiveTheme">
    <div
      :class="[
        styles.input_wrapper,
        {
          [styles.invalid_description_right]: invalidDescriptionPlacement === 'right'
        }
      ]"
    >
      <div
        ref="containerRef"
        :class="[
          styles.input_container,
          {
            [styles.invalid]: isInvalid,
            [styles.disabled]: isDisabled
          }
        ]"
        @mousedown="handleContainerMouseDown"
      >
        <div v-if="$slots.before" :class="styles.before">
          <slot name="before" />
        </div>
        <BaseInput
          v-bind="inputAttrs"
          ref="inputRef"
          :class="{
            [styles.has_before]: Boolean($slots.before),
            [styles.has_after]: Boolean(after) || Boolean($slots.after)
          }"
          :is-disabled="isDisabled"
          :is-readonly="isReadonly"
          :is-placeholder-visible-on-focus="isPlaceholderVisibleOnFocus"
          @input="handleInput"
          @change="handleChange"
          @focus="handleFocus"
          @blur="handleBlur"
        />
        <div v-if="after || $slots.after" :class="styles.after">
          <slot name="after">{{ after }}</slot>
        </div>
      </div>
      <div
        v-if="isInvalid && invalidDescription"
        :class="styles.invalid_description"
        :style="invalidTextTheme"
      >
        {{ invalidDescription }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, useAttrs } from 'vue'
import type { InputProps } from './Input.types'

defineOptions({ inheritAttrs: false })
import { InputInvalidTextTheme, InputLightTheme } from './Input.themes'
import BaseInput from '@/components/BaseInput/BaseInput.vue'
import styles from './Input.module.scss'

type Props = InputProps & {
  /** Input value (`v-model`). */
  modelValue?: string | number | null
}

const attrs = useAttrs()
const inputAttrs = computed(() => {
  const { class: _, style: __, ...rest } = attrs
  if (props.modelValue !== undefined) {
    return { ...rest, value: props.modelValue }
  }
  return rest
})

interface Emits {
  /** The text is changed, for `v-model`. */
  (e: 'update:modelValue', value: string): void
  /** Native `input` event. */
  (e: 'input', event: Event): void
  /** Native `change` event. */
  (e: 'change', event: Event): void
  /** The input got focus. */
  (e: 'focus', event: FocusEvent): void
  /** The input lost focus. */
  (e: 'blur', event: FocusEvent): void
}

const props = withDefaults(defineProps<Props>(), {
  isInvalid: false,
  isDisabled: false,
  isReadonly: false,
  isPlaceholderVisibleOnFocus: false,
  invalidDescriptionPlacement: 'bottom',
  modelValue: undefined,
  after: undefined,
  invalidDescription: undefined
})

const emit = defineEmits<Emits>()

defineSlots<{
  /** Icon or button inside the field on the left. A click on a non-interactive part focuses the input. */
  before?: () => unknown
  /** Icon or button inside the field on the right. A click on a non-interactive part focuses the input. */
  after?: () => unknown
}>()

// Ref для input элемента
const inputRef = ref<HTMLInputElement | null>(null)

// Вычисляемая тема - используем переданную или дефолтную
const effectiveTheme = computed(() => props.theme || InputLightTheme)

// Вычисляемая тема для текста ошибки
const invalidTextTheme = computed(() => ({
  ...InputInvalidTextTheme
}))

const containerRef = ref<HTMLDivElement | null>(null)

const INTERACTIVE_SELECTOR =
  'input, textarea, select, button, a[href], label, [tabindex], [role="button"], [contenteditable="true"]'

// A press on the free area of the field focuses the input, interactive slot content keeps its behaviour
const handleContainerMouseDown = (event: MouseEvent) => {
  const container = containerRef.value
  const interactive = (event.target as Element).closest(INTERACTIVE_SELECTOR)

  if (interactive && container?.contains(interactive)) return

  // Keeps the browser from moving focus away after the input gets it
  event.preventDefault()
  // The native input inside `BaseInput`
  ;(inputRef.value as unknown as { inputRef: HTMLInputElement | null })?.inputRef?.focus()
}

// Обработчики событий
const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.value)
  emit('input', event)
}

const handleChange = (event: Event) => {
  emit('change', event)
}

const handleFocus = (event: FocusEvent) => {
  emit('focus', event)
}

const handleBlur = (event: FocusEvent) => {
  emit('blur', event)
}

// Экспорт ref для доступа к элементу input
defineExpose({
  /** `BaseInput` instance; its `inputRef` is the native input. */
  inputRef
})
</script>

