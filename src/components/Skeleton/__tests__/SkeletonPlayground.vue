<template>
  <ComponentPlayground :appearance="appearance" :prop-sets="propSets">
    <template #default="{ props: itemProps }">
      <div class="still">
        <Skeleton v-bind="itemProps">Содержимое блока</Skeleton>
      </div>
    </template>
  </ComponentPlayground>
</template>

<script setup lang="ts">
import ComponentPlayground from '@/tests/e2e/ComponentPlayground.vue'
import { Skeleton } from '../index'
import type { Appearance } from '@/lib/appearance'

defineProps<{ appearance: Appearance }>()

const propSets = [
  { isLoading: [true, false], width: ['200px'], height: ['24px'] },
]
</script>

<style scoped>
.still :deep(*),
.still :deep(*)::before,
.still :deep(*)::after {
  animation: none !important;
}
</style>
