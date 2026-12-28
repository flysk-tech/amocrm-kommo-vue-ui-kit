<template>
  <Teleport v-if="container" :to="container">
    <BaseList
      ref="listRef"
      :class="props.class"
      :is-opened="selectContext.isOpened"
      :theme="theme"
      :hovered-index="getHoveredIndex()"
      @hovered-index-change="handleHoveredIndexChange"
      @toggle="handleListToggle"
      @select="handleItemSelect"
    >
      <slot />
    </BaseList>
  </Teleport>
  <BaseList
    v-else
    ref="listRef"
    :class="props.class"
    :is-opened="selectContext.isOpened"
    :theme="theme"
    :hovered-index="getHoveredIndex()"
    @hovered-index-change="handleHoveredIndexChange"
    @toggle="handleListToggle"
    @select="handleItemSelect"
  >
    <slot />
  </BaseList>
</template>

<script setup lang="ts">
import { ref, computed, watch, useSlots, type VNode } from 'vue'
import { flattenVNodes } from '@/lib/vue/flattenVNodes'
import BaseList from '@/components/List/List.vue'
import type { ListThemeType } from '@/components/List'
import { useSelectContext } from '../../Select.context'
import { useOnOutsideClick } from '@/composables/useOnOutsideClick'
import type { AnySelectItem } from '../../Select.types'

const DISPLAY_NAME = 'Select.List'

defineSlots<{
  /** `SelectItem` components. */
  default?: () => VNode[]
}>()

const props = defineProps<{
  /** Object with CSS theme properties, `SelectListTheme`. */
  theme: ListThemeType
  /** CSS class of the list. */
  class?: string
  /** Element to teleport the list into; rendered in place without it. */
  container?: Element | DocumentFragment | null
}>()

const selectContext = useSelectContext(DISPLAY_NAME)

const listRef = ref<InstanceType<typeof BaseList> | null>(null)

const slots = useSlots()

// Options in keyboard navigation order, refreshed on every render
let items: AnySelectItem[] = []

// The keyboard position; until an arrow is pressed it is the selected option
const getHoveredIndex = () => {
  items = flattenVNodes(slots.default?.() ?? [])
    .map((child) => child.props?.item as AnySelectItem)
    .filter(Boolean)

  if (selectContext.hoveredIndex >= 0) return selectContext.hoveredIndex
  return items.findIndex((item) => item.value === selectContext.value?.value)
}

const handleHoveredIndexChange = (index: number) => {
  selectContext.onHoveredIndexChange(index)
}

const handleListToggle = (toggle: boolean) => {
  selectContext.onOpen(toggle)
}

const handleItemSelect = (index: number) => {
  const item = items[index]
  if (item && typeof selectContext.onChange === 'function') {
    selectContext.onChange(item)
  }
}

// Outside click to close
const listElRef = computed(() => listRef.value?.listRef ?? null)

useOnOutsideClick({
  ref: listElRef,
  handler: () => {
    if (selectContext.isOpened) {
      selectContext.onOpen(false)
    }
  },
})

// Focus the list when opened
watch(
  () => selectContext.isOpened,
  (opened) => {
    if (opened) {
      listRef.value?.listRef?.focus()
    }
  },
  // The <ul> exists only after the DOM update
  { flush: 'post' }
)

defineExpose({
  /** `List` instance. */
  listRef,
})
</script>

<script lang="ts">
/** Dropdown of `Select`; closes on Escape and on a click outside. */
export default {}
</script>
