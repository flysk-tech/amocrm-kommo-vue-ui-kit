import { test } from '@/tests/e2e/index.playwright'

import SkeletonPlayground from './SkeletonPlayground.vue'

test('Skeleton', async ({
  mount,
  appearance,
  expectScreenshotClippedToContent,
}) => {
  await mount(SkeletonPlayground, { props: { appearance } })
  await expectScreenshotClippedToContent()
})
