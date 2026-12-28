import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/vue'
import { nextTick } from 'vue'
import * as kit from '@/index'

/** Compound components must be assemblable from the package root only. */
describe('compound components assembled from root exports', () => {
  it('CheckboxGroup: group-bound checkbox reports state to the group', async () => {
    const calls: unknown[] = []
    render({
      components: {
        CheckboxGroup: kit.CheckboxGroup,
        ItemRoot: kit.CheckboxGroupItemRoot,
        GroupCheckbox: kit.CheckboxGroupCheckbox,
      },
      setup: () => ({ kit, onChange: (values: unknown) => calls.push(values) }),
      template: `
        <CheckboxGroup :theme="kit.CheckboxGroupTheme" :onChange="onChange">
          <ItemRoot :theme="kit.CheckboxGroupItemRootTheme" name="calls" value="calls">
            <GroupCheckbox :theme="kit.CheckboxLightTheme" />
          </ItemRoot>
        </CheckboxGroup>
      `,
    })

    await fireEvent.click(screen.getByRole('checkbox'))
    await nextTick()

    expect(screen.getByRole('checkbox')).toBeChecked()
    expect(calls.length).toBeGreaterThan(0)
  })

  it('FilterTabs: reset button clears the selection', async () => {
    const calls: string[][] = []
    render({
      components: {
        FilterTabs: kit.FilterTabs,
        ItemRoot: kit.ItemRoot,
        Tab: kit.Tab,
        ItemRootReset: kit.ItemRootReset,
        TabReset: kit.TabReset,
      },
      setup: () => ({ kit, onChange: (values: string[]) => calls.push([...values]) }),
      template: `
        <FilterTabs :theme="kit.FilterTabsTheme" @change="onChange">
          <ItemRootReset :theme="kit.FilterTabsItemRootTheme">
            <TabReset :theme="kit.TabPrimaryTheme">All</TabReset>
          </ItemRootReset>
          <ItemRoot :theme="kit.FilterTabsItemRootTheme" name="calls" :isDefaultActive="true">
            <Tab :theme="kit.TabPrimaryTheme">Calls</Tab>
          </ItemRoot>
        </FilterTabs>
      `,
    })

    await fireEvent.click(screen.getByText('All'))

    expect(calls.at(-1)).toEqual([])
  })
})
