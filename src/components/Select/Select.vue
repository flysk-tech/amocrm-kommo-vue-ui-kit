<template>
  <div
    v-bind="$attrs"
    ref="selectRef"
    :class="[
      styles.select,
      {
        [styles.opened]: currentIsOpen
      }
    ]"
    :style="theme"
  >
    <slot />
  </div>
</template>

<script setup lang="ts">
import { ref, shallowRef, computed, reactive, watch, getCurrentInstance } from 'vue'
import { provideSelectContext, DISPLAY_NAME } from './Select.context'
import type { SelectProps, AnySelectItem } from './Select.types'
import styles from './Select.module.scss'

const BASE_HOVER_INDEX = -1

type Props = SelectProps

const props = defineProps<Props>()

const emit = defineEmits<{
  /** An item is chosen. */
  (e: 'change', item: AnySelectItem): void
  /** The trigger or the list asks to open or close, also with a controlled `isOpen`; not emitted when an item is chosen. */
  (e: 'openChange', open: boolean): void
}>()

const selectRef = ref<HTMLDivElement | null>(null)

defineSlots<{
  /** `SelectTrigger` and `SelectList`. */
  default?: () => unknown
}>()
const internalIsOpened = ref(props.isDefaultOpen ?? false)
const internalHoveredIndex = ref(BASE_HOVER_INDEX)
const internalDefaultValue = shallowRef<AnySelectItem | undefined>(props.defaultValue)

const isControlled = computed(() => props.value !== undefined)

// Check if isOpen was actually passed by the parent (Vue Boolean default is false)
const instance = getCurrentInstance()
const isOpenControlled = computed(() => {
  const vnode = instance?.vnode
  return vnode?.props ? ('isOpen' in vnode.props || 'is-open' in vnode.props) : false
})

const selected = computed(() =>
  isControlled.value ? props.value : internalDefaultValue.value
)

const currentIsOpen = computed(() =>
  isOpenControlled.value ? Boolean(props.isOpen) : internalIsOpened.value
)

const handleOpen = (open: boolean) => {
  if (props.isDisabled ?? false) return

  if (!isOpenControlled.value) {
    internalIsOpened.value = open
  }
  emit('openChange', open)
}

// The next opening starts from the selected item again
watch(currentIsOpen, (open) => {
  if (!open) {
    internalHoveredIndex.value = BASE_HOVER_INDEX
  }
})

const handleChange = (item: AnySelectItem) => {
  if (!isControlled.value) {
    internalDefaultValue.value = item
  }

  emit('change', item)
  internalIsOpened.value = false
}

const handleHoveredIndexChange = (index: number) => {
  internalHoveredIndex.value = index
}

// Use getters for reactive context
const context = reactive({
  get hoveredIndex() { return internalHoveredIndex.value },
  set hoveredIndex(v) { internalHoveredIndex.value = v },
  onHoveredIndexChange: handleHoveredIndexChange,
  onChange: handleChange,
  get isOpened() { return currentIsOpen.value },
  onOpen: handleOpen,
  get isDisabled() { return props.isDisabled ?? false },
  get isInvalid() { return props.isInvalid ?? false },
  get value() { return selected.value },
  get defaultValue() { return props.defaultValue },
})

provideSelectContext(context as any)

defineExpose({
  /** Root element of the select. */
  selectRef,
})
</script>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: DISPLAY_NAME,
})
</script>
