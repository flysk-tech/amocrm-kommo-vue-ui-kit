import { test } from '@/tests/e2e/index.playwright'

import CounterBadgePlayground from './CounterBadgePlayground.vue'

test('CounterBadge', async ({
  mount,
  appearance,
  expectScreenshotClippedToContent,
}) => {
  await mount(CounterBadgePlayground, { props: { appearance } })
  await expectScreenshotClippedToContent()
})
