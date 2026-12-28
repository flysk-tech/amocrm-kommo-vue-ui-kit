import type { Meta, StoryObj } from '@storybook/vue3'
import { ref } from 'vue'

import MultiSelect from '../MultiSelect.vue'
import MultiSelectCombobox from '../components/Combobox/Combobox.vue'
import MultiSelectTrigger from '../components/Trigger/Trigger.vue'
import MultiSelectValue from '../components/Value/Value.vue'
import MultiSelectList from '../components/List/MultiSelectList.vue'
import MultiSelectSearch from '../components/Search/Search.vue'
import MultiSelectItem from '../components/Item/Item.vue'
import MultiSelectGroup from '../components/Group/Group.vue'
import MultiSelectAll from '../components/All/All.vue'

import { MultiSelectRootTheme } from '../MultiSelect.themes'
import { MultiSelectItemTheme } from '../components/Item'
import { MultiSelectGroupTheme } from '../components/Group'
import { MultiSelectSearchTheme } from '../components/Search'
import { MultiSelectComboboxTheme, MultiSelectComboboxInlineTheme } from '../components/Combobox'
import { ListTheme as SelectListTheme } from '@/components/List'
import { SelectButtonLightTheme } from '@/components/SelectButton'

const USAGE = `
import { ref } from "vue";
import {
  MultiSelect,
  MultiSelectCombobox,
  MultiSelectList,
  MultiSelectItem,
  MultiSelectGroup,
  MultiSelectAll,
  MultiSelectRootTheme,
  MultiSelectItemTheme,
  MultiSelectGroupTheme,
  MultiSelectComboboxTheme,
  SelectListTheme,
} from "@flysk-tech/amocrm-kommo-vue-ui-kit";

const items = [
  { value: 1, option: "User 1", group: "sales", isOnline: true },
  { value: 2, option: "User 2", group: "sales" },
  { value: 3, option: "User 3", group: "support" },
];

const groups = [
  { id: "sales", label: "Sales", color: "#bad5f7" },
  { id: "support", label: "Support", color: "#f5c542" },
];

const selected = ref([]);

<MultiSelect :theme="MultiSelectRootTheme" :items="items" :value="selected" @change="v => selected = v" :group-selectable="true">
  <MultiSelectCombobox :theme="MultiSelectComboboxTheme" :groups="groups" placeholder="Поиск сотрудника..." />

  <MultiSelectList :theme="SelectListTheme">
    <MultiSelectAll :theme="MultiSelectItemTheme" />
    <template v-for="group in groups" :key="group.id">
      <MultiSelectGroup :group="group" :theme="MultiSelectGroupTheme">
        <MultiSelectItem
          v-for="item in items.filter(i => i.group === group.id)"
          :key="item.value"
          :theme="MultiSelectItemTheme"
          :item="item"
        />
      </MultiSelectGroup>
    </template>
  </MultiSelectList>
</MultiSelect>
`

/**
 * Выпадающий список с выбором нескольких значений (`mode="multi"`, по умолчанию) или одного (`mode="single"`),
 * с поиском и группами. Все варианты передают в `items` вида `{ value, option, group? }`.
 * Выбранное передают в `value` и обновляют в `@change(items)`, либо задают `defaultValue`.
 *
 * Собирается из частей:
 *
 * - `MultiSelect` (`MultiSelectRootTheme`) хранит выбор, открытие списка и поисковый запрос;
 * - сверху либо `MultiSelectCombobox` (поле с поиском, `MultiSelectComboboxTheme`),
 *   либо кнопка `MultiSelectTrigger` (`SelectButtonLightTheme`) с `MultiSelectValue` внутри;
 * - `MultiSelectList` (`SelectListTheme`) открывается под ними, в нём по порядку
 *   `MultiSelectSearch` (нужен только с `MultiSelectTrigger`), `MultiSelectAll`,
 *   затем `MultiSelectItem` или `MultiSelectGroup` с `MultiSelectItem` внутри.
 *
 * `MultiSelectItem`, `MultiSelectAll` берут `MultiSelectItemTheme`, `MultiSelectGroup` берёт `MultiSelectGroupTheme`
 * и объект `{ id, label, color? }`; с `groupSelectable` у группы появляется флажок.
 *
 * Импорт: `import { MultiSelect, MultiSelectCombobox, MultiSelectList, MultiSelectItem, MultiSelectGroup, MultiSelectAll, MultiSelectRootTheme, MultiSelectComboboxTheme, MultiSelectItemTheme, MultiSelectGroupTheme, SelectListTheme } from '@flysk-tech/amocrm-kommo-vue-ui-kit'`
 */
const meta = {
  title: 'Components/MultiSelect',
  component: MultiSelect,
  subcomponents: {
    MultiSelectCombobox,
    MultiSelectTrigger,
    MultiSelectValue,
    MultiSelectList,
    MultiSelectSearch,
    MultiSelectAll,
    MultiSelectGroup,
    MultiSelectItem,
  },
  parameters: {
    layout: 'centered',
    docs: {
      source: { code: USAGE, language: 'html' },
    },
  },
  decorators: [
    () => ({
      template: '<div style="width: 300px; margin-bottom: 300px;"><story /></div>',
    }),
  ],
  args: {
    isDisabled: false,
    isInvalid: false,
  },
  argTypes: {
    theme: { control: 'object', description: 'Тема оформления (CSS переменные)' },
    mode: { control: 'select', options: ['single', 'multi'], description: 'Режим выбора' },
    groupSelectable: { control: 'boolean', description: 'Чекбоксы на заголовках групп' },
    isDisabled: { control: 'boolean', description: 'Отключить компонент' },
    isInvalid: { control: 'boolean', description: 'Состояние ошибки (красная рамка)' },
  },
} satisfies Meta<typeof MultiSelect>

export default meta

type Story = StoryObj

export const Default: Story = {
  name: 'Multi Select (flat)',
  render: (args) => ({
    components: { MultiSelect, MultiSelectCombobox, MultiSelectList, MultiSelectAll, MultiSelectItem },
    setup() {
      const items = [
        { value: 1, option: 'Новая сделка' },
        { value: 2, option: 'Переговоры' },
        { value: 3, option: 'Успешно завершено' },
      ]
      const selected = ref([])
      const handleChange = (next: never[]) => { selected.value = next }

      return {
        args, items, selected, handleChange,
        MultiSelectRootTheme, MultiSelectComboboxTheme, SelectListTheme, MultiSelectItemTheme,
      }
    },
    template: `
      <MultiSelect :theme="MultiSelectRootTheme" v-bind="args" :items="items" :value="selected" @change="handleChange">
        <MultiSelectCombobox :theme="MultiSelectComboboxTheme" placeholder="Выберите этапы..." />
        <MultiSelectList :theme="SelectListTheme">
          <MultiSelectAll :theme="MultiSelectItemTheme" />
          <MultiSelectItem v-for="item in items" :key="item.value" :theme="MultiSelectItemTheme" :item="item" />
        </MultiSelectList>
      </MultiSelect>
    `,
  }),
}

export const Grouped: Story = {
  name: 'Multi Select (grouped)',
  render: (args) => ({
    components: { MultiSelect, MultiSelectCombobox, MultiSelectList, MultiSelectAll, MultiSelectGroup, MultiSelectItem },
    setup() {
      const items = [
        { value: 1, option: 'Иванов Иван', group: 'sales' },
        { value: 2, option: 'Петрова Мария', group: 'sales' },
        { value: 3, option: 'Козлова Анна', group: 'support' },
      ]
      const groups = [
        { id: 'sales', label: 'Отдел продаж', color: '#bad5f7' },
        { id: 'support', label: 'Отдел делопроизводства', color: '#f5c542' },
      ]
      const selected = ref([])
      const handleChange = (next: never[]) => { selected.value = next }

      return {
        args, items, groups, selected, handleChange,
        MultiSelectRootTheme, MultiSelectComboboxTheme, SelectListTheme, MultiSelectItemTheme, MultiSelectGroupTheme,
      }
    },
    template: `
      <MultiSelect :theme="MultiSelectRootTheme" v-bind="args" :groupSelectable="true" :items="items" :value="selected" @change="handleChange">
        <MultiSelectCombobox :theme="MultiSelectComboboxTheme" :groups="groups" placeholder="Поиск сотрудника..." />
        <MultiSelectList :theme="SelectListTheme">
          <MultiSelectAll :theme="MultiSelectItemTheme" />
          <MultiSelectGroup v-for="group in groups" :key="group.id" :group="group" :theme="MultiSelectGroupTheme">
            <MultiSelectItem v-for="item in items.filter(i => i.group === group.id)" :key="item.value" :theme="MultiSelectItemTheme" :item="item" />
          </MultiSelectGroup>
        </MultiSelectList>
      </MultiSelect>
    `,
  }),
}

export const SingleSelect: Story = {
  name: 'Single Select',
  render: (args) => ({
    components: { MultiSelect, MultiSelectCombobox, MultiSelectList, MultiSelectItem },
    setup() {
      const items = [
        { value: 1, option: 'Иванов Иван' },
        { value: 2, option: 'Петрова Мария' },
      ]

      return {
        args, items,
        MultiSelectRootTheme, MultiSelectComboboxTheme, SelectListTheme, MultiSelectItemTheme,
      }
    },
    template: `
      <MultiSelect :theme="MultiSelectRootTheme" v-bind="args" mode="single" :items="items">
        <MultiSelectCombobox :theme="MultiSelectComboboxTheme" placeholder="Выберите сотрудника..." />
        <MultiSelectList :theme="SelectListTheme">
          <MultiSelectItem v-for="item in items" :key="item.value" :theme="MultiSelectItemTheme" :item="item" />
        </MultiSelectList>
      </MultiSelect>
    `,
  }),
}

export const WithTrigger: Story = {
  name: 'Button trigger with search',
  render: () => ({
    components: { MultiSelect, MultiSelectTrigger, MultiSelectValue, MultiSelectList, MultiSelectSearch, MultiSelectItem },
    setup() {
      const items = [
        { value: 1, option: 'Новая сделка' },
        { value: 2, option: 'Переговоры' },
        { value: 3, option: 'Успешно завершено' },
      ]

      return {
        items,
        MultiSelectRootTheme, SelectButtonLightTheme, SelectListTheme, MultiSelectSearchTheme, MultiSelectItemTheme,
      }
    },
    template: `
      <MultiSelect :theme="MultiSelectRootTheme" :items="items">
        <MultiSelectTrigger :theme="SelectButtonLightTheme">
          <MultiSelectValue placeholder="Выберите этапы" displayMode="names" />
        </MultiSelectTrigger>
        <MultiSelectList :theme="SelectListTheme">
          <MultiSelectSearch :theme="MultiSelectSearchTheme" />
          <MultiSelectItem v-for="item in items" :key="item.value" :theme="MultiSelectItemTheme" :item="item" />
        </MultiSelectList>
      </MultiSelect>
    `,
  }),
}

export const States: Story = {
  render: () => ({
    components: { MultiSelect, MultiSelectCombobox },
    setup() {
      const items = [{ value: 1, option: 'Новая сделка' }]

      return { items, MultiSelectRootTheme, MultiSelectComboboxTheme }
    },
    template: `
      <div style="display: flex; flex-direction: column; gap: 16px;">
        <MultiSelect :theme="MultiSelectRootTheme" :items="items" :defaultValue="items" :isDisabled="true">
          <MultiSelectCombobox :theme="MultiSelectComboboxTheme" placeholder="Отключен" />
        </MultiSelect>
        <MultiSelect :theme="MultiSelectRootTheme" :items="items" :isInvalid="true">
          <MultiSelectCombobox :theme="MultiSelectComboboxTheme" placeholder="Ошибка" />
        </MultiSelect>
      </div>
    `,
  }),
}

export const Inline: Story = {
  name: 'Inline (borderless)',
  render: () => ({
    components: { MultiSelect, MultiSelectCombobox, MultiSelectList, MultiSelectItem },
    setup() {
      const items = [
        { value: 1, option: 'Иванов Иван' },
        { value: 2, option: 'Петрова Мария' },
      ]

      return {
        items,
        MultiSelectRootTheme, MultiSelectComboboxInlineTheme, SelectListTheme, MultiSelectItemTheme,
      }
    },
    template: `
      <MultiSelect :theme="MultiSelectRootTheme" :items="items">
        <MultiSelectCombobox :theme="MultiSelectComboboxInlineTheme" placeholder="Выберите сотрудников..." />
        <MultiSelectList :theme="SelectListTheme">
          <MultiSelectItem v-for="item in items" :key="item.value" :theme="MultiSelectItemTheme" :item="item" />
        </MultiSelectList>
      </MultiSelect>
    `,
  }),
}
