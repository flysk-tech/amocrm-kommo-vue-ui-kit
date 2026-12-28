<template>
  <div
    :class="[
      styles.wrapper,
      {
        [styles.touchable]: isTouchable
      }
    ]"
    :style="theme"
  >
    <!-- The listener precedes `$attrs` on purpose: it updates the model before the consumer's `@change` -->
    <!-- eslint-disable vue/attributes-order -->
    <VisuallyHiddenInput
      @change="handleChange"
      v-bind="$attrs"
      :id="props.id"
      ref="inputRef"
      :class="styles.input"
      type="checkbox"
      :is-disabled="props.isDisabled"
      :is-readonly="props.isReadonly"
      :is-checked="checkedState"
      :is-default-checked="defaultCheckedState"
      :value="props.value"
      :name="props.name"
    />
    <!-- eslint-enable vue/attributes-order -->
    <span
      :class="[
        styles.checkbox,
        {
          [styles.indeterminate]: checkedStyle === 'indeterminate',
          [styles.invalid]: isInvalid
        }
      ]"
    />
  </div>
</template>

<script setup lang="ts">
defineOptions({ inheritAttrs: false })

import { ref, computed, onMounted } from 'vue'
import VisuallyHiddenInput from '@/components/VisuallyHiddenInput/VisuallyHiddenInput.vue'
import type { CheckboxProps } from './Checkbox.types'
import { isTouchableDevice } from '@/lib/utils'
import styles from './Checkbox.module.scss'

// Not part of `CheckboxProps`: Vue casts an absent Boolean prop to `false` in wrappers built on that type
type Props = CheckboxProps & {
  /** Checked state for `v-model`. Takes precedence over `isChecked` and `isDefaultChecked`. */
  modelValue?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  checkedStyle: 'mark',
  isInvalid: false,
  // Explicit `undefined` disables Boolean casting: an absent model must not mean "unchecked"
  modelValue: undefined,
})

const emit = defineEmits<{
  /** The checked state is changed, for `v-model`. */
  (e: 'update:modelValue', value: boolean): void
}>()

// `modelValue` wins when it is provided, otherwise the controlled and uncontrolled props apply
const checkedState = computed(() => props.modelValue ?? props.isChecked)
const defaultCheckedState = computed(() =>
  props.modelValue === undefined ? props.isDefaultChecked : undefined
)

const handleChange = (event?: Event) => {
  // Tests of consumers emit `change` without a DOM event
  const target = event?.target as HTMLInputElement | null | undefined

  if (target) emit('update:modelValue', target.checked)
}

const inputRef = ref<InstanceType<typeof VisuallyHiddenInput> | null>(null)
const isTouchable = ref(false)

onMounted(() => {
  isTouchable.value = isTouchableDevice()
})

defineExpose({
  /** `VisuallyHiddenInput` instance that holds the native checkbox. */
  inputRef,
})
</script>
