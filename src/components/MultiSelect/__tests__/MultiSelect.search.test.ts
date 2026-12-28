import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import MultiSelect from '../MultiSelect.vue'
import MultiSelectList from '../components/List/MultiSelectList.vue'
import MultiSelectSearch from '../components/Search/Search.vue'
import MultiSelectGroup from '../components/Group/Group.vue'
import MultiSelectItem from '../components/Item/Item.vue'

const items = [
  { value: 1, option: 'Александр', group: 'sales' },
  { value: 2, option: 'Свои люди', group: 'sales' },
  { value: 3, option: 'Борис', group: 'sales' },
]
const group = { id: 'sales', label: 'Отдел продаж' }

const mountSelect = () => {
  const onChange = vi.fn()
  const wrapper = mount(
    {
      components: { MultiSelect, MultiSelectList, MultiSelectSearch, MultiSelectGroup, MultiSelectItem },
      setup: () => ({ items, group, onChange }),
      template: `
        <MultiSelect :theme="{}" :items="items" :is-default-open="true" group-selectable @change="onChange">
          <MultiSelectList :theme="{}">
            <MultiSelectSearch :theme="{}" />
            <MultiSelectGroup :group="group" :theme="{}">
              <MultiSelectItem v-for="item in items" :key="item.value" :item="item" :theme="{}" />
            </MultiSelectGroup>
          </MultiSelectList>
        </MultiSelect>
      `,
    },
    { attachTo: document.body }
  )
  const search = async (query: string) => {
    await wrapper.find('input[type="text"]').setValue(query)
    await nextTick()
  }
  const press = async (code: string) => {
    await wrapper.find('ul[role="listbox"]').trigger('keydown', { code })
  }
  const selected = () => onChange.mock.lastCall?.[0].map((item: { value: number }) => item.value)

  return { wrapper, onChange, search, press, selected }
}

describe('MultiSelect with a search query', () => {
  it('selects only shown items from the keyboard', async () => {
    const { search, press, selected } = mountSelect()

    await search('свои')
    await press('ArrowDown')
    await press('Enter')

    expect(selected()).toEqual([2])
  })

  it('ignores Enter when the highlighted item becomes hidden', async () => {
    const { search, press, onChange } = mountSelect()

    await press('ArrowDown')
    await search('свои')
    await press('Enter')

    expect(onChange).not.toHaveBeenCalled()
  })

  it('selects only shown items with the group checkbox', async () => {
    const { wrapper, search, selected } = mountSelect()
    const header = () => wrapper.find('[title="Отдел продаж"]')

    await search('свои')
    await header().trigger('click')

    expect(selected()).toEqual([2])
  })

  it('keeps hidden items selected when the group is unchecked', async () => {
    const { wrapper, search, selected } = mountSelect()
    const header = () => wrapper.find('[title="Отдел продаж"]')

    await header().trigger('click')
    await search('свои')
    await header().trigger('click')

    expect(selected()).toEqual([1, 3])
  })
})
