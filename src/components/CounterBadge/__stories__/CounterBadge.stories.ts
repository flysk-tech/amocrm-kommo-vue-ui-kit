import type { Meta, StoryObj } from '@storybook/vue3'

import CounterBadge from '../CounterBadge.vue'
import { CounterBadgePrimaryTheme } from '../CounterBadge.themes'

/**
 * Счётчик с числом, например непрочитанных сообщений. Для одной цифры он круглый, для длинных значений растягивается.
 *
 * Импорт: `import { CounterBadge, CounterBadgePrimaryTheme } from '@flysk-tech/amocrm-kommo-vue-ui-kit'`
 */
const meta = {
  title: 'Components/CounterBadge',
  component: CounterBadge,
  argTypes: {
    theme: { control: 'object', description: 'Объект с CSS переменными темы' },
  },
} satisfies Meta<typeof CounterBadge>

export default meta

type Story = StoryObj

export const Default: Story = {
  render: () => ({
    components: { CounterBadge },
    setup() { return { CounterBadgePrimaryTheme } },
    template: '<CounterBadge :theme="CounterBadgePrimaryTheme">3</CounterBadge>',
  }),
}

export const LargeValue: Story = {
  render: () => ({
    components: { CounterBadge },
    setup() { return { CounterBadgePrimaryTheme } },
    template: '<CounterBadge :theme="CounterBadgePrimaryTheme">99+</CounterBadge>',
  }),
  parameters: {
    docs: { description: { story: 'Ограничение вроде «99+» задаёт родитель.' } },
  },
}
