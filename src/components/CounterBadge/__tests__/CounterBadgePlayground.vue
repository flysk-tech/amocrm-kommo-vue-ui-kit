<template>
  <ComponentPlayground :appearance="appearance" :prop-sets="propSets">
    <template #default="{ props: itemProps }">
      <CounterBadge :theme="CounterBadgePrimaryTheme">{{ itemProps.count }}</CounterBadge>
    </template>
  </ComponentPlayground>
</template>

<script setup lang="ts">
import ComponentPlayground from '@/tests/e2e/ComponentPlayground.vue'
import { CounterBadge, CounterBadgePrimaryTheme } from '../index'
import type { Appearance } from '@/lib/appearance'

defineProps<{ appearance: Appearance }>()

const propSets = [
  { count: [1, 12, '99+'] },
]
</script>
