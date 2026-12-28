<template>
  <ComponentPlayground :appearance="appearance" :prop-sets="propSets">
    <template #default="{ props: itemProps }">
      <Tabs v-bind="itemProps" :theme="TabsPrimaryTheme">
        <TabsList>
          <TabsTrigger value="general">Общие</TabsTrigger>
          <TabsTrigger value="team">Команда</TabsTrigger>
        </TabsList>
        <TabsContent value="general">Общие настройки</TabsContent>
        <TabsContent value="team">Настройки команды</TabsContent>
      </Tabs>
    </template>
  </ComponentPlayground>
</template>

<script setup lang="ts">
import ComponentPlayground from '@/tests/e2e/ComponentPlayground.vue'
import { Tabs, TabsList, TabsTrigger, TabsContent, TabsPrimaryTheme } from '../index'
import type { Appearance } from '@/lib/appearance'

defineProps<{ appearance: Appearance }>()

const propSets = [
  { defaultValue: ['general', 'team'] },
]
</script>
