<template>
  <button
    v-bind="$attrs"
    :type="type"
    :class="[
      styles.button,
      {
        [styles.invalid]: shouldShowInvalidAnimation,
        [styles.loading]: isLoading,
        [styles.success]: shouldShowSuccessfulState,
        [styles.disabled]: isDisabled
      }
    ]"
    :style="theme"
    :disabled="(isDisabled || isLoading) && !isClickableWhileDisabled"
    :aria-busy="isLoading || undefined"
    @click="handleClick"
  >
    <span :class="styles.content">
      <!-- Состояние успеха -->
      <span v-if="shouldShowSuccessfulState && successfulStateText">
        {{ successfulStateText }}
      </span>

      <!-- Состояние загрузки -->
      <span v-else-if="isLoading && !shouldShowSuccessfulState" :class="styles.spinner_container">
        <Spinner
          :theme="isDisabled ? spinnerThemes.disabledTheme : spinnerThemes.defaultTheme"
          :is-centered="true"
        />
      </span>

      <!-- Обычное содержимое: в загрузке и успехе скрыто, но держит размер кнопки -->
      <span
        :class="[styles.inner, { [styles.invisible]: isContentHidden }]"
        :aria-hidden="isReplacedBySuccessText || undefined"
      >
        <span v-if="before" :class="styles.before">
          <slot name="before">{{ before }}</slot>
        </span>

        <span>
          <slot />
        </span>

        <span v-if="after" :class="styles.after">
          <slot name="after">{{ after }}</slot>
        </span>
      </span>
    </span>
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Spinner from '../Spinner/Spinner.vue'
import { useShowInvalidAnimation, useShowSuccessfulState } from './composables/useButtonAnimations'
import type { ButtonProps } from './Button.types'
import styles from './Button.module.scss'

const props = withDefaults(defineProps<ButtonProps>(), {
  type: 'button',
  isLoading: false,
  isDisabled: false,
  isClickableWhileDisabled: false
})

const emit = defineEmits<{
  /** Button is clicked. Not emitted while loading or disabled (see `isClickableWhileDisabled`). */
  (e: 'click', event: MouseEvent): void
}>()

defineSlots<{
  /** Button label. */
  default?: () => unknown
  /** Content before the label, rendered only when the `before` prop is set. */
  before?: () => unknown
  /** Content after the label, rendered only when the `after` prop is set. */
  after?: () => unknown
}>()

const { shouldShowInvalidAnimation, showInvalidAnimation } = useShowInvalidAnimation()
const { shouldShowSuccessfulState, showSuccessfulState } = useShowSuccessfulState()

defineExpose({
  /** Shakes the button for 400 ms, then calls the optional `onAnimationEnd` callback. */
  showInvalidAnimation,
  /** Shows the success state for 1.5 s, then calls the optional `onAnimationEnd` callback. */
  showSuccessfulState,
})

// The success state wins over loading; without its own text it keeps the label visible
const isContentHidden = computed(() =>
  shouldShowSuccessfulState.value ? Boolean(props.successfulStateText) : props.isLoading
)

const isReplacedBySuccessText = computed(
  () => shouldShowSuccessfulState.value && Boolean(props.successfulStateText)
)

// Mapping тем для Spinner - точно как в React версии
const spinnerThemes = computed(() => {
  const defaultTheme = {
    '--crm-ui-kit-spinner-border-color': props.theme?.['--crm-ui-kit-button-spinner-border-color'],
    '--crm-ui-kit-spinner-border-width': props.theme?.['--crm-ui-kit-button-spinner-border-width'],
    '--crm-ui-kit-spinner-circle-size': props.theme?.['--crm-ui-kit-button-spinner-circle-size'],
    '--crm-ui-kit-spinner-border-style': props.theme?.['--crm-ui-kit-button-spinner-border-style'],
  }

  const disabledTheme = {
    ...defaultTheme,
    '--crm-ui-kit-spinner-border-color': props.theme?.['--crm-ui-kit-button-spinner-disabled-border-color'],
  }

  return { defaultTheme, disabledTheme }
})

// Обработка клика - идентична React версии
const handleClick = (event: MouseEvent) => {
  // Если кнопка disabled и не clickableWhileDisabled - не вызываем onClick
  if (props.isDisabled && !props.isClickableWhileDisabled) {
    return
  }

  if (props.isLoading) {
    return
  }

  emit('click', event)
}
</script>
