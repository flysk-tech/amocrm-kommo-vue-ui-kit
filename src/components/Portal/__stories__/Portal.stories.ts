import type { Meta, StoryObj } from '@storybook/vue3'

import Portal from '../Portal.vue'

/**
 * Переносит содержимое слота в другой элемент страницы, по умолчанию в `document.body`.
 * Нужен, когда окно или выпадающий блок обрезает родитель. Свой контейнер передают в `container`.
 *
 * Импорт: `import { Portal } from '@flysk-tech/amocrm-kommo-vue-ui-kit'`
 */
const meta = {
  title: 'Components/Portal',
  component: Portal,
} satisfies Meta<typeof Portal>

export default meta

type Story = StoryObj

export const Default: Story = {
  render: () => ({
    components: { Portal },
    template: `
      <Portal>
        <div style="position: fixed; right: 16px; bottom: 16px;">Этот блок лежит в document.body</div>
      </Portal>
    `,
  }),
}
