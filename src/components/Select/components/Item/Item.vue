<template>
  <li
    ref="itemRef"
    :title="title"
    v-bind="$attrs"
    :class="[
      styles.item,
      {
        [styles.selected]: isSelected,
        [styles.hovered]: isHovered,
      },
      props.class,
    ]"
    :style="theme"
    @click="handleClick"
  >
    <slot>
      <Option>
        <OptionContent :item="item" />
      </Option>
    </slot>
  </li>
</template>

<script setup lang="ts">
import { ref, computed, useSlots } from 'vue'
import { useSelectContext } from '../../Select.context'
import type { AnySelectItem } from '../../Select.types'
import OptionContent, { getSelectItemTitle } from '../Option/OptionContent'
import Option from '../Option/Option.vue'
import type { SelectItemThemeType } from './Item.themes'
import styles from './Item.module.scss'

const DISPLAY_NAME = 'Select.Item'

defineSlots<{
  /** Custom content instead of `item.option`. */
  default?: () => unknown
}>()

const props = defineProps<{
  /** The option, `{ value, option, title? }`; `option` is a string, a VNode or a component. */
  item: AnySelectItem
  /** Position in the list, used for the keyboard hover. */
  index: number
  /** CSS class of the item. */
  class?: string
  /** Object with CSS theme properties. */
  theme: SelectItemThemeType
}>()

const selectContext = useSelectContext(DISPLAY_NAME)

const itemRef = ref<HTMLLIElement | null>(null)

const isSelected = computed(() => selectContext.value?.value === props.item.value)
const isHovered = computed(() => selectContext.hoveredIndex === props.index)

const slots = useSlots()

// With custom content the tooltip is up to the parent, which can pass `title` itself
const title = computed(() => (slots.default ? undefined : getSelectItemTitle(props.item)))

const handleClick = (e: MouseEvent) => {
  e.preventDefault()
  selectContext.onHoveredIndexChange(props.index)
  if (typeof selectContext.onChange === 'function') {
    selectContext.onChange(props.item)
  }
}

defineExpose({
  /** Native `<li>` element. */
  itemRef,
})
</script>

<script lang="ts">
/** One option inside `SelectList`. */
export default {}
</script>
