import type { Meta, StoryObj } from '@storybook/vue3'
import { ref } from 'vue'

import TextArea from '../TextArea.vue'
import { TextareaLightTheme, TextareaDarkTheme } from '../TextArea.themes'

const themeMap = {
  TextareaLightTheme,
  TextareaDarkTheme,
}

/**
 * Многострочное поле с `v-model`. Тема: `TextareaLightTheme` или `TextareaDarkTheme`.
 * `rows` задаёт начальную высоту в строках (по умолчанию 2),
 * `placeholder` и другие атрибуты уходят на тег `<textarea>`. `isAutosized` подгоняет высоту
 * при изменении текста, `maxHeight` ограничивает её. Ошибку показывают `isInvalid` и `invalidDescription`.
 *
 * Импорт: `import { TextArea, TextareaLightTheme } from '@flysk-tech/amocrm-kommo-vue-ui-kit'`
 */
const meta = {
  title: 'Components/TextArea',
  component: TextArea,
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
    isAutosized: {
      control: 'boolean',
      description: 'Автоматическое изменение высоты'
    },
    invalidDescription: {
      control: 'text',
      description: 'Текст описания ошибки'
    },
    rows: {
      control: 'number',
      description: 'Начальная высота в строках'
    },
    maxHeight: {
      control: 'number',
      description: 'Максимальная высота при isAutosized'
    },
  }
} satisfies Meta<typeof TextArea>

export default meta

type Story = StoryObj

export const Default: Story = {
  render: (args) => ({
    components: { TextArea },
    setup() {
      const text = ref('')
      return { args, text, TextareaLightTheme }
    },
    template: `
      <TextArea :theme="TextareaLightTheme" v-bind="args" v-model="text" placeholder="TextArea" :rows="2" />
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Базовый пример TextArea.'
      }
    }
  }
}

export const States: Story = {
  render: (args) => ({
    components: { TextArea },
    setup() {
      return { args, TextareaLightTheme }
    },
    template: `
      <div style="width: 100%; display: flex; flex-direction: column; gap: 10px;">
        <TextArea :theme="TextareaLightTheme" v-bind="args" placeholder="Idle" :rows="2" />
        <TextArea
          :theme="TextareaLightTheme"
          v-bind="args"
          :isInvalid="true"
          invalidDescription="Обязательное поле"
          placeholder="isInvalid"
          :rows="2"
        />
        <TextArea :theme="TextareaLightTheme" v-bind="args" :isDisabled="true" placeholder="isDisabled" :rows="2" />
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Различные состояния TextArea: обычное, ошибка, отключено.'
      }
    }
  }
}

export const Autosize: Story = {
  args: {
    isAutosized: true,
    maxHeight: 500,
  },
  render: (args) => ({
    components: { TextArea },
    setup() {
      const text = ref('')
      return { args, text, TextareaLightTheme }
    },
    template: `
      <TextArea :theme="TextareaLightTheme" v-bind="args" v-model="text" placeholder="TextArea" :rows="2" />
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'TextArea с автоматическим изменением высоты до maxHeight.'
      }
    }
  }
}

export const Rows: Story = {
  render: () => ({
    components: { TextArea },
    setup() {
      return { TextareaLightTheme }
    },
    template: `
      <div style="width: 100%; display: flex; flex-direction: column; gap: 10px;">
        <TextArea :theme="TextareaLightTheme" placeholder="rows = 1" :rows="1" />
        <TextArea :theme="TextareaLightTheme" placeholder="rows = 5" :rows="5" />
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Начальная высота в строках.'
      }
    }
  }
}

export const TextareaLight: Story = {
  tags: ['!autodocs'],
  render: () => ({
    components: { TextArea },
    setup() {
      return { TextareaLightTheme }
    },
    template: '<TextArea :theme="TextareaLightTheme" placeholder="TextArea" :rows="2" />',
  }),
}

export const TextareaDark: Story = {
  tags: ['!autodocs'],
  render: () => ({
    components: { TextArea },
    setup() {
      return { TextareaDarkTheme }
    },
    template: '<TextArea :theme="TextareaDarkTheme" placeholder="TextArea" :rows="2" />',
  }),
}
