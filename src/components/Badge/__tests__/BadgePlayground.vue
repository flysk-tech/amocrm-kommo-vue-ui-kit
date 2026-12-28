<template>
  <ComponentPlayground :appearance="appearance" :prop-sets="propSets">
    <template #default="{ props: itemProps }">
      <Badge v-bind="itemProps">Тариф</Badge>
    </template>
  </ComponentPlayground>
</template>

<script setup lang="ts">
import ComponentPlayground from '@/tests/e2e/ComponentPlayground.vue'
import { Badge, BadgeNeutralTheme, BadgePromoTheme, BadgeInfoTheme, BadgeSafetyTheme, BadgeWarningTheme, BadgeDangerTheme } from '../index'
import type { Appearance } from '@/lib/appearance'

defineProps<{ appearance: Appearance }>()

const propSets = [
  { theme: [BadgeNeutralTheme, BadgePromoTheme, BadgeInfoTheme, BadgeSafetyTheme, BadgeWarningTheme, BadgeDangerTheme] },
]
</script>
