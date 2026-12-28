import type { Meta, StoryObj } from '@storybook/vue3'
import { ref } from 'vue'

import RadioGroup from '../RadioGroup.vue'
import RadioGroupItemRoot from '../components/ItemRoot/ItemRoot.vue'
import Radio from '../components/Radio/Radio.vue'
import Label from '@/components/Label/Label.vue'
import { LabelTheme } from '@/components/Label/Label.themes'
import { RadioGroupTheme, RadioGroupItemRootTheme, RadioPrimaryTheme } from '../index'

/**
 * Выбор одного варианта из нескольких. Собирается так: `RadioGroup` (`name`) >
 * `RadioGroupItemRoot` (`value`) > `Label` > `Radio`. Выбранное значение связывают
 * через `v-model`. Можно также передать `value` и обновлять его в `@change` или задать `defaultValue`.
 *
 * Импорт: `import { RadioGroup, RadioGroupItemRoot, Radio, RadioGroupTheme, RadioGroupItemRootTheme, RadioPrimaryTheme } from '@flysk-tech/amocrm-kommo-vue-ui-kit'`
 */
const meta = {
  title: 'Components/RadioGroup',
  component: RadioGroup,
  subcomponents: { RadioGroupItemRoot, Radio },
  args: { name: 'radioGroup' },
  argTypes: {
    theme: { control: 'object', description: 'Тема оформления' },
    name: { control: 'text', description: 'Имя группы радио-кнопок' },
    orientation: { control: 'select', options: ['horizontal', 'vertical'], description: 'Ориентация группы' },
    isDisabled: { control: 'boolean', description: 'Отключить всю группу' },
    modelValue: { control: 'text', description: 'Выбранное значение для `v-model`' },
    value: { control: 'text', description: 'Выбранное значение, которое хранит родитель' },
    defaultValue: { control: 'text', description: 'Значение при первом показе' },
  },
} satisfies Meta<typeof RadioGroup>

export default meta

type Story = StoryObj

export const Default: Story = {
  args: { orientation: 'horizontal' },
  render: (args) => ({
    components: { RadioGroup, RadioGroupItemRoot, Radio, Label },
    setup() {
      const selected = ref('left')
      const handleChange = (value: string) => { selected.value = value }

      return { args, selected, handleChange, RadioGroupTheme, RadioGroupItemRootTheme, RadioPrimaryTheme, LabelTheme }
    },
    template: `
      <RadioGroup :theme="RadioGroupTheme" v-bind="args" :value="selected" @change="handleChange">
        <RadioGroupItemRoot :theme="RadioGroupItemRootTheme" value="left">
          <Label :theme="LabelTheme" textPlacement="right" text="Слева">
            <Radio :theme="RadioPrimaryTheme" />
          </Label>
        </RadioGroupItemRoot>
        <RadioGroupItemRoot :theme="RadioGroupItemRootTheme" value="right">
          <Label :theme="LabelTheme" textPlacement="right" text="Справа">
            <Radio :theme="RadioPrimaryTheme" />
          </Label>
        </RadioGroupItemRoot>
      </RadioGroup>
    `,
  }),
  parameters: {
    docs: { description: { story: 'Выбранное значение хранит родитель.' } },
  },
}

export const VModel: Story = {
  render: (args) => ({
    components: { RadioGroup, RadioGroupItemRoot, Radio, Label },
    setup() {
      const selected = ref('left')

      return { args, selected, RadioGroupTheme, RadioGroupItemRootTheme, RadioPrimaryTheme, LabelTheme }
    },
    template: `
      <RadioGroup :theme="RadioGroupTheme" v-bind="args" v-model="selected">
        <RadioGroupItemRoot :theme="RadioGroupItemRootTheme" value="left">
          <Label :theme="LabelTheme" textPlacement="right" text="Слева">
            <Radio :theme="RadioPrimaryTheme" />
          </Label>
        </RadioGroupItemRoot>
        <RadioGroupItemRoot :theme="RadioGroupItemRootTheme" value="right">
          <Label :theme="LabelTheme" textPlacement="right" text="Справа">
            <Radio :theme="RadioPrimaryTheme" />
          </Label>
        </RadioGroupItemRoot>
      </RadioGroup>
    `,
  }),
  parameters: {
    docs: { description: { story: 'Выбранное значение связано через `v-model`.' } },
  },
}

export const Uncontrolled: Story = {
  render: (args) => ({
    components: { RadioGroup, RadioGroupItemRoot, Radio, Label },
    setup() {
      return { args, RadioGroupTheme, RadioGroupItemRootTheme, RadioPrimaryTheme, LabelTheme }
    },
    template: `
      <RadioGroup :theme="RadioGroupTheme" v-bind="args" defaultValue="left">
        <RadioGroupItemRoot :theme="RadioGroupItemRootTheme" value="left">
          <Label :theme="LabelTheme" textPlacement="right" text="Слева">
            <Radio :theme="RadioPrimaryTheme" />
          </Label>
        </RadioGroupItemRoot>
        <RadioGroupItemRoot :theme="RadioGroupItemRootTheme" value="right">
          <Label :theme="LabelTheme" textPlacement="right" text="Справа">
            <Radio :theme="RadioPrimaryTheme" />
          </Label>
        </RadioGroupItemRoot>
      </RadioGroup>
    `,
  }),
  parameters: {
    docs: { description: { story: 'Значение хранят сами поля, начальное задаёт `defaultValue`.' } },
  },
}

export const Vertical: Story = {
  args: { orientation: 'vertical' },
  render: (args) => ({
    components: { RadioGroup, RadioGroupItemRoot, Radio, Label },
    setup() {
      const selected = ref('left')
      const handleChange = (value: string) => { selected.value = value }

      return { args, selected, handleChange, RadioGroupTheme, RadioGroupItemRootTheme, RadioPrimaryTheme, LabelTheme }
    },
    template: `
      <RadioGroup :theme="RadioGroupTheme" v-bind="args" :value="selected" @change="handleChange">
        <RadioGroupItemRoot :theme="RadioGroupItemRootTheme" value="left">
          <Label :theme="LabelTheme" textPlacement="right" text="Слева">
            <Radio :theme="RadioPrimaryTheme" />
          </Label>
        </RadioGroupItemRoot>
        <RadioGroupItemRoot :theme="RadioGroupItemRootTheme" value="right">
          <Label :theme="LabelTheme" textPlacement="right" text="Справа">
            <Radio :theme="RadioPrimaryTheme" />
          </Label>
        </RadioGroupItemRoot>
      </RadioGroup>
    `,
  }),
  parameters: {
    docs: { description: { story: 'Вертикальная группа.' } },
  },
}
