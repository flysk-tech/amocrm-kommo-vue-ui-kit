<template>
  <div
    :class="[
      styles.item_root,
      props.class,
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
import { useCheckboxGroupContext } from '../../CheckboxGroup.context'
import {
  provideCheckboxItemRootSelectAllContext,
  DISPLAY_NAME,
} from './ItemRootSelectAll.context'
import type { ItemRootSelectAllProps } from './ItemRootSelectAll.types'
import styles from '../ItemRoot/ItemRoot.module.scss'

const props = defineProps<ItemRootSelectAllProps>()

defineSlots<{
  /** `Label` with `CheckboxSelectAll`. */
  default?: () => unknown
}>()

const groupContext = useCheckboxGroupContext(DISPLAY_NAME)
const groupIsDisabled = computed(() => groupContext.isDisabled)

const contextValue = computed(() => {
  const { theme, class: _class, ...rest } = props
  return {
    ...groupContext.register('selectAll'),
    ...rest,
  }
})

provideCheckboxItemRootSelectAllContext(contextValue.value)
</script>

<script lang="ts">
/** Wrapper of the "select all" checkbox inside `CheckboxGroup`. */
export default {}
</script>
