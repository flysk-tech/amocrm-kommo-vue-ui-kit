import type { Meta, StoryObj } from '@storybook/vue3'

import SelectButton from '../SelectButton.vue'
import { SelectButtonLightTheme, SelectButtonDarkTheme } from '../SelectButton.themes'

/**
 * Кнопка с видом поля выбора. Из неё сделаны `SelectTrigger` и `MultiSelectTrigger`;
 * отдельно берите её, когда список или окно выбора открываете сами по `@toggle`.
 *
 * Импорт: `import { SelectButton, SelectButtonLightTheme } from '@flysk-tech/amocrm-kommo-vue-ui-kit'`
 */
const meta = {
  title: 'Components/SelectButton',
  component: SelectButton,
  argTypes: {
    theme: { control: 'object', description: 'Объект с CSS переменными темы' },
    isInvalid: { control: 'boolean', description: 'Состояние ошибки' },
    isDisabled: { control: 'boolean', description: 'Отключить кнопку' },
  },
} satisfies Meta<typeof SelectButton>

export default meta

type Story = StoryObj

export const Default: Story = {
  render: (args) => ({
    components: { SelectButton },
    setup() {
      const handleToggle = () => console.log('toggle')

      return { args, handleToggle, SelectButtonLightTheme }
    },
    template: '<SelectButton :theme="SelectButtonLightTheme" v-bind="args" @toggle="handleToggle">Выберите воронку</SelectButton>',
  }),
}

export const Dark: Story = {
  render: () => ({
    components: { SelectButton },
    setup() { return { SelectButtonDarkTheme } },
    template: '<SelectButton :theme="SelectButtonDarkTheme">Выберите воронку</SelectButton>',
  }),
}
