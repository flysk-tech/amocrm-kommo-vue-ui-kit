import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/vue'
import userEvent from '@testing-library/user-event'
import { ref } from 'vue'
import * as kit from '@/index'
import type { SelectItem } from '../Select.types'

const items: SelectItem[] = [
  { value: 'a', option: 'Option A' },
  { value: 'b', option: 'Option B' },
  { value: 'c', option: 'Option C' },
]

const renderSelect = (options: { initial?: SelectItem; controlledOpen?: boolean } = {}) => {
  const onChange = vi.fn()
  const onOpenChange = vi.fn()

  render({
    components: {
      Select: kit.Select,
      SelectTrigger: kit.SelectTrigger,
      SelectValue: kit.SelectValue,
      SelectList: kit.SelectList,
      SelectItem: kit.SelectItem,
    },
    setup() {
      const value = ref(options.initial)
      const isOpen = ref(false)
      return {
        kit,
        items,
        value,
        isOpen,
        controlled: options.controlledOpen,
        handleChange: (item: SelectItem) => {
          onChange(item)
          value.value = item
          isOpen.value = false
        },
        handleOpenChange: (open: boolean) => {
          onOpenChange(open)
          isOpen.value = open
        },
      }
    },
    template: `
      <Select
        :theme="kit.SelectRootTheme"
        :value="value"
        v-bind="controlled ? { isOpen } : {}"
        @change="handleChange"
        @openChange="handleOpenChange"
      >
        <SelectTrigger :theme="kit.SelectButtonLightTheme">
          <SelectValue placeholder="Pick" />
        </SelectTrigger>
        <SelectList :theme="kit.SelectListTheme">
          <SelectItem v-for="(item, index) in items" :key="item.value" :theme="kit.SelectItemTheme" :item="item" :index="index" />
        </SelectList>
      </Select>
    `,
  })

  return { onChange, onOpenChange, user: userEvent.setup(), trigger: screen.getByRole('button') }
}

describe('Select keyboard', () => {
  it('selects the next item with ArrowDown and Enter', async () => {
    const { user, trigger, onChange } = renderSelect({ initial: items[0] })

    await user.click(trigger)
    await user.keyboard('{ArrowDown}{Enter}')

    expect(onChange).toHaveBeenCalledExactlyOnceWith(items[1])
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
    expect(trigger).toHaveTextContent('Option B')
  })

  it('moves up and stops at the edges', async () => {
    const { user, trigger, onChange } = renderSelect({ initial: items[2] })

    await user.click(trigger)
    await user.keyboard('{ArrowDown}{ArrowUp}{ArrowUp}{ArrowUp}{Enter}')

    expect(onChange).toHaveBeenCalledExactlyOnceWith(items[0])
  })

  it('works without a selected value and when opened by the keyboard', async () => {
    const { user, trigger, onChange } = renderSelect()

    trigger.focus()
    await user.keyboard('{Enter}')
    await user.keyboard('{ArrowDown}{ArrowDown}{Enter}')

    expect(onChange).toHaveBeenCalledExactlyOnceWith(items[1])
  })

  it('starts from the selected item again after closing without a choice', async () => {
    const { user, trigger, onChange } = renderSelect({ initial: items[0] })

    await user.click(trigger)
    await user.keyboard('{ArrowDown}{ArrowDown}{Escape}')
    await user.click(trigger)
    await user.keyboard('{Enter}')

    expect(onChange).toHaveBeenCalledExactlyOnceWith(items[0])
  })
})

describe('Select with a controlled isOpen', () => {
  it('emits openChange so that the trigger opens and Escape closes the list', async () => {
    const { user, trigger, onOpenChange } = renderSelect({ controlledOpen: true })

    await user.click(trigger)
    expect(onOpenChange).toHaveBeenLastCalledWith(true)
    expect(screen.getByRole('list')).toBeInTheDocument()

    await user.keyboard('{Escape}')
    expect(onOpenChange).toHaveBeenLastCalledWith(false)
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
  })
})
