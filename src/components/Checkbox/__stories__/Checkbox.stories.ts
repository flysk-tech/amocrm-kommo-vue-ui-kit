import type { Meta, StoryObj } from '@storybook/vue3'
import { ref } from 'vue'

import Checkbox from '../Checkbox.vue'
import Label from '@/components/Label/Label.vue'
import {
  CheckboxLightTheme,
  CheckboxSmallLightTheme,
  CheckboxDarkTheme,
  CheckboxSmallDarkTheme,
  CheckboxLabelTheme,
} from '../Checkbox.themes'

const themeMap = {
  CheckboxLightTheme,
  CheckboxSmallLightTheme,
  CheckboxDarkTheme,
  CheckboxSmallDarkTheme,
}

/**
 * Флажок без подписи, подпись даёт обёртка `Label`. Состояние связывают через `v-model`.
 * Можно также передать `isChecked` и обновлять его в `@change` или задать `isDefaultChecked`
 * и оставить хранение самому полю.
 *
 * Импорт: `import { Checkbox, CheckboxLightTheme, Label, CheckboxLabelTheme } from '@flysk-tech/amocrm-kommo-vue-ui-kit'`
 */
const meta = {
  title: 'Components/Checkbox',
  component: Checkbox,
  argTypes: {
    theme: { control: 'select', options: Object.keys(themeMap), mapping: themeMap },
    checkedStyle: { control: 'select', options: ['mark', 'indeterminate'] },
    isInvalid: { control: 'boolean' },
  },
} satisfies Meta<typeof Checkbox>

export default meta

type Story = StoryObj

export const Default: Story = {
  render: (args) => ({
    components: { Checkbox, Label },
    setup() {
      const checked = ref(true)
      const onChange = (e: Event) => { checked.value = (e.target as HTMLInputElement).checked }

      return { args, checked, onChange, CheckboxLightTheme, CheckboxLabelTheme }
    },
    template: `
      <Label :theme="CheckboxLabelTheme" textPlacement="right" :isCentered="true" text="Нажми на меня">
        <Checkbox :theme="CheckboxLightTheme" v-bind="args" :isChecked="checked" @change="onChange" />
      </Label>
    `,
  }),
}

export const VModel: Story = {
  render: (args) => ({
    components: { Checkbox, Label },
    setup() {
      const checked = ref(true)

      return { args, checked, CheckboxLabelTheme, CheckboxLightTheme }
    },
    template: `
      <Label :theme="CheckboxLabelTheme" textPlacement="right" :isCentered="true" :text="checked ? 'Включено' : 'Выключено'">
        <Checkbox :theme="CheckboxLightTheme" v-bind="args" v-model="checked" />
      </Label>
    `,
  }),
  parameters: {
    docs: { description: { story: 'Состояние связано через `v-model`.' } },
  },
}

export const Uncontrolled: Story = {
  render: (args) => ({
    components: { Checkbox, Label },
    setup() { return { args, CheckboxLightTheme, CheckboxLabelTheme } },
    template: `
      <Label :theme="CheckboxLabelTheme" textPlacement="right" :isCentered="true" text="Нажми на меня">
        <Checkbox :theme="CheckboxLightTheme" v-bind="args" :isDefaultChecked="true" />
      </Label>
    `,
  }),
}

export const CheckedStyles: Story = {
  render: () => ({
    components: { Checkbox, Label },
    setup() { return { CheckboxLightTheme, CheckboxLabelTheme } },
    template: `
      <div style="display: flex; flex-direction: column; gap: 12px;">
        <Label :theme="CheckboxLabelTheme" textPlacement="right" :isCentered="true" text="Отмечен">
          <Checkbox :theme="CheckboxLightTheme" checkedStyle="mark" :isDefaultChecked="true" />
        </Label>
        <Label :theme="CheckboxLabelTheme" textPlacement="right" :isCentered="true" text="Отмечена часть">
          <Checkbox :theme="CheckboxLightTheme" checkedStyle="indeterminate" :isDefaultChecked="true" />
        </Label>
      </div>
    `,
  }),
}

export const States: Story = {
  render: () => ({
    components: { Checkbox, Label },
    setup() { return { CheckboxLightTheme, CheckboxLabelTheme } },
    template: `
      <div style="display: flex; flex-direction: column; gap: 12px;">
        <Label :theme="CheckboxLabelTheme" textPlacement="right" :isCentered="true" text="Отключен">
          <Checkbox :theme="CheckboxLightTheme" :isDisabled="true" />
        </Label>
        <Label :theme="CheckboxLabelTheme" textPlacement="right" :isCentered="true" text="Ошибка">
          <Checkbox :theme="CheckboxLightTheme" :isInvalid="true" />
        </Label>
        <Label :theme="CheckboxLabelTheme" textPlacement="right" :isCentered="true" text="Выбран">
          <Checkbox :theme="CheckboxLightTheme" :isDefaultChecked="true" />
        </Label>
      </div>
    `,
  }),
}

export const CheckboxLight: Story = {
  tags: ['!autodocs'],
  render: () => ({
    components: { Checkbox, Label },
    setup() { return { CheckboxLightTheme, CheckboxLabelTheme } },
    template: `
      <Label :theme="CheckboxLabelTheme" textPlacement="right" :isCentered="true" text="Нажми на меня">
        <Checkbox :theme="CheckboxLightTheme" />
      </Label>
    `,
  }),
}

export const CheckboxDark: Story = {
  tags: ['!autodocs'],
  render: () => ({
    components: { Checkbox, Label },
    setup() { return { CheckboxDarkTheme, CheckboxLabelTheme } },
    template: `
      <Label :theme="CheckboxLabelTheme" textPlacement="right" :isCentered="true" text="Нажми на меня">
        <Checkbox :theme="CheckboxDarkTheme" />
      </Label>
    `,
  }),
}

export const CheckboxSmallLight: Story = {
  tags: ['!autodocs'],
  render: () => ({
    components: { Checkbox, Label },
    setup() { return { CheckboxSmallLightTheme, CheckboxLabelTheme } },
    template: `
      <Label :theme="CheckboxLabelTheme" textPlacement="right" :isCentered="true" text="Нажми на меня">
        <Checkbox :theme="CheckboxSmallLightTheme" :isDefaultChecked="true" />
      </Label>
    `,
  }),
}

export const CheckboxSmallDark: Story = {
  tags: ['!autodocs'],
  render: () => ({
    components: { Checkbox, Label },
    setup() { return { CheckboxSmallDarkTheme, CheckboxLabelTheme } },
    template: `
      <Label :theme="CheckboxLabelTheme" textPlacement="right" :isCentered="true" text="Нажми на меня">
        <Checkbox :theme="CheckboxSmallDarkTheme" :isDefaultChecked="true" />
      </Label>
    `,
  }),
}
