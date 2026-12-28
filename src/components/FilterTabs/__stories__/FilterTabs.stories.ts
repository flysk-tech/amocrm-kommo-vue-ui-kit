import type { Meta, StoryObj } from '@storybook/vue3'

import FilterTabs from '../FilterTabs.vue'
import ItemRoot from '../components/ItemRoot/ItemRoot.vue'
import ItemRootReset from '../components/ItemRootReset/ItemRootReset.vue'
import Tab from '../components/Tab/Tab.vue'
import TabReset from '../components/ItemRootReset/TabReset.vue'
import { FilterTabsTheme, FilterTabsItemRootTheme, TabPrimaryTheme } from '../index'

/**
 * Кнопки-фильтры с одиночным или множественным (`isMultiSelect`) выбором. Для переключения панелей
 * возьмите `Tabs`. Собирается так: `FilterTabs` > `ItemRoot` (`name`) > `Tab`. Выбор хранит сам компонент
 * и сообщает о нём в `@change(values, name)`, начальную вкладку задаёт `isDefaultActive`.
 *
 * Кнопка сброса из примеров (`ItemRootReset` > `TabReset`) пока не экспортируется из пакета.
 *
 * Импорт: `import { FilterTabs, ItemRoot, Tab, FilterTabsTheme, FilterTabsItemRootTheme, TabPrimaryTheme } from '@flysk-tech/amocrm-kommo-vue-ui-kit'`
 */
const meta = {
  title: 'Components/FilterTabs',
  component: FilterTabs,
  subcomponents: { ItemRoot, Tab },
  argTypes: {
    theme: { control: 'object', description: 'Тема оформления' },
    orientation: { control: 'select', options: ['horizontal', 'vertical'], description: 'Ориентация вкладок' },
    isMultiSelect: { control: 'boolean', description: 'Режим множественного выбора' },
    isDisabled: { control: 'boolean', description: 'Отключить все вкладки' },
  },
} satisfies Meta<typeof FilterTabs>

export default meta

type Story = StoryObj

export const Default: Story = {
  render: (args) => ({
    components: { FilterTabs, ItemRoot, ItemRootReset, Tab, TabReset },
    setup() {
      const handleChange = (values: string[], name?: string) => console.log(values, name)

      return { args, handleChange, FilterTabsTheme, FilterTabsItemRootTheme, TabPrimaryTheme }
    },
    template: `
      <FilterTabs :theme="FilterTabsTheme" v-bind="args" @change="handleChange">
        <ItemRootReset :theme="FilterTabsItemRootTheme">
          <TabReset :theme="TabPrimaryTheme">Выбрать все</TabReset>
        </ItemRootReset>
        <ItemRoot :theme="FilterTabsItemRootTheme" name="calls" :isDefaultActive="true">
          <Tab :theme="TabPrimaryTheme">Звонки</Tab>
        </ItemRoot>
        <ItemRoot :theme="FilterTabsItemRootTheme" name="chats">
          <Tab :theme="TabPrimaryTheme">Чаты</Tab>
        </ItemRoot>
      </FilterTabs>
    `,
  }),
  parameters: {
    docs: { description: { story: 'Одиночный выбор и кнопка «Выбрать все».' } },
  },
}

export const MultiSelect: Story = {
  args: { isMultiSelect: true },
  render: (args) => ({
    components: { FilterTabs, ItemRoot, ItemRootReset, Tab, TabReset },
    setup() {
      const handleChange = (values: string[], name?: string) => console.log(values, name)

      return { args, handleChange, FilterTabsTheme, FilterTabsItemRootTheme, TabPrimaryTheme }
    },
    template: `
      <FilterTabs :theme="FilterTabsTheme" v-bind="args" @change="handleChange">
        <ItemRootReset :theme="FilterTabsItemRootTheme">
          <TabReset :theme="TabPrimaryTheme">Выбрать все</TabReset>
        </ItemRootReset>
        <ItemRoot :theme="FilterTabsItemRootTheme" name="calls" :isDefaultActive="true">
          <Tab :theme="TabPrimaryTheme">Звонки</Tab>
        </ItemRoot>
        <ItemRoot :theme="FilterTabsItemRootTheme" name="chats">
          <Tab :theme="TabPrimaryTheme">Чаты</Tab>
        </ItemRoot>
      </FilterTabs>
    `,
  }),
  parameters: {
    docs: { description: { story: 'Можно выбрать несколько вкладок сразу.' } },
  },
}
