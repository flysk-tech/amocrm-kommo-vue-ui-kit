import type { Meta, StoryObj } from '@storybook/vue3'

import ContentBlock from '../ContentBlock.vue'
import Text from '@/components/Text/Text.vue'
import { TextPrimaryTheme } from '@/components/Text/Text.themes'
import {
  ContentBlockTheme,
  ContentBlockPrimaryTheme,
  ContentBlockSecondaryTheme,
} from '../ContentBlock.themes'

/**
 * Блок с фоном для карточек и групп настроек. `ContentBlockPrimaryTheme` (она же `ContentBlockTheme`)
 * даёт тень, `ContentBlockSecondaryTheme` рамку. Содержимое кладут в слот по умолчанию.
 *
 * Импорт: `import { ContentBlock, ContentBlockTheme } from '@flysk-tech/amocrm-kommo-vue-ui-kit'`
 */
const meta = {
  title: 'Components/ContentBlock',
  component: ContentBlock,
  argTypes: {
    theme: { control: 'object', description: 'Объект с CSS переменными темы' },
  },
} satisfies Meta<typeof ContentBlock>

export default meta

type Story = StoryObj

export const Default: Story = {
  render: (args) => ({
    components: { ContentBlock, Text },
    setup() { return { args, ContentBlockTheme, TextPrimaryTheme } },
    template: `
      <ContentBlock :theme="ContentBlockTheme" v-bind="args">
        <Text :theme="TextPrimaryTheme" size="l">Настройки расшифровки звонков.</Text>
      </ContentBlock>
    `,
  }),
}

export const Secondary: Story = {
  render: () => ({
    components: { ContentBlock, Text },
    setup() { return { ContentBlockSecondaryTheme, TextPrimaryTheme } },
    template: `
      <ContentBlock :theme="ContentBlockSecondaryTheme">
        <Text :theme="TextPrimaryTheme" size="l">Настройки расшифровки звонков.</Text>
      </ContentBlock>
    `,
  }),
}

export const Primary: Story = {
  tags: ['!dev'],
  render: () => ({
    components: { ContentBlock, Text },
    setup() { return { ContentBlockPrimaryTheme, TextPrimaryTheme } },
    template: `
      <ContentBlock :theme="ContentBlockPrimaryTheme">
        <Text :theme="TextPrimaryTheme" size="l">Настройки расшифровки звонков.</Text>
      </ContentBlock>
    `,
  }),
}
