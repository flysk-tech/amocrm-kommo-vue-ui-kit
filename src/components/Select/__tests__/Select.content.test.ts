import { describe, it, expect } from 'vitest'
import { render, fireEvent } from '@testing-library/vue'
import { defineComponent, h, ref, nextTick } from 'vue'
import Select from '../Select.vue'
import SelectTrigger from '../components/Button/Button.vue'
import SelectList from '../components/List/SelectList.vue'
import SelectItemComp from '../components/Item/Item.vue'
import SelectValue from '../components/Value/Value.vue'
import { SelectRootTheme } from '../Select.themes'
import { SelectItemTheme } from '../components/Item'
import { SelectButtonLightTheme } from '@/components/SelectButton'
import { ListTheme } from '@/components/List'
import type { SelectItem } from '../Select.types'

const Badge = defineComponent({ render: () => h('b', 'Component label') })

const items: SelectItem[] = [
  { value: 'text', option: 'Text label' },
  { value: 'titled', option: 'Short', title: 'Full text' },
  { value: 'vnode', option: h('em', 'VNode label'), title: 'VNode title' },
  { value: 'component', option: Badge, title: 'Component title' },
]

const renderSelect = (defaultValue?: SelectItem, itemSlot = '') =>
  render(
    defineComponent({
      components: { Select, SelectTrigger, SelectList, SelectItemComp, SelectValue },
      setup: () => ({
        items: ref(items),
        defaultValue,
        SelectRootTheme,
        SelectItemTheme,
        SelectButtonLightTheme,
        ListTheme,
      }),
      template: `
        <Select :theme="SelectRootTheme" :defaultValue="defaultValue" :isDefaultOpen="true">
          <SelectTrigger :theme="SelectButtonLightTheme">
            <SelectValue placeholder="Nothing" />
          </SelectTrigger>
          <SelectList :theme="ListTheme">
            <SelectItemComp
              v-for="(item, index) in items"
              :key="item.value"
              :theme="SelectItemTheme"
              :item="item"
              :index="index"
            >${itemSlot}</SelectItemComp>
          </SelectList>
        </Select>
      `,
    })
  )

describe('Select titles and custom content', () => {
  it('uses title, falling back to the string option', () => {
    const { container } = renderSelect()
    const titles = Array.from(container.querySelectorAll('li')).map((li) => li.title)

    expect(titles).toEqual(['Text label', 'Full text', 'VNode title', 'Component title'])
  })

  it('renders a VNode and a component in the list', () => {
    const { container } = renderSelect()

    expect(container.querySelector('li em')?.textContent).toBe('VNode label')
    expect(container.querySelector('li b')?.textContent).toBe('Component label')
  })

  it('renders the selected content and its title in the trigger', async () => {
    const { container } = renderSelect()
    const trigger = container.querySelector('button') as HTMLButtonElement

    expect(trigger.hasAttribute('title')).toBe(false)
    expect(trigger.textContent).toContain('Nothing')

    await fireEvent.click(container.querySelectorAll('li')[3])
    await nextTick()

    expect(trigger.querySelector('b')?.textContent).toBe('Component label')
    expect(trigger.title).toBe('Component title')
  })

  it('renders a component passed as defaultValue', () => {
    const { container } = renderSelect(items[3])

    expect(container.querySelector('button b')?.textContent).toBe('Component label')
  })

  it('leaves the tooltip of an item with custom content to the parent', () => {
    const { container } = renderSelect(undefined, 'Custom')

    expect(container.querySelector('li')?.hasAttribute('title')).toBe(false)
  })
})
