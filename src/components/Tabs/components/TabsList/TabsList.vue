<template>
  <div :class="styles.list" role="tablist" @keydown="handleKeyDown">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { useTabsContext } from '../../Tabs.context'
import styles from './TabsList.module.scss'

defineSlots<{
  /** `TabsTrigger` components. */
  default?: () => unknown
}>()

// Fails early when the list is used outside of Tabs
const context = useTabsContext('TabsList')

const handleKeyDown = (event: KeyboardEvent) => {
  const list = event.currentTarget as HTMLElement
  const tabs = Array.from(list.querySelectorAll<HTMLElement>('[role="tab"]'))
  const index = tabs.indexOf(event.target as HTMLElement)

  // Modified keys belong to the browser and the host page (e.g. Alt+Left goes back)
  const isModified = event.altKey || event.ctrlKey || event.metaKey || event.shiftKey

  if (index === -1 || isModified) {
    return
  }

  const nextIndex = {
    ArrowRight: (index + 1) % tabs.length,
    ArrowLeft: (index - 1 + tabs.length) % tabs.length,
    Home: 0,
    End: tabs.length - 1,
  }[event.key]

  if (nextIndex === undefined) {
    return
  }

  event.preventDefault()
  tabs[nextIndex].focus()

  if (context.activationMode.value === 'automatic') {
    tabs[nextIndex].click()
  }
}
</script>

<script lang="ts">
/** Row of tabs inside `Tabs`; arrows, Home and End move between them. */
export default {}
</script>
