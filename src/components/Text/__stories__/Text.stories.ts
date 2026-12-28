import type { Meta, StoryObj } from '@storybook/vue3'
import Text from '../Text.vue'
import {
  TextPrimaryTheme,
  TextSecondaryDarkTheme,
  TextSecondaryLightTheme,
  TextErrorTheme,
  TextInheritColorTheme,
  type TextTheme
} from '../Text.themes'
import type { TextSizes } from '../Text.types'

const sizes: TextSizes[] = ['s', 'm', 'ms', 'l', 'xl']

const themeMap: Record<string, TextTheme> = {
  TextPrimaryTheme,
  TextSecondaryDarkTheme,
  TextSecondaryLightTheme,
  TextErrorTheme,
  TextInheritColorTheme,
}

const USAGE = `import { Text, TextPrimaryTheme } from '@flysk-tech/amocrm-kommo-vue-ui-kit'

function App() {
  return (
    <Text size="l" :theme="TextPrimaryTheme">
      Обычный текст
    </Text>
  )
}`

/**
 * Текст с размером из набора `s`, `m`, `ms`, `l`, `xl` (`size` обязателен). Цвет задаёт тема:
 * `TextPrimaryTheme`, `TextSecondaryLightTheme`, `TextSecondaryDarkTheme`, `TextErrorTheme`
 * или `TextInheritColorTheme` (цвет родителя). `as` меняет тег, по умолчанию `span`.
 * `isEllipsis` обрезает одну строку многоточием, `maxRows` ограничивает число строк.
 *
 * Импорт: `import { Text, TextPrimaryTheme } from '@flysk-tech/amocrm-kommo-vue-ui-kit'`
 */
const meta: Meta<typeof Text> = {
  title: 'Typography/Text',
  component: Text,
  parameters: {
    docs: {
      source: {
        code: USAGE,
        language: 'vue',
      },
    },
  },
  argTypes: {
    size: {
      control: 'select',
      options: sizes,
    },
    theme: {
      control: 'select',
      options: Object.keys(themeMap),
      mapping: themeMap,
    },
    isEllipsis: {
      control: 'boolean',
    },
    maxRows: {
      control: { type: 'number', min: 1, max: 10 },
    },
  },
  args: {
    size: 'l',
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => ({
    components: { Text },
    setup() {
      return { args, TextPrimaryTheme }
    },
    template: '<Text :theme="TextPrimaryTheme" v-bind="args">Обычный текст</Text>',
  }),
}

export const Sizes: Story = {
  render: (args) => ({
    components: { Text },
    setup() {
      const sizes = ['s', 'm', 'ms', 'l', 'xl']

      return { args, sizes, TextPrimaryTheme }
    },
    template: `
      <div style="display: flex; flex-direction: column; gap: 8px;">
        <Text
          v-for="size in sizes"
          :key="size"
          :theme="TextPrimaryTheme"
          v-bind="args"
          :size="size"
        >
          Размер {{ size }}: Обычный текст
        </Text>
      </div>
    `,
  }),
  parameters: {
    controls: {
      exclude: ['size'],
    },
  },
}

export const Ellipsis: Story = {
  args: {
    isEllipsis: true,
    style: {
      width: '150px',
    },
  },
  render: (args) => ({
    components: { Text },
    setup() {
      return { args, TextPrimaryTheme }
    },
    template: '<Text :theme="TextPrimaryTheme" v-bind="args">Очень длинный текст, который будет обрезан многоточием при переполнении контейнера.</Text>',
  }),
}

export const MultiLine: Story = {
  args: {
    maxRows: 3,
    style: {
      width: '200px',
    },
  },
  render: (args) => ({
    components: { Text },
    setup() {
      return { args, TextPrimaryTheme }
    },
    template: `
      <Text :theme="TextPrimaryTheme" v-bind="args">
        Длинный текст, который будет отображаться в несколько строк.
        Текст будет обрезан после указанного количества строк с помощью CSS line-clamp.
        Этот текст достаточно длинный, чтобы продемонстрировать работу многострочного обрезания.
      </Text>
    `,
  }),
}

export const TextPrimary: Story = {
  tags: ['!dev'],
  render: () => ({
    components: { Text },
    setup() {
      return { TextPrimaryTheme }
    },
    template: '<Text :theme="TextPrimaryTheme" size="l">Обычный текст</Text>',
  }),
}

export const TextSecondaryDark: Story = {
  tags: ['!dev'],
  render: () => ({
    components: { Text },
    setup() {
      return { TextSecondaryDarkTheme }
    },
    template: '<Text :theme="TextSecondaryDarkTheme" size="l">Обычный текст</Text>',
  }),
}

export const TextSecondaryLight: Story = {
  tags: ['!dev'],
  render: () => ({
    components: { Text },
    setup() {
      return { TextSecondaryLightTheme }
    },
    template: '<Text :theme="TextSecondaryLightTheme" size="l">Обычный текст</Text>',
  }),
}

export const TextError: Story = {
  tags: ['!dev'],
  render: () => ({
    components: { Text },
    setup() {
      return { TextErrorTheme }
    },
    template: '<Text :theme="TextErrorTheme" size="l">Обычный текст</Text>',
  }),
}

export const AsTag: Story = {
  render: () => ({
    components: { Text },
    setup() {
      return { TextInheritColorTheme }
    },
    template: `
      <div style="color: var(--crm-ui-kit-palette-link-primary);">
        <Text as="p" :theme="TextInheritColorTheme" size="l">Абзац в цвете родителя.</Text>
      </div>
    `,
  }),
  parameters: {
    docs: { description: { story: 'Тег `p` и цвет родителя.' } },
  },
}

export const TextInheritColor: Story = {
  tags: ['!dev'],
  render: () => ({
    components: { Text },
    setup() {
      return { TextInheritColorTheme }
    },
    template: '<Text :theme="TextInheritColorTheme" size="l">Обычный текст</Text>',
  }),
}
