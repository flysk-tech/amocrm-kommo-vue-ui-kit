import type { Meta, StoryObj } from '@storybook/vue3'

import CheckboxGroup from '../CheckboxGroup.vue'
import CheckboxGroupItemRoot from '../components/ItemRoot/ItemRoot.vue'
import ItemRootSelectAll from '../components/CheckboxSelectAll/ItemRootSelectAll.vue'
import CheckboxGroupCheckbox from '../components/Checkbox/Checkbox.vue'
import CheckboxSelectAll from '../components/CheckboxSelectAll/CheckboxSelectAll.vue'
import Label from '@/components/Label/Label.vue'
import { LabelTheme } from '@/components/Label/Label.themes'
import { CheckboxLightTheme } from '@/components/Checkbox/Checkbox.themes'
import { CheckboxGroupTheme, CheckboxGroupItemRootTheme } from '../index'

/**
 * Группа флажков с общим состоянием и флажком «Выбрать все». Собирается так:
 *
 * - `CheckboxGroup` хранит состояние и сообщает о нём в `onChange(values, changed)`;
 * - `ItemRootSelectAll` > `Label` > `CheckboxSelectAll` для «Выбрать все»;
 * - `CheckboxGroupItemRoot` (`name`, `value`) > `Label` > `CheckboxGroupCheckbox` для каждого пункта.
 *
 * Состояние хранит сама группа, начальные отметки задаёт `isDefaultChecked` у пункта.
 * `Checkbox` из корня пакета с состоянием группы не связан, внутри группы он не подходит.
 *
 * Импорт: `import { CheckboxGroup, CheckboxGroupItemRoot, CheckboxGroupCheckbox, ItemRootSelectAll, CheckboxSelectAll, CheckboxGroupTheme, CheckboxGroupItemRootTheme, CheckboxLightTheme, Label, LabelTheme } from '@flysk-tech/amocrm-kommo-vue-ui-kit'`
 */
const meta = {
  title: 'Components/CheckboxGroup',
  component: CheckboxGroup,
  subcomponents: { CheckboxGroupItemRoot, CheckboxGroupCheckbox, ItemRootSelectAll, CheckboxSelectAll },
  argTypes: {
    theme: { control: 'object', description: 'Тема оформления' },
    orientation: { control: 'select', options: ['horizontal', 'vertical'], description: 'Ориентация группы' },
    isDisabled: { control: 'boolean', description: 'Отключить всю группу' },
    onChange: { description: 'Функция обработки изменения состояния' },
  },
} satisfies Meta<typeof CheckboxGroup>

export default meta

type Story = StoryObj

export const Default: Story = {
  args: { orientation: 'horizontal' },
  render: (args) => ({
    components: { CheckboxGroup, CheckboxGroupItemRoot, ItemRootSelectAll, CheckboxGroupCheckbox, CheckboxSelectAll, Label },
    setup() {
      const handleChange = (values: unknown, changed: unknown) => console.log(values, changed)

      return { args, handleChange, CheckboxGroupTheme, CheckboxGroupItemRootTheme, CheckboxLightTheme, LabelTheme }
    },
    template: `
      <CheckboxGroup :theme="CheckboxGroupTheme" :onChange="handleChange" v-bind="args">
        <ItemRootSelectAll :theme="CheckboxGroupItemRootTheme">
          <Label :theme="LabelTheme" textPlacement="right" :isCentered="true" text="Выбрать все">
            <CheckboxSelectAll :theme="CheckboxLightTheme" />
          </Label>
        </ItemRootSelectAll>
        <CheckboxGroupItemRoot :theme="CheckboxGroupItemRootTheme" name="calls" value="calls" :isDefaultChecked="true">
          <Label :theme="LabelTheme" textPlacement="right" :isCentered="true" text="Звонки">
            <CheckboxGroupCheckbox :theme="CheckboxLightTheme" />
          </Label>
        </CheckboxGroupItemRoot>
        <CheckboxGroupItemRoot :theme="CheckboxGroupItemRootTheme" name="chats" value="chats" :isDisabled="true">
          <Label :theme="LabelTheme" textPlacement="right" :isCentered="true" text="Чаты">
            <CheckboxGroupCheckbox :theme="CheckboxLightTheme" />
          </Label>
        </CheckboxGroupItemRoot>
      </CheckboxGroup>
    `,
  }),
  parameters: {
    docs: { description: { story: 'Горизонтальная группа с пунктом «Выбрать все».' } },
  },
}

export const Vertical: Story = {
  args: { orientation: 'vertical' },
  render: (args) => ({
    components: { CheckboxGroup, CheckboxGroupItemRoot, ItemRootSelectAll, CheckboxGroupCheckbox, CheckboxSelectAll, Label },
    setup() {
      const handleChange = (values: unknown, changed: unknown) => console.log(values, changed)

      return { args, handleChange, CheckboxGroupTheme, CheckboxGroupItemRootTheme, CheckboxLightTheme, LabelTheme }
    },
    template: `
      <CheckboxGroup :theme="CheckboxGroupTheme" :onChange="handleChange" v-bind="args">
        <ItemRootSelectAll :theme="CheckboxGroupItemRootTheme">
          <Label :theme="LabelTheme" textPlacement="right" :isCentered="true" text="Выбрать все">
            <CheckboxSelectAll :theme="CheckboxLightTheme" />
          </Label>
        </ItemRootSelectAll>
        <CheckboxGroupItemRoot :theme="CheckboxGroupItemRootTheme" name="calls" value="calls" :isDefaultChecked="true">
          <Label :theme="LabelTheme" textPlacement="right" :isCentered="true" text="Звонки">
            <CheckboxGroupCheckbox :theme="CheckboxLightTheme" />
          </Label>
        </CheckboxGroupItemRoot>
        <CheckboxGroupItemRoot :theme="CheckboxGroupItemRootTheme" name="chats" value="chats" :isDisabled="true">
          <Label :theme="LabelTheme" textPlacement="right" :isCentered="true" text="Чаты">
            <CheckboxGroupCheckbox :theme="CheckboxLightTheme" />
          </Label>
        </CheckboxGroupItemRoot>
      </CheckboxGroup>
    `,
  }),
  parameters: {
    docs: { description: { story: 'Вертикальная группа.' } },
  },
}

export const Disabled: Story = {
  args: { isDisabled: true },
  render: (args) => ({
    components: { CheckboxGroup, CheckboxGroupItemRoot, ItemRootSelectAll, CheckboxGroupCheckbox, CheckboxSelectAll, Label },
    setup() {
      const handleChange = (values: unknown, changed: unknown) => console.log(values, changed)

      return { args, handleChange, CheckboxGroupTheme, CheckboxGroupItemRootTheme, CheckboxLightTheme, LabelTheme }
    },
    template: `
      <CheckboxGroup :theme="CheckboxGroupTheme" :onChange="handleChange" v-bind="args">
        <ItemRootSelectAll :theme="CheckboxGroupItemRootTheme">
          <Label :theme="LabelTheme" textPlacement="right" :isCentered="true" text="Выбрать все">
            <CheckboxSelectAll :theme="CheckboxLightTheme" />
          </Label>
        </ItemRootSelectAll>
        <CheckboxGroupItemRoot :theme="CheckboxGroupItemRootTheme" name="calls" value="calls" :isDefaultChecked="true">
          <Label :theme="LabelTheme" textPlacement="right" :isCentered="true" text="Звонки">
            <CheckboxGroupCheckbox :theme="CheckboxLightTheme" />
          </Label>
        </CheckboxGroupItemRoot>
        <CheckboxGroupItemRoot :theme="CheckboxGroupItemRootTheme" name="chats" value="chats" :isDisabled="true">
          <Label :theme="LabelTheme" textPlacement="right" :isCentered="true" text="Чаты">
            <CheckboxGroupCheckbox :theme="CheckboxLightTheme" />
          </Label>
        </CheckboxGroupItemRoot>
      </CheckboxGroup>
    `,
  }),
  parameters: {
    docs: { description: { story: 'Вся группа отключена.' } },
  },
}
