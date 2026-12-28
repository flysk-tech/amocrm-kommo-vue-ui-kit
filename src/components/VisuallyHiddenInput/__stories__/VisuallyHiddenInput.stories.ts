import type { Meta, StoryObj } from '@storybook/vue3'
import { ref } from 'vue'

import VisuallyHiddenInput from '../VisuallyHiddenInput.vue'

/**
 * Невидимое нативное поле, которое остаётся доступным для клика по `label` и клавиатуры.
 * На нём построены `Checkbox`, `Radio` и `Switcher`; берите его для своего элемента выбора,
 * а видимую часть рисуйте рядом. Тип задаётся атрибутом `type`.
 *
 * Импорт: `import { VisuallyHiddenInput } from '@flysk-tech/amocrm-kommo-vue-ui-kit'`
 */
const meta = {
  title: 'Components/VisuallyHiddenInput',
  component: VisuallyHiddenInput,
} satisfies Meta<typeof VisuallyHiddenInput>

export default meta

type Story = StoryObj

export const Default: Story = {
  render: () => ({
    components: { VisuallyHiddenInput },
    setup() {
      const checked = ref(false)
      const onChange = (e: Event) => { checked.value = (e.target as HTMLInputElement).checked }

      return { checked, onChange }
    },
    template: `
      <label>
        <VisuallyHiddenInput type="checkbox" :isChecked="checked" @change="onChange" />
        {{ checked ? '★ В избранном' : '☆ Добавить в избранное' }}
      </label>
    `,
  }),
}
