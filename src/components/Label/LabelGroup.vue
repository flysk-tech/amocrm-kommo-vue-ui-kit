<template>
  <div ref="groupRef">
    <div
      v-for="(child, index) in childrenArray"
      :key="index"
      :class="[styles.wrapper]"
      :style="theme"
    >
      <component :is="child" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import type { LabelGroupProps } from './Label.types'
import styles from './Label.module.scss'

type Props = LabelGroupProps & {}

const props = defineProps<Props>()
const slots = defineSlots<{
  /** `Label` components. Each direct child gets its own spaced wrapper; a `v-for` counts as one child. */
  default?(): any
}>()
const groupRef = ref<HTMLDivElement | null>(null)

const childrenArray = computed(() => slots.default ? slots.default() : [])

defineExpose({
  /** Root element of the group. */
  groupRef,
})
</script>

<script lang="ts">
/** Stacks several `Label` components with the spacing from `LabelGroupTheme`. */
export default {}
</script>
