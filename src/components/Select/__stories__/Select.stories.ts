import type { Meta, StoryObj } from '@storybook/vue3'
import { h, ref } from 'vue'

import Select from '../Select.vue'
import SelectTrigger from '../components/Button/Button.vue'
import SelectList from '../components/List/SelectList.vue'
import SelectItem from '../components/Item/Item.vue'
import SelectValue from '../components/Value/Value.vue'
import SelectArrow from '../components/Arrow/Arrow.vue'
import SelectIcon from '../components/Icon/Icon.vue'
import SelectOption from '../components/Option/Option.vue'

import { SelectRootTheme } from '../Select.themes'
import { SelectArrowTheme } from '../components/Arrow'
import { SelectItemTheme } from '../components/Item'
import { SelectIconTheme } from '../components/Icon'
import { SelectButtonLightTheme, SelectButtonDarkTheme } from '@/components/SelectButton'
import { ListTheme as SelectListTheme } from '@/components/List'

const USAGE = `
import { ref } from "vue";
import {
  Select,
  SelectTrigger,
  SelectList,
  SelectItem,
  SelectValue,
  SelectArrow,
  SelectRootTheme,
  SelectArrowTheme,
  SelectItemTheme,
  SelectListTheme,
  SelectButtonLightTheme,
} from "@flysk-tech/amocrm-kommo-vue-ui-kit";

const DefaultSelectItems = [
  { value: "Option 1", option: "Опция 1" },
  { value: "Option 2", option: "Опция 2" },
  { value: "Option 3", option: "Опция 3" },
];

const value = ref(DefaultSelectItems[0]);

const handleChange = (item) => {
  value.value = item;
};

<Select :theme="SelectRootTheme" :value="value" @change="handleChange">
  <SelectTrigger :theme="SelectButtonLightTheme">
    <SelectValue placeholder="Placeholder" />
    <SelectArrow :theme="SelectArrowTheme" />
  </SelectTrigger>

  <SelectList :theme="SelectListTheme">
    <SelectItem
      v-for="(item, index) in DefaultSelectItems"
      :key="item.value"
      :theme="SelectItemTheme"
      :item="item"
      :index="index"
    />
  </SelectList>
</Select>
`

/**
 * Выпадающий список с выбором одного значения. Собирается из частей, у каждой своя тема:
 *
 * - `Select` (`SelectRootTheme`) хранит значение и открытие списка;
 * - `SelectTrigger` (`SelectButtonLightTheme` или `SelectButtonDarkTheme`) открывает список,
 *   внутри него `SelectValue`, `SelectArrow` (`SelectArrowTheme`) и при необходимости `SelectIcon` (`SelectIconTheme`);
 * - `SelectList` (`SelectListTheme`) содержит пункты;
 * - `SelectItem` (`SelectItemTheme`) получает `item` вида `{ value, option, title }` и порядковый `index`;
 *   `option` это строка, VNode или компонент, `title` задаёт подсказку (для не строки обязателен),
 *   свой вид текста внутри него даёт `SelectOption`.
 *
 * Значение передают в `value` и обновляют в `@change(item)`, либо задают `defaultValue`.
 *
 * Импорт: `import { Select, SelectTrigger, SelectValue, SelectArrow, SelectList, SelectItem, SelectRootTheme, SelectButtonLightTheme, SelectArrowTheme, SelectListTheme, SelectItemTheme } from '@flysk-tech/amocrm-kommo-vue-ui-kit'`
 */
const meta = {
  title: 'Components/Select',
  component: Select,
  subcomponents: { SelectTrigger, SelectValue, SelectArrow, SelectIcon, SelectList, SelectItem, SelectOption },
  parameters: {
    layout: 'centered',
    docs: {
      source: { code: USAGE, language: 'html' },
    },
  },
  decorators: [
    () => ({
      template: '<div style="width: 300px; margin-bottom: 200px;"><story /></div>',
    }),
  ],
  args: {
    isDisabled: false,
    isInvalid: false,
  },
  argTypes: {
    theme: { control: 'object', description: 'Тема оформления (CSS переменные)' },
    isDisabled: { control: 'boolean', description: 'Отключить селект' },
    isInvalid: { control: 'boolean', description: 'Невалидное состояние' },
    value: { control: 'object', description: 'Выбранный элемент { value, option }' },
    defaultValue: { control: 'object', description: 'Начальное значение (неконтролируемый режим)' },
    isOpen: { control: 'boolean', description: 'Контролируемое открытие/закрытие' },
    isDefaultOpen: { control: 'boolean', description: 'Начальное состояние открытия' },
  },
} satisfies Meta<typeof Select>

export default meta

type Story = StoryObj

export const Default: Story = {
  render: (args) => ({
    components: { Select, SelectTrigger, SelectValue, SelectArrow, SelectList, SelectItem },
    setup() {
      const items = [
        { value: 'new', option: 'Новая сделка' },
        { value: 'talks', option: 'Переговоры' },
        { value: 'done', option: 'Успешно завершено' },
      ]
      const value = ref(items[0])
      const handleChange = (item: { value: string; option: string }) => { value.value = item }

      return {
        args, items, value, handleChange,
        SelectRootTheme, SelectButtonLightTheme, SelectArrowTheme, SelectListTheme, SelectItemTheme,
      }
    },
    template: `
      <Select :theme="SelectRootTheme" v-bind="args" :value="value" @change="handleChange">
        <SelectTrigger :theme="SelectButtonLightTheme">
          <SelectValue placeholder="Выберите этап" />
          <SelectArrow :theme="SelectArrowTheme" />
        </SelectTrigger>
        <SelectList :theme="SelectListTheme">
          <SelectItem v-for="(item, index) in items" :key="item.value" :theme="SelectItemTheme" :item="item" :index="index" />
        </SelectList>
      </Select>
    `,
  }),
}

export const Uncontrolled: Story = {
  render: (args) => ({
    components: { Select, SelectTrigger, SelectValue, SelectArrow, SelectList, SelectItem },
    setup() {
      const items = [
        { value: 'new', option: 'Новая сделка' },
        { value: 'talks', option: 'Переговоры' },
      ]

      return {
        args, items,
        SelectRootTheme, SelectButtonLightTheme, SelectArrowTheme, SelectListTheme, SelectItemTheme,
      }
    },
    template: `
      <Select :theme="SelectRootTheme" v-bind="args" :defaultValue="items[0]">
        <SelectTrigger :theme="SelectButtonLightTheme">
          <SelectValue placeholder="Выберите этап" />
          <SelectArrow :theme="SelectArrowTheme" />
        </SelectTrigger>
        <SelectList :theme="SelectListTheme">
          <SelectItem v-for="(item, index) in items" :key="item.value" :theme="SelectItemTheme" :item="item" :index="index" />
        </SelectList>
      </Select>
    `,
  }),
}

export const States: Story = {
  render: () => ({
    components: { Select, SelectTrigger, SelectValue, SelectArrow },
    setup() {
      const item = { value: 'new', option: 'Новая сделка' }

      return { item, SelectRootTheme, SelectButtonLightTheme, SelectArrowTheme }
    },
    template: `
      <div style="display: flex; flex-direction: column; gap: 16px;">
        <Select :theme="SelectRootTheme" :defaultValue="item" :isDisabled="true">
          <SelectTrigger :theme="SelectButtonLightTheme">
            <SelectValue />
            <SelectArrow :theme="SelectArrowTheme" />
          </SelectTrigger>
        </Select>
        <Select :theme="SelectRootTheme">
          <SelectTrigger :theme="SelectButtonLightTheme">
            <SelectValue placeholder="Ничего не выбрано" />
            <SelectArrow :theme="SelectArrowTheme" />
          </SelectTrigger>
        </Select>
        <Select :theme="SelectRootTheme" :defaultValue="item" :isInvalid="true">
          <SelectTrigger :theme="SelectButtonLightTheme">
            <SelectValue />
            <SelectArrow :theme="SelectArrowTheme" />
          </SelectTrigger>
        </Select>
      </div>
    `,
  }),
}

export const WithIcon: Story = {
  render: () => ({
    components: { Select, SelectTrigger, SelectIcon, SelectValue, SelectArrow, SelectList, SelectItem, SelectOption },
    setup() {
      const items = [
        { value: 'call', option: 'Звонок' },
        { value: 'meeting', option: 'Встреча' },
      ]

      return {
        items,
        SelectRootTheme, SelectButtonLightTheme, SelectIconTheme, SelectArrowTheme, SelectListTheme, SelectItemTheme,
      }
    },
    template: `
      <Select :theme="SelectRootTheme" :defaultValue="items[0]">
        <SelectTrigger :theme="SelectButtonLightTheme">
          <SelectIcon :theme="SelectIconTheme">★</SelectIcon>
          <SelectValue />
          <SelectArrow :theme="SelectArrowTheme" />
        </SelectTrigger>
        <SelectList :theme="SelectListTheme">
          <SelectItem v-for="(item, index) in items" :key="item.value" :theme="SelectItemTheme" :item="item" :index="index">
            <SelectOption>Тип задачи: {{ item.option }}</SelectOption>
          </SelectItem>
        </SelectList>
      </Select>
    `,
  }),
  parameters: {
    docs: { description: { story: 'Иконка в кнопке и свой текст пункта.' } },
  },
}

export const SelectButtonLight: Story = {
  tags: ['!dev'],
  render: (args) => ({
    components: { Select, SelectTrigger, SelectValue, SelectArrow, SelectList, SelectItem },
    setup() {
      const items = [
        { value: 'new', option: 'Новая сделка' },
        { value: 'talks', option: 'Переговоры' },
        { value: 'done', option: 'Успешно завершено' },
      ]
      const value = ref(items[0])
      const handleChange = (item: { value: string; option: string }) => { value.value = item }

      return {
        args, items, value, handleChange,
        SelectRootTheme, SelectButtonLightTheme, SelectArrowTheme, SelectListTheme, SelectItemTheme,
      }
    },
    template: `
      <Select :theme="SelectRootTheme" v-bind="args" :value="value" @change="handleChange">
        <SelectTrigger :theme="SelectButtonLightTheme">
          <SelectValue placeholder="Выберите этап" />
          <SelectArrow :theme="SelectArrowTheme" />
        </SelectTrigger>
        <SelectList :theme="SelectListTheme">
          <SelectItem v-for="(item, index) in items" :key="item.value" :theme="SelectItemTheme" :item="item" :index="index" />
        </SelectList>
      </Select>
    `,
  }),
}

export const SelectButtonDark: Story = {
  tags: ['!dev'],
  render: () => ({
    components: { Select, SelectTrigger, SelectValue, SelectArrow, SelectList, SelectItem },
    setup() {
      const items = [
        { value: 'new', option: 'Новая сделка' },
        { value: 'talks', option: 'Переговоры' },
      ]

      return {
        items,
        SelectRootTheme, SelectButtonDarkTheme, SelectArrowTheme, SelectListTheme, SelectItemTheme,
      }
    },
    template: `
      <Select :theme="SelectRootTheme" :defaultValue="items[0]">
        <SelectTrigger :theme="SelectButtonDarkTheme">
          <SelectValue />
          <SelectArrow :theme="SelectArrowTheme" />
        </SelectTrigger>
        <SelectList :theme="SelectListTheme">
          <SelectItem v-for="(item, index) in items" :key="item.value" :theme="SelectItemTheme" :item="item" :index="index" />
        </SelectList>
      </Select>
    `,
  }),
}

export const CustomContent: Story = {
  render: () => ({
    components: { Select, SelectTrigger, SelectValue, SelectArrow, SelectList, SelectItem },
    setup() {
      const items = [
        { value: 'call', option: h('span', [h('b', 'Звонок'), ', 15 минут']), title: 'Звонок, 15 минут' },
        { value: 'meeting', option: 'Встреча с клиентом в офисе', title: 'Встреча в офисе, 1 час' },
      ]

      return {
        items,
        SelectRootTheme, SelectButtonLightTheme, SelectArrowTheme, SelectListTheme, SelectItemTheme,
      }
    },
    template: `
      <Select :theme="SelectRootTheme" :defaultValue="items[0]">
        <SelectTrigger :theme="SelectButtonLightTheme">
          <SelectValue />
          <SelectArrow :theme="SelectArrowTheme" />
        </SelectTrigger>
        <SelectList :theme="SelectListTheme">
          <SelectItem v-for="(item, index) in items" :key="item.value" :theme="SelectItemTheme" :item="item" :index="index" />
        </SelectList>
      </Select>
    `,
  }),
  parameters: {
    docs: { description: { story: 'Своя разметка в пункте и подсказка из `title`.' } },
  },
}
