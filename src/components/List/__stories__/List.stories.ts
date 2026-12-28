import type { Meta, StoryObj } from '@storybook/vue3'
import { ref } from 'vue'

import List from '../List.vue'
import { ListTheme } from '../List.themes'

/**
 * Выпадающий список с управлением с клавиатуры, основа `SelectList`. Для выбора значения берите `Select`
 * или `MultiSelect`. Пункты кладут в слот тегами `<li>`, по одному без обёрток и `v-for`, иначе стрелки
 * не посчитают их число. Список виден только при `isOpened`, наведённый пункт хранит родитель
 * (`hoveredIndex`, `@hoveredIndexChange`), выбор приходит в `@select(index)`, Escape — в `@toggle(false)`.
 *
 * Импорт: `import { List, ListTheme } from '@flysk-tech/amocrm-kommo-vue-ui-kit'`
 */
const meta = {
  title: 'Components/List',
  component: List,
  argTypes: {
    theme: { control: 'object', description: 'Объект с CSS переменными темы' },
  },
} satisfies Meta<typeof List>

export default meta

type Story = StoryObj

export const Default: Story = {
  render: () => ({
    components: { List },
    setup() {
      const hovered = ref(0)
      const selected = ref(0)
      const handleHover = (index: number) => { hovered.value = index }
      const handleSelect = (index: number) => { selected.value = index }

      return { hovered, selected, handleHover, handleSelect, ListTheme }
    },
    template: `
      <div style="position: relative; width: 240px; height: 120px;">
        <List :theme="ListTheme" :isOpened="true" :hoveredIndex="hovered" @hoveredIndexChange="handleHover" @select="handleSelect">
          <li>{{ selected === 0 ? '✓ ' : '' }}Новая сделка</li>
          <li>{{ selected === 1 ? '✓ ' : '' }}Переговоры</li>
        </List>
      </div>
    `,
  }),
}
