import type { Meta, StoryObj } from '@storybook/vue3'

import Badge from '../Badge.vue'
import {
  BadgeNeutralTheme,
  BadgePromoTheme,
  BadgeInfoTheme,
  BadgeSafetyTheme,
  BadgeWarningTheme,
  BadgeDangerTheme,
} from '../Badge.themes'

/**
 * Цветная метка для статуса или тарифа. Для чисел возьмите `CounterBadge`.
 *
 * Есть шесть тем: нейтральная, промо, информационная, успешная, предупреждающая и опасная.
 * Длинный текст обрезается многоточием.
 *
 * Импорт: `import { Badge, BadgeNeutralTheme } from '@flysk-tech/amocrm-kommo-vue-ui-kit'`
 */
const meta = {
  title: 'Components/Badge',
  component: Badge,
  argTypes: {
    theme: { control: 'object', description: 'Объект с CSS переменными темы' },
  },
} satisfies Meta<typeof Badge>

export default meta

type Story = StoryObj

export const Default: Story = {
  render: () => ({
    components: { Badge },
    setup() { return { BadgeNeutralTheme } },
    template: '<Badge :theme="BadgeNeutralTheme">Черновик</Badge>',
  }),
}

export const Promo: Story = {
  render: () => ({
    components: { Badge },
    setup() { return { BadgePromoTheme } },
    template: '<Badge :theme="BadgePromoTheme">Новое</Badge>',
  }),
}

export const Info: Story = {
  render: () => ({
    components: { Badge },
    setup() { return { BadgeInfoTheme } },
    template: '<Badge :theme="BadgeInfoTheme">В работе</Badge>',
  }),
}

export const Safety: Story = {
  render: () => ({
    components: { Badge },
    setup() { return { BadgeSafetyTheme } },
    template: '<Badge :theme="BadgeSafetyTheme">Оплачено</Badge>',
  }),
}

export const Warning: Story = {
  render: () => ({
    components: { Badge },
    setup() { return { BadgeWarningTheme } },
    template: '<Badge :theme="BadgeWarningTheme">Заканчивается</Badge>',
  }),
}

export const Danger: Story = {
  render: () => ({
    components: { Badge },
    setup() { return { BadgeDangerTheme } },
    template: '<Badge :theme="BadgeDangerTheme">Просрочено</Badge>',
  }),
}
