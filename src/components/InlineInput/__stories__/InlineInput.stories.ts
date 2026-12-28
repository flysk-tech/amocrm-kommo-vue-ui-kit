import type { Meta, StoryObj } from '@storybook/vue3'
import { ref } from 'vue'

import InlineInput from '../InlineInput.vue'
import {
  InlineInputPrimaryTheme,
  InlineInputPrimaryFocusedTheme,
  type InlineInputTheme,
} from '../InlineInput.themes'

const FixedWidthInlineInputPrimaryTheme: InlineInputTheme = {
  ...InlineInputPrimaryTheme,
  '--crm-ui-kit-inline-input-width': '300px',
}

const FixedWidthInlineInputPrimaryFocusedTheme: InlineInputTheme = {
  ...InlineInputPrimaryFocusedTheme,
  '--crm-ui-kit-inline-input-width': '300px',
}

const themeMap = {
  InlineInputPrimaryTheme: FixedWidthInlineInputPrimaryTheme,
  InlineInputPrimaryFocusedTheme: FixedWidthInlineInputPrimaryFocusedTheme,
}

/**
 * Поле для правки значения прямо на месте, например заголовка. `v-model` хранит текст.
 * Тема: `InlineInputPrimaryTheme` (без рамки) или `InlineInputPrimaryFocusedTheme` (с рамкой).
 * `after` выводит текст справа, `isInvalid` и `invalidDescription` показывают ошибку.
 *
 * Импорт: `import { InlineInput, InlineInputPrimaryTheme } from '@flysk-tech/amocrm-kommo-vue-ui-kit'`
 */
const meta = {
  title: 'Components/InlineInput',
  component: InlineInput,
  argTypes: {
    theme: {
      control: 'select',
      options: Object.keys(themeMap),
      mapping: themeMap,
      description: 'Тема оформления'
    },
    isInvalid: {
      control: 'boolean',
      description: 'Отображать ошибку'
    },
    isDisabled: {
      control: 'boolean',
      description: 'Отключить поле'
    },
    invalidDescription: {
      control: 'text',
      description: 'Текст описания ошибки'
    },
  }
} satisfies Meta<typeof InlineInput>

export default meta

type Story = StoryObj

export const Default: Story = {
  render: (args) => ({
    components: { InlineInput },
    setup() {
      const text = ref('')
      return { args, text, InlineInputPrimaryTheme }
    },
    template: `
      <InlineInput :theme="InlineInputPrimaryTheme" v-bind="args" v-model="text" placeholder="Placeholder" />
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Базовый пример InlineInput.'
      }
    }
  }
}

export const States: Story = {
  render: (args) => ({
    components: { InlineInput },
    setup() {
      return { args, InlineInputPrimaryTheme }
    },
    template: `
      <div style="width: 100%; display: flex; flex-direction: column; gap: 10px;">
        <InlineInput :theme="InlineInputPrimaryTheme" v-bind="args" placeholder="Idle" />
        <InlineInput
          :theme="InlineInputPrimaryTheme"
          v-bind="args"
          :isInvalid="true"
          invalidDescription="Обязательное поле"
          placeholder="isInvalid"
        />
        <InlineInput :theme="InlineInputPrimaryTheme" v-bind="args" :isDisabled="true" placeholder="isDisabled" />
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Различные состояния InlineInput: обычное, ошибка, отключено.'
      }
    }
  }
}

export const Invalid: Story = {
  args: {
    isInvalid: true,
    invalidDescription: 'Обязательное поле',
  },
  render: (args) => ({
    components: { InlineInput },
    setup() {
      const text = ref('')
      return { args, text, InlineInputPrimaryTheme }
    },
    template: `
      <InlineInput :theme="InlineInputPrimaryTheme" v-bind="args" v-model="text" placeholder="Placeholder" />
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'InlineInput с ошибкой и описанием.'
      }
    }
  }
}
