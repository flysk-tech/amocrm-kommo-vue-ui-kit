import type { Meta, StoryObj } from '@storybook/vue3'
import { ref } from 'vue'

import { Accordion, AccordionTheme, AccordionItemTheme } from '../index'
import AccordionItem from '../components/Item/Item.vue'
import Text from '@/components/Text/Text.vue'
import { TextPrimaryTheme } from '@/components/Text/Text.themes'

const USAGE = `<script setup>
import { Text, TextPrimaryTheme } from '@flysk-tech/amocrm-kommo-vue-ui-kit'
import { Accordion, AccordionItemTheme, AccordionTheme } from '@flysk-tech/amocrm-kommo-vue-ui-kit'

const items = [
  {
    value: '1',
    title: 'Item 1',
    children: 'Lorem ipsum dolor sit amet consectetur adipisicing elit...',
  },
  {
    value: '2',
    title: 'Item 2',
    children: 'Lorem ipsum dolor sit amet consectetur adipisicing elit...',
  },
  {
    value: '3',
    title: 'Item 3',
    children: 'Lorem ipsum dolor sit amet consectetur adipisicing elit...',
  },
]
</script>

<template>
  <Accordion
    :theme="AccordionTheme"
    :default-value="items[0].value"
    type="single"
  >
    <Accordion.Item
      v-for="item in items"
      :key="item.value"
      :value="item.value"
      :title="item.title"
      :theme="AccordionItemTheme"
    >
      <Text :theme="TextPrimaryTheme" size="l">
        {{ item.children }}
      </Text>
    </Accordion.Item>
  </Accordion>
</template>
`

/**
 * Список секций, которые раскрываются по клику на заголовок. Секции задаются компонентом `Accordion.Item`.
 *
 * - `type="single"` держит открытой одну секцию, с `isCollapsible` её можно закрыть повторным кликом;
 * - `type="multiple"` позволяет открыть несколько, тогда `value` и `defaultValue` принимают массив;
 * - `@change` передаёт новое значение: строку (или `undefined`) для `single`, массив строк для `multiple`.
 *
 * Импорт: `import { Accordion, AccordionTheme, AccordionItemTheme } from '@flysk-tech/amocrm-kommo-vue-ui-kit'`,
 * секция доступна как `Accordion.Item`.
 */
const meta = {
  title: 'Components/Accordion',
  component: Accordion,
  subcomponents: { 'Accordion.Item': AccordionItem },
  parameters: {
    layout: 'centered',
    docs: {
      source: { code: USAGE, language: 'html', type: 'code' },
    },
  },
  argTypes: {
    type: { control: { type: 'radio' }, options: ['single', 'multiple'] },
  },
} satisfies Meta<typeof Accordion>

export default meta

type Story = StoryObj

export const Default: Story = {
  render: (args) => ({
    components: { Accordion, AccordionItem, Text },
    setup() {
      return { args, AccordionTheme, AccordionItemTheme, TextPrimaryTheme }
    },
    template: `
      <Accordion :theme="AccordionTheme" type="single" defaultValue="calls" v-bind="args">
        <AccordionItem :theme="AccordionItemTheme" value="calls" title="Звонки">
          <Text :theme="TextPrimaryTheme" size="l">Расшифровка и сводка каждого звонка.</Text>
        </AccordionItem>
        <AccordionItem :theme="AccordionItemTheme" value="chats" title="Чаты">
          <Text :theme="TextPrimaryTheme" size="l">Переписка с клиентом по сделке.</Text>
        </AccordionItem>
      </Accordion>
    `,
  }),
}

export const Multiple: Story = {
  render: () => ({
    components: { Accordion, AccordionItem, Text },
    setup() {
      const opened = ref(['calls'])
      const handleChange = (value: string[]) => { opened.value = value }

      return { opened, handleChange, AccordionTheme, AccordionItemTheme, TextPrimaryTheme }
    },
    template: `
      <Accordion :theme="AccordionTheme" type="multiple" :value="opened" @change="handleChange">
        <AccordionItem :theme="AccordionItemTheme" value="calls" title="Звонки">
          <Text :theme="TextPrimaryTheme" size="l">Расшифровка и сводка каждого звонка.</Text>
        </AccordionItem>
        <AccordionItem :theme="AccordionItemTheme" value="chats" title="Чаты">
          <Text :theme="TextPrimaryTheme" size="l">Переписка с клиентом по сделке.</Text>
        </AccordionItem>
      </Accordion>
    `,
  }),
  parameters: {
    docs: { description: { story: 'Открытые секции хранит родитель, их может быть несколько.' } },
  },
}
