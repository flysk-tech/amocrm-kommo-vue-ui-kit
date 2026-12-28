import type { Meta, StoryObj } from '@storybook/vue3'

import Skeleton from '../Skeleton.vue'
import { SkeletonPrimaryTheme, SkeletonCirclePrimaryTheme } from '../Skeleton.themes'

/**
 * Заглушка на месте содержимого, пока оно загружается.
 *
 * - без слота размер задают `width` и `height`;
 * - со слотом заглушка повторяет размер содержимого и прячет его до конца загрузки;
 * - тема `SkeletonCirclePrimaryTheme` делает круг, для аватаров.
 *
 * Импорт: `import { Skeleton, SkeletonPrimaryTheme } from '@flysk-tech/amocrm-kommo-vue-ui-kit'`
 */
const meta = {
  title: 'Components/Skeleton',
  component: Skeleton,
  argTypes: {
    theme: { control: 'object', description: 'Объект с CSS переменными темы' },
    as: { control: 'inline-radio', options: ['div', 'span'], description: 'HTML тег обёртки' },
    isLoading: { control: 'boolean', description: 'Показать заглушку' },
    width: { control: 'text', description: 'Ширина' },
    minWidth: { control: 'text', description: 'Минимальная ширина' },
    maxWidth: { control: 'text', description: 'Максимальная ширина' },
    height: { control: 'text', description: 'Высота' },
    minHeight: { control: 'text', description: 'Минимальная высота' },
    maxHeight: { control: 'text', description: 'Максимальная высота' },
  },
} satisfies Meta<typeof Skeleton>

export default meta

type Story = StoryObj

export const Default: Story = {
  render: () => ({
    components: { Skeleton },
    setup() { return { SkeletonPrimaryTheme } },
    template: '<Skeleton :theme="SkeletonPrimaryTheme" width="120px" height="16px" />',
  }),
}

export const Circle: Story = {
  render: () => ({
    components: { Skeleton },
    setup() { return { SkeletonCirclePrimaryTheme } },
    template: '<Skeleton :theme="SkeletonCirclePrimaryTheme" width="40px" height="40px" />',
  }),
  parameters: {
    docs: { description: { story: 'Круглая заглушка.' } },
  },
}

export const WithContent: Story = {
  render: () => ({
    components: { Skeleton },
    setup() { return { SkeletonPrimaryTheme } },
    template: `
      <div style="display: flex; gap: 24px; width: 480px;">
        <Skeleton :theme="SkeletonPrimaryTheme" style="flex: 1;">
          <p style="margin: 0;">Сделка перешла на этап «Переговоры»</p>
        </Skeleton>
        <Skeleton :theme="SkeletonPrimaryTheme" :isLoading="false" style="flex: 1;">
          <p style="margin: 0;">Сделка перешла на этап «Переговоры»</p>
        </Skeleton>
      </div>
    `,
  }),
  parameters: {
    docs: { description: { story: 'Слева идёт загрузка, справа она закончилась. Размер обёртки не меняется.' } },
  },
}
