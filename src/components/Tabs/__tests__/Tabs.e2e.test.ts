import { test } from '@/tests/e2e/index.playwright'

import TabsPlayground from './TabsPlayground.vue'

test('Tabs', async ({
  mount,
  appearance,
  expectScreenshotClippedToContent,
}) => {
  await mount(TabsPlayground, { props: { appearance } })
  await expectScreenshotClippedToContent()
})
