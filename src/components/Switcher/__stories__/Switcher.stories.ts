import type { Meta, StoryObj } from '@storybook/vue3'
import { ref } from 'vue'

import Switcher from '../Switcher.vue'
import Label from '@/components/Label/Label.vue'
import { LabelTheme } from '@/components/Label/Label.themes'
import { SwitcherPrimaryTheme } from '../Switcher.themes'

/**
 * Переключатель «вкл/выкл», подпись даёт обёртка `Label`. Состояние связывают через `v-model`.
 * Можно также передать `isChecked` и обновлять его в `@change` или задать `isDefaultChecked`
 * и оставить хранение самому полю.
 *
 * Импорт: `import { Switcher, SwitcherPrimaryTheme, Label, LabelTheme } from '@flysk-tech/amocrm-kommo-vue-ui-kit'`
 */
const meta = {
  title: 'Components/Switcher',
  component: Switcher,
  argTypes: {
    theme: { control: 'object' },
  },
} satisfies Meta<typeof Switcher>

export default meta

type Story = StoryObj

export const Default: Story = {
  render: (args) => ({
    components: { Switcher, Label },
    setup() {
      const checked = ref(false)
      const onChange = (e: Event) => { checked.value = (e.target as HTMLInputElement).checked }

      return { args, checked, onChange, LabelTheme, SwitcherPrimaryTheme }
    },
    template: `
      <Label :theme="LabelTheme" textPlacement="right" :isCentered="true" text="Нажми на меня">
        <Switcher :theme="SwitcherPrimaryTheme" v-bind="args" :isChecked="checked" @change="onChange" />
      </Label>
    `,
  }),
}

export const VModel: Story = {
  render: (args) => ({
    components: { Switcher, Label },
    setup() {
      const checked = ref(true)

      return { args, checked, LabelTheme, SwitcherPrimaryTheme }
    },
    template: `
      <Label :theme="LabelTheme" textPlacement="right" :isCentered="true" :text="checked ? 'Включено' : 'Выключено'">
        <Switcher :theme="SwitcherPrimaryTheme" v-bind="args" v-model="checked" />
      </Label>
    `,
  }),
  parameters: {
    docs: { description: { story: 'Состояние связано через `v-model`.' } },
  },
}

export const Uncontrolled: Story = {
  render: (args) => ({
    components: { Switcher, Label },
    setup() { return { args, LabelTheme, SwitcherPrimaryTheme } },
    template: `
      <Label :theme="LabelTheme" textPlacement="right" :isCentered="true" text="Нажми на меня">
        <Switcher :theme="SwitcherPrimaryTheme" v-bind="args" :isDefaultChecked="true" />
      </Label>
    `,
  }),
}

export const States: Story = {
  render: () => ({
    components: { Switcher, Label },
    setup() { return { LabelTheme, SwitcherPrimaryTheme } },
    template: `
      <div style="display: flex; flex-direction: column; gap: 12px;">
        <Label :theme="LabelTheme" textPlacement="right" :isCentered="true" text="Отключен">
          <Switcher :theme="SwitcherPrimaryTheme" :isDisabled="true" />
        </Label>
        <Label :theme="LabelTheme" textPlacement="right" :isCentered="true" text="Выбран">
          <Switcher :theme="SwitcherPrimaryTheme" :isDefaultChecked="true" />
        </Label>
      </div>
    `,
  }),
}

export const CustomTheme: Story = {
  render: () => ({
    components: { Switcher, Label },
    setup() {
      const largeTheme = {
        ...SwitcherPrimaryTheme,
        '--crm-ui-kit-switcher-circle-size': '30px',
        '--crm-ui-kit-switcher-line-width': '17px',
        '--crm-ui-kit-switcher-border-width': '2px',
      }

      return { largeTheme, LabelTheme }
    },
    template: `
      <Label :theme="LabelTheme" textPlacement="right" :isCentered="true" text="Крупный">
        <Switcher :theme="largeTheme" />
      </Label>
    `,
  }),
  parameters: {
    docs: { description: { story: 'Размеры и цвета меняются копией темы.' } },
  },
}
