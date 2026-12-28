import type { Meta, StoryObj } from '@storybook/vue3'

import { ref } from 'vue'
import Tabs from '../Tabs.vue'
import TabsList from '../components/TabsList/TabsList.vue'
import TabsTrigger from '../components/TabsTrigger/TabsTrigger.vue'
import TabsContent from '../components/TabsContent/TabsContent.vue'
import { TabsPrimaryTheme } from '../Tabs.themes'

/**
 * Вкладки переключают панели, которые занимают одно и то же место на странице.
 *
 * - `Tabs` хранит активную вкладку и задаёт тему;
 * - `TabsList` показывает ряд вкладок, при нехватке места он прокручивается;
 * - `TabsTrigger` отвечает за одну вкладку;
 * - `TabsContent` показывает панель вкладки с тем же `value`.
 *
 * С клавиатуры вкладки переключаются стрелками, Home и End.
 *
 * Импорт: `import { Tabs, TabsList, TabsTrigger, TabsContent, TabsPrimaryTheme } from '@flysk-tech/amocrm-kommo-vue-ui-kit'`
 */
const meta = {
  title: 'Components/Tabs',
  component: Tabs,
  subcomponents: { TabsList, TabsTrigger, TabsContent },
  argTypes: {
    theme: { control: 'object', description: 'Объект с CSS переменными темы' },
    modelValue: { control: 'text', description: 'Активная вкладка (v-model)' },
    defaultValue: { control: 'text', description: 'Вкладка при первом показе' },
    activationMode: {
      control: 'inline-radio',
      options: ['automatic', 'manual'],
      description: 'Выбор вкладки по фокусу или по Enter и пробелу',
    },
  },
} satisfies Meta<typeof Tabs>

export default meta

type Story = StoryObj

export const Default: Story = {
  render: () => ({
    components: { Tabs, TabsList, TabsTrigger, TabsContent },
    setup() { return { TabsPrimaryTheme } },
    template: `
      <Tabs :theme="TabsPrimaryTheme" defaultValue="general">
        <TabsList>
          <TabsTrigger value="general">Общие</TabsTrigger>
          <TabsTrigger value="team">Команда</TabsTrigger>
          <TabsTrigger value="automation">Автоматизация</TabsTrigger>
        </TabsList>
        <TabsContent value="general">Общие настройки</TabsContent>
        <TabsContent value="team">Настройки команды</TabsContent>
        <TabsContent value="automation">Настройки автоматизации</TabsContent>
      </Tabs>
    `,
  }),
}

export const Controlled: Story = {
  render: () => ({
    components: { Tabs, TabsList, TabsTrigger, TabsContent },
    setup() {
      const activeTab = ref('calls')

      return { TabsPrimaryTheme, activeTab }
    },
    template: `
      <Tabs :theme="TabsPrimaryTheme" v-model="activeTab" activationMode="manual">
        <TabsList>
          <TabsTrigger value="calls">Звонки</TabsTrigger>
          <TabsTrigger value="chats">Чаты</TabsTrigger>
        </TabsList>
        <TabsContent value="calls">Выбрана вкладка {{ activeTab }}</TabsContent>
        <TabsContent value="chats">Выбрана вкладка {{ activeTab }}</TabsContent>
      </Tabs>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Активную вкладку хранит родитель. Стрелки переносят фокус, а выбирают вкладку Enter или пробел.',
      },
    },
  },
}
