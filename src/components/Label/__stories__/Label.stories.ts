import type { Meta, StoryObj } from '@storybook/vue3'

import Label from '../Label.vue'
import LabelGroup from '../LabelGroup.vue'
import Text from '@/components/Text/Text.vue'
import TextArea from '@/components/TextArea/TextArea.vue'
import Switcher from '@/components/Switcher/Switcher.vue'
import { TextPrimaryTheme, TextSecondaryLightTheme } from '@/components/Text/Text.themes'
import { TextareaLightTheme } from '@/components/TextArea/TextArea.themes'
import { SwitcherPrimaryTheme } from '@/components/Switcher/Switcher.themes'
import { LabelTheme, LabelGroupTheme } from '../Label.themes'

/**
 * Подпись к элементу формы. Элемент кладут в слот по умолчанию, подпись и пояснение задают пропсами
 * `text`, `description` или одноимёнными слотами. `LabelGroup` расставляет отступы между подписями.
 *
 * Импорт: `import { Label, LabelGroup, LabelTheme, LabelGroupTheme } from '@flysk-tech/amocrm-kommo-vue-ui-kit'`
 */
const meta = {
  title: 'Components/Label',
  component: Label,
  subcomponents: { LabelGroup },
  argTypes: {
    theme: { control: 'object', description: 'Объект с CSS переменными темы' },
    text: { control: 'text', description: 'Текст подписи' },
    description: { control: 'text', description: 'Дополнительное описание' },
    textPlacement: { control: 'select', options: ['top', 'left', 'right'], description: 'Расположение текста' },
    isCentered: { control: 'boolean', description: 'Центрировать содержимое' },
  },
} satisfies Meta<typeof Label>

export default meta

type Story = StoryObj

export const Default: Story = {
  render: (args) => ({
    components: { Label, TextArea },
    setup() { return { args, LabelTheme, TextareaLightTheme } },
    template: `
      <Label :theme="LabelTheme" text="Как могут помочь наши партнеры?" v-bind="args">
        <TextArea :theme="TextareaLightTheme" placeholder="Опишите задачу" />
      </Label>
    `,
  }),
  parameters: {
    docs: { description: { story: 'Подпись над текстовым полем.' } },
  },
}

export const Group: Story = {
  render: () => ({
    components: { Label, LabelGroup, Switcher },
    setup() { return { LabelTheme, LabelGroupTheme, SwitcherPrimaryTheme } },
    template: `
      <LabelGroup :theme="LabelGroupTheme">
        <Label :theme="LabelTheme" textPlacement="right" text="Расскажите о себе">
          <Switcher :theme="SwitcherPrimaryTheme" />
        </Label>
        <Label :theme="LabelTheme" textPlacement="right" text="Предоставьте больше информации">
          <Switcher :theme="SwitcherPrimaryTheme" />
        </Label>
      </LabelGroup>
    `,
  }),
  parameters: {
    docs: { description: { story: 'Группа подписей с переключателями.' } },
  },
}

export const WithDescription: Story = {
  render: () => ({
    components: { Label, Text, Switcher },
    setup() { return { LabelTheme, TextPrimaryTheme, TextSecondaryLightTheme, SwitcherPrimaryTheme } },
    template: `
      <Label :theme="LabelTheme" textPlacement="right">
        <Switcher :theme="SwitcherPrimaryTheme" />
        <template #text>
          <Text size="l" :theme="TextPrimaryTheme">Текст метки</Text>
        </template>
        <template #description>
          <Text size="s" :theme="TextSecondaryLightTheme">Свернуть приложения чата в одну кнопку</Text>
        </template>
      </Label>
    `,
  }),
  parameters: {
    docs: { description: { story: 'Пояснение под подписью, текст справа от переключателя.' } },
  },
}
