import { test } from '@/tests/e2e/index.playwright'

import BadgePlayground from './BadgePlayground.vue'

test('Badge', async ({
  mount,
  appearance,
  expectScreenshotClippedToContent,
}) => {
  await mount(BadgePlayground, { props: { appearance } })
  await expectScreenshotClippedToContent()
})
