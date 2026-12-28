import { amoNativeColors } from '@storybook-utils/utils/a11y'
import type { Meta, StoryObj } from '@storybook/vue3'
import { ref } from 'vue'
import { CanvasCentered } from '@storybook-utils/constants'
import Callout from '../Callout.vue'
import Text from '@/components/Text/Text.vue'
import Button from '@/components/Button/Button.vue'
import { ButtonPrimaryTheme } from '@/components/Button/Button.themes'
import { TextPrimaryTheme } from '@/components/Text/Text.themes'
import {
  CalloutErrorTheme,
  CalloutInfoTheme,
  CalloutSuccessTheme,
  CalloutWarningTheme,
} from '../Callout.themes'

const themeMap = {
  CalloutErrorTheme,
  CalloutInfoTheme,
  CalloutSuccessTheme,
  CalloutWarningTheme,
}

const USAGE = `
import { Text, TextPrimaryTheme } from '@flysk-tech/amocrm-kommo-vue-ui-kit/Text'
import { Callout, CalloutErrorTheme } from '@flysk-tech/amocrm-kommo-vue-ui-kit/Callout'

<template>
  <Callout :theme="CalloutErrorTheme">
    <Text :theme="TextPrimaryTheme" size="l">
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus ipsam
      ducimus inventore minima optio error unde incidunt atque. Minima,
      maxime?
    </Text>
  </Callout>
</template>
`

const ACTION_USAGE = `
import { Button, ButtonPrimaryTheme } from '@flysk-tech/amocrm-kommo-vue-ui-kit/Button'
import { Text, TextPrimaryTheme } from '@flysk-tech/amocrm-kommo-vue-ui-kit/Text'
import { Callout, CalloutWarningTheme } from '@flysk-tech/amocrm-kommo-vue-ui-kit/Callout'

<template>
  <Callout :theme="CalloutWarningTheme">
    <Text :theme="TextPrimaryTheme" size="m">
      Lorem ipsum dolor sit amet consectetur adipisicing elit.
    </Text>
    <template #action>
      <Button :theme="ButtonPrimaryTheme">Action</Button>
    </template>
  </Callout>
</template>
`

/**
 * Плашка с важным сообщением. Вид и иконку задаёт тема: `CalloutInfoTheme`, `CalloutSuccessTheme`,
 * `CalloutWarningTheme` или `CalloutErrorTheme`. Иконку убирает `:isIconAvailable="false"`,
 * кнопку рядом с текстом кладут в слот `action`,
 * крестик включает `isClosable`, по нажатию приходит событие `close`.
 *
 * Импорт: `import { Callout, CalloutInfoTheme } from '@flysk-tech/amocrm-kommo-vue-ui-kit'`
 */
const meta = {
  title: 'Components/Callout',
  parameters: {
    ...CanvasCentered,
    docs: {
      source: { code: USAGE, language: 'html' },
    },
  },
  component: Callout,
  argTypes: {
    theme: { control: 'select', options: Object.keys(themeMap), mapping: themeMap },
  },
} satisfies Meta<typeof Callout>

export default meta

type Story = StoryObj

export const Default: Story = {
  render: (args) => ({
    components: { Callout, Text },
    setup() { return { args, CalloutInfoTheme, TextPrimaryTheme } },
    template: `
      <Callout :theme="CalloutInfoTheme" v-bind="args">
        <Text :theme="TextPrimaryTheme" size="l">Расшифровка появится через несколько минут.</Text>
      </Callout>
    `,
  }),
}

export const CalloutError: Story = {
  tags: ['!dev'],
  render: () => ({
    components: { Callout, Text },
    setup() { return { CalloutErrorTheme, TextPrimaryTheme } },
    template: `
      <Callout :theme="CalloutErrorTheme">
        <Text :theme="TextPrimaryTheme" size="l">Не удалось сохранить настройки.</Text>
      </Callout>
    `,
  }),
}

export const CalloutInfo: Story = {
  tags: ['!dev'],
  render: () => ({
    components: { Callout, Text },
    setup() { return { CalloutInfoTheme, TextPrimaryTheme } },
    template: `
      <Callout :theme="CalloutInfoTheme">
        <Text :theme="TextPrimaryTheme" size="l">Расшифровка появится через несколько минут.</Text>
      </Callout>
    `,
  }),
}

export const CalloutSuccess: Story = {
  tags: ['!dev'],
  render: () => ({
    components: { Callout, Text },
    setup() { return { CalloutSuccessTheme, TextPrimaryTheme } },
    template: `
      <Callout :theme="CalloutSuccessTheme">
        <Text :theme="TextPrimaryTheme" size="l">Настройки сохранены.</Text>
      </Callout>
    `,
  }),
}

export const CalloutWarning: Story = {
  tags: ['!dev'],
  render: () => ({
    components: { Callout, Text },
    setup() { return { CalloutWarningTheme, TextPrimaryTheme } },
    template: `
      <Callout :theme="CalloutWarningTheme">
        <Text :theme="TextPrimaryTheme" size="l">Пробный период заканчивается завтра.</Text>
      </Callout>
    `,
  }),
}

export const WithAction: Story = {
  parameters: {
    a11y: amoNativeColors, docs: { source: { code: ACTION_USAGE, language: 'html' } } },
  render: () => ({
    components: { Callout, Text, Button },
    setup() {
      return { CalloutWarningTheme, TextPrimaryTheme, ButtonPrimaryTheme }
    },
    template: `
      <div style="display: grid; gap: 12px; width: 520px; max-width: 100%">
        <Callout :theme="CalloutWarningTheme">
          <Text :theme="TextPrimaryTheme" size="m">Пробный период заканчивается завтра.</Text>
          <template #action>
            <Button :theme="ButtonPrimaryTheme">Оплатить</Button>
          </template>
        </Callout>
      </div>
    `,
  }),
}

const CLOSABLE_USAGE = `
import { ref } from 'vue'
import { Text, TextPrimaryTheme } from '@flysk-tech/amocrm-kommo-vue-ui-kit/Text'
import { Callout, CalloutInfoTheme } from '@flysk-tech/amocrm-kommo-vue-ui-kit/Callout'

const isVisible = ref(true)

<template>
  <Callout v-if="isVisible" :theme="CalloutInfoTheme" isClosable @close="isVisible = false">
    <Text :theme="TextPrimaryTheme" size="m">Lorem ipsum dolor sit amet.</Text>
  </Callout>
</template>
`

export const Closable: Story = {
  parameters: { docs: { source: { code: CLOSABLE_USAGE, language: 'html' } } },
  render: () => ({
    components: { Callout, Text },
    setup() {
      const isVisible = ref(true)

      return { isVisible, CalloutInfoTheme, TextPrimaryTheme }
    },
    template: `
      <div style="width: 520px; max-width: 100%">
        <Callout v-if="isVisible" :theme="CalloutInfoTheme" isClosable @close="isVisible = false">
          <Text :theme="TextPrimaryTheme" size="m">Расшифровка появится через несколько минут.</Text>
        </Callout>
      </div>
    `,
  }),
}
