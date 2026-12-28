import type { Meta, StoryObj } from '@storybook/vue3'

import Link from '../Link.vue'
import { LinkPrimaryTheme } from '../Link.themes'

/**
 * Ссылка. `href`, `target`, обработчик `click` и другие атрибуты передаются на тег `<a>`.
 *
 * Импорт: `import { Link, LinkPrimaryTheme } from '@flysk-tech/amocrm-kommo-vue-ui-kit'`
 */
const meta = {
  title: 'Components/Link',
  component: Link,
  argTypes: {
    theme: { control: 'object', description: 'Объект с CSS переменными темы' },
  },
} satisfies Meta<typeof Link>

export default meta

type Story = StoryObj

export const Default: Story = {
  render: (args) => ({
    components: { Link },
    setup() { return { args, LinkPrimaryTheme } },
    template: '<Link :theme="LinkPrimaryTheme" v-bind="args" href="#">Перейти в Dashboard</Link>',
  }),
}
