<template>
  <slot v-if="$slots.default" />
  <template v-else>
    <Option ref="optionRef" :class="props.class">
      <OptionContent v-if="selectContext.value" :item="selectContext.value" />
      <template v-else>{{ placeholder }}</template>
    </Option>
  </template>

  <VisuallyHiddenInput :name="name" type="hidden" :value="selectContext.value?.value" />
</template>

<script setup lang="ts">
import { ref } from 'vue'
import VisuallyHiddenInput from '@/components/VisuallyHiddenInput/VisuallyHiddenInput.vue'
import { useSelectContext } from '../../Select.context'
import Option from '../Option/Option.vue'
import OptionContent from '../Option/OptionContent'

const DISPLAY_NAME = 'Select.Value'

defineSlots<{
  /** Custom content instead of the selected option or the placeholder. */
  default?: () => unknown
}>()

const props = withDefaults(defineProps<{
  /** Text shown while nothing is selected. */
  placeholder?: string
  /** CSS class of the text. */
  class?: string
  /** `name` of the hidden input that holds the selected value, for forms. */
  name?: string
}>(), {
  placeholder: '',
  class: '',
})

const selectContext = useSelectContext(DISPLAY_NAME)

const optionRef = ref<InstanceType<typeof Option> | null>(null)

defineExpose({
  /** `SelectOption` instance. */
  optionRef,
})
</script>

<script lang="ts">
/** Selected option inside `SelectTrigger`. */
export default {}
</script>
