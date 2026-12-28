import type { Meta, StoryObj } from '@storybook/vue3'

import { ref } from 'vue'
import Button from '../Button.vue'
import { ButtonNeutralTheme, ButtonPrimaryTheme, ButtonSecondaryTheme } from '../Button.themes'

/**
 * Кнопка. Тема обязательна:
 * `ButtonPrimaryTheme` для главного действия, `ButtonNeutralTheme` и `ButtonSecondaryTheme` для остальных.
 * Умеет показывать загрузку и блокировку. Успех и ошибку запускают методы `showSuccessfulState()`
 * и `showInvalidAnimation()` через `ref`.
 *
 * Импорт: `import { Button, ButtonPrimaryTheme } from '@flysk-tech/amocrm-kommo-vue-ui-kit'`
 */
const meta = {
  title: 'Components/Button',
  component: Button,
  argTypes: {
    theme: { control: 'object', description: 'Объект с CSS переменными темы' },
    isLoading: { control: 'boolean', description: 'Показать состояние загрузки' },
    isDisabled: { control: 'boolean', description: 'Отключить кнопку' },
    type: { control: 'select', options: ['button', 'submit', 'reset'], description: 'HTML тип кнопки' },
    successfulStateText: { control: 'text', description: 'Текст для состояния успеха' },
  },
} satisfies Meta<typeof Button>

export default meta

type Story = StoryObj

export const Default: Story = {
  render: (args) => ({
    components: { Button },
    setup() { return { args, ButtonPrimaryTheme } },
    template: '<Button :theme="ButtonPrimaryTheme" v-bind="args">Перейти в Dashboard</Button>',
  }),
  parameters: {
    docs: { description: { story: 'Основная кнопка.' } },
  },
}

export const Loading: Story = {
  tags: ['!autodocs'],
  args: { isLoading: true },
  render: (args) => ({
    components: { Button },
    setup() { return { args, ButtonPrimaryTheme } },
    template: '<Button :theme="ButtonPrimaryTheme" v-bind="args">Загрузка...</Button>',
  }),
  parameters: {
    docs: { description: { story: 'Во время загрузки вместо названия крутится спиннер.' } },
  },
}

export const Disabled: Story = {
  tags: ['!autodocs'],
  args: { isDisabled: true },
  render: (args) => ({
    components: { Button },
    setup() { return { args, ButtonPrimaryTheme } },
    template: '<Button :theme="ButtonPrimaryTheme" v-bind="args">Отключенная кнопка</Button>',
  }),
  parameters: {
    docs: { description: { story: 'Отключенная кнопка не реагирует на клики.' } },
  },
}

export const Primary: Story = {
  tags: ['!autodocs'],
  render: () => ({
    components: { Button },
    setup() { return { ButtonPrimaryTheme } },
    template: '<Button :theme="ButtonPrimaryTheme">Primary кнопка</Button>',
  }),
}

export const Neutral: Story = {
  tags: ['!autodocs'],
  render: () => ({
    components: { Button },
    setup() { return { ButtonNeutralTheme } },
    template: '<Button :theme="ButtonNeutralTheme">Neutral кнопка</Button>',
  }),
}

export const Secondary: Story = {
  tags: ['!autodocs'],
  render: () => ({
    components: { Button },
    setup() { return { ButtonSecondaryTheme } },
    template: '<Button :theme="ButtonSecondaryTheme">Secondary кнопка</Button>',
  }),
}

export const StableSize: Story = {
  tags: ['!autodocs'],
  render: () => ({
    components: { Button },
    setup() { return { ButtonPrimaryTheme } },
    template: `
      <div style="display: flex; gap: 16px;">
        <Button :theme="ButtonPrimaryTheme">Сохранить изменения</Button>
        <Button :theme="ButtonPrimaryTheme" isLoading>Сохранить изменения</Button>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Кнопка не меняет размер в состояниях загрузки и успеха. Если текст успеха длиннее названия кнопки, она расширится под него.',
      },
    },
  },
}

export const WithAnimations: Story = {
  tags: ['!autodocs'],
  render: () => ({
    components: { Button },
    setup() {
      const successButtonRef = ref()
      const errorButtonRef = ref()

      const handleSuccessClick = () => successButtonRef.value?.showSuccessfulState()
      const handleErrorClick = () => errorButtonRef.value?.showInvalidAnimation()

      return { ButtonPrimaryTheme, successButtonRef, errorButtonRef, handleSuccessClick, handleErrorClick }
    },
    template: `
      <div style="display: flex; gap: 16px; align-items: flex-start;">
        <Button ref="successButtonRef" :theme="ButtonPrimaryTheme" successfulStateText="Сохранено!" @click="handleSuccessClick">
          Показать успех
        </Button>
        <Button ref="errorButtonRef" :theme="ButtonPrimaryTheme" @click="handleErrorClick">
          Показать ошибку
        </Button>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Левая кнопка после клика показывает успех с текстом «Сохранено!», правая трясётся, как при ошибке.',
      },
    },
  },
}
