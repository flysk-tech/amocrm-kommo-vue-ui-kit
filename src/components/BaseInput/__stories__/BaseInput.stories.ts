import type { Meta, StoryObj } from '@storybook/vue3'

import BaseInput from '../BaseInput.vue'

/**
 * Нативный `<input>` почти без оформления, на нём построены `Input` и `InlineInput`.
 * Берите его только для своего поля ввода, в формах удобнее `Input`.
 * Атрибуты и события (`value`, `placeholder`, `@input`) передаются на `<input>`.
 *
 * Импорт: `import { BaseInput } from '@flysk-tech/amocrm-kommo-vue-ui-kit'`
 */
const meta = {
  title: 'Components/BaseInput',
  component: BaseInput,
} satisfies Meta<typeof BaseInput>

export default meta

type Story = StoryObj

export const Default: Story = {
  render: (args) => ({
    components: { BaseInput },
    setup() { return { args } },
    template: '<BaseInput v-bind="args" placeholder="Название сделки" />',
  }),
}

export const Disabled: Story = {
  render: () => ({
    components: { BaseInput },
    template: '<BaseInput :isDisabled="true" value="Отключенное поле" aria-label="Название сделки" />',
  }),
}
