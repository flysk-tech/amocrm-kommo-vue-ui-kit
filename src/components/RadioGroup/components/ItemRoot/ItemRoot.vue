<template>
  <div
    :class="[
      styles.item_root,
      {
        [styles.disabled]: groupIsDisabled || isDisabled
      }
    ]"
    :style="theme"
  >
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRadioGroupContext } from '../../RadioGroup.context'
import { provideRadioItemRootContext, DISPLAY_NAME } from './ItemRoot.context'
import type { ItemRootProps } from './ItemRoot.types'
import styles from './ItemRoot.module.scss'

const props = defineProps<ItemRootProps>()

defineSlots<{
  /** `Label` with the `Radio` of this option. */
  default?: () => unknown
}>()

const radioGroupContext = useRadioGroupContext(DISPLAY_NAME)
const groupIsDisabled = computed(() => radioGroupContext.isDisabled)

// Provide context for Radio component
const contextValue = computed(() => {
  const { theme, ...rest } = props
  return rest
})

provideRadioItemRootContext(contextValue.value)
</script>

<script lang="ts">
/** Wrapper of one option inside `RadioGroup`; gives its `Radio` the value and state. Props are read once on mount. */
export default {}
</script>
