<template>
  <ul
    v-if="isOpened"
    v-bind="$attrs"
    ref="listRef"
    tabindex="0"
    role="list"
    :class="[
      styles.list,
      {
        [styles.opened]: isOpened
      },
    ]"
    :style="theme"
    @keydown="handleKeyDown"
  >
    <slot />
  </ul>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { ListProps } from './List.types'
import styles from './List.module.scss'

type Props = ListProps

const props = withDefaults(defineProps<Props>(), {
  hoveredIndex: 0,
})

const emit = defineEmits<{
  /** Enter or Space is pressed on the hovered item. */
  (e: 'select', index: number): void
  /** Escape is pressed; the argument is `false`. */
  (e: 'toggle', toggle: boolean): void
  /** Arrow up or down moves the hover. */
  (e: 'hoveredIndexChange', index: number): void
}>()

const listRef = ref<HTMLUListElement | null>(null)

defineSlots<{
  /** `<li>` items. */
  default?: () => unknown[]
}>()
const handleKeyDown = (event: KeyboardEvent) => {
  const { hoveredIndex } = props
  // Count rendered items: a v-for in the slot is a single vnode
  const itemsLength = listRef.value?.children.length ?? 0

  switch (event.code) {
    case 'ArrowDown':
      event.preventDefault()
      if (hoveredIndex < itemsLength - 1) {
        emit('hoveredIndexChange', hoveredIndex + 1)
      }
      break

    case 'ArrowUp':
      event.preventDefault()
      if (hoveredIndex > 0) {
        emit('hoveredIndexChange', hoveredIndex - 1)
      }
      break

    case 'Enter':
    case 'Space':
      event.preventDefault()
      emit('select', hoveredIndex)
      break

    case 'Escape':
      event.preventDefault()
      emit('toggle', false)
      break
  }
}

defineExpose({
  /** Native `<ul>` element, `null` while closed. */
  listRef,
})
</script>

<script lang="ts">
/** Keyboard-navigable dropdown list, the base of `SelectList`. The parent stores the open state and the hovered index. */
export default {}
</script>
