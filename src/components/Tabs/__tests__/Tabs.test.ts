import { describe, it, expect, afterEach } from 'vitest'
import { mount, type VueWrapper } from '@vue/test-utils'
import { defineComponent, nextTick } from 'vue'
import { Tabs, TabsList, TabsTrigger, TabsContent, TabsPrimaryTheme } from '@/components'

let wrapper: VueWrapper | undefined

const mountTabs = (attrs = '', data: Record<string, unknown> = {}) => {
  const component = defineComponent({
    components: { Tabs, TabsList, TabsTrigger, TabsContent },
    data: () => ({
      theme: TabsPrimaryTheme,
      values: ['general', 'team', 'bots'],
      changes: [] as string[],
      active: 'general',
      ...data,
    }),
    template: `
      <Tabs :theme="theme" ${attrs} @change="changes.push($event)">
        <TabsList>
          <TabsTrigger v-for="value in values" :key="value" :value="value">{{ value }}</TabsTrigger>
        </TabsList>
        <TabsContent v-for="value in values" :key="value" :value="value">
          <input :aria-label="value" />
        </TabsContent>
      </Tabs>
    `,
  })

  wrapper = mount(component, { attachTo: document.body })
  return wrapper
}

const tabs = () => wrapper!.findAll('[role="tab"]')
const selected = () => tabs().map((tab) => tab.attributes('aria-selected'))
const changes = () => (wrapper!.vm as unknown as { changes: string[] }).changes

describe('Tabs', () => {
  afterEach(() => {
    wrapper?.unmount()
    wrapper = undefined
  })

  it('links tabs with panels and shows only the active content', async () => {
    mountTabs('default-value="general"')
    await nextTick()
    const panels = wrapper!.findAll('[role="tabpanel"]')

    expect(tabs()[0].attributes('aria-controls')).toBe(panels[0].attributes('id'))
    expect(panels[0].attributes('aria-labelledby')).toBe(tabs()[0].attributes('id'))
    expect(panels[0].find('input').exists()).toBe(true)
    expect(panels[1].find('input').exists()).toBe(false)
    expect(panels[1].attributes('hidden')).toBeDefined()
    expect(tabs().map((tab) => tab.attributes('tabindex'))).toEqual(['0', '-1', '-1'])
  })

  it('selects a tab on click and does not report the active one again', async () => {
    mountTabs('default-value="general"')

    await tabs()[1].trigger('click')
    await tabs()[1].trigger('click')

    expect(selected()).toEqual(['false', 'true', 'false'])
    expect(changes()).toEqual(['team'])
  })

  it('works with v-model', async () => {
    mountTabs('v-model="active"')

    await tabs()[2].trigger('click')
    expect((wrapper!.vm as unknown as { active: string }).active).toBe('bots')

    await wrapper!.setData({ active: 'team' })
    expect(selected()).toEqual(['false', 'true', 'false'])
  })

  it('moves with the arrows, Home and End and wraps around', async () => {
    mountTabs('default-value="general"')
    tabs()[0].element.focus()

    const press = async (key: string) => {
      const focused = document.activeElement as HTMLElement
      focused.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }))
      await nextTick()
      return document.activeElement?.textContent?.trim()
    }

    expect(await press('ArrowLeft')).toBe('bots')
    expect(await press('ArrowRight')).toBe('general')
    expect(await press('End')).toBe('bots')
    expect(await press('Home')).toBe('general')
    expect(selected()).toEqual(['true', 'false', 'false'])
    expect(changes()).toEqual(['bots', 'general', 'bots', 'general'])
  })

  it('does not select on focus in manual mode', async () => {
    mountTabs('default-value="general" activation-mode="manual"')

    tabs()[1].element.focus()
    await nextTick()
    expect(changes()).toEqual([])

    await tabs()[1].trigger('click')
    expect(changes()).toEqual(['team'])
  })

  it('keeps tabs reachable by Tab when nothing matches the active value', async () => {
    mountTabs()
    await nextTick()

    expect(tabs().map((tab) => tab.attributes('tabindex'))).toEqual(['0', '0', '0'])
  })

  it('keeps tabs reachable after the active tab is removed', async () => {
    mountTabs('default-value="bots"')

    await wrapper!.setData({ values: ['general', 'team'] })

    expect(tabs().map((tab) => tab.attributes('tabindex'))).toEqual(['0', '0'])
  })

  it('builds valid ids for values with spaces', () => {
    mountTabs('default-value="my tab"', { values: ['my tab'] })

    expect(tabs()[0].attributes('id')).not.toContain(' ')
  })

  it('throws outside of Tabs', () => {
    expect(() => mount(TabsTrigger, { props: { value: 'a' } })).toThrow('within `Tabs`')
  })
})
