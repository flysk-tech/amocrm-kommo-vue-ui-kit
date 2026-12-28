import { describe, it, expect } from 'vitest'
import { render, fireEvent } from '@testing-library/vue'
import Callout from '../Callout.vue'
import { CalloutInfoTheme } from '../Callout.themes'

const renderCallout = (props: Record<string, unknown> = {}, slots: Record<string, string> = {}) =>
  render(Callout, {
    props: { theme: CalloutInfoTheme, ...props },
    slots: { default: 'Message', ...slots },
  })

describe('Callout close cross', () => {
  it('is not rendered by default', () => {
    const { queryByRole } = renderCallout()

    expect(queryByRole('button')).toBeNull()
  })

  it('emits close on click and keeps the callout', async () => {
    const { getByRole, getByText, emitted } = renderCallout({ isClosable: true })

    await fireEvent.click(getByRole('button', { name: 'Закрыть' }))

    expect(emitted().close).toHaveLength(1)
    expect(getByText('Message')).toBeInTheDocument()
  })

  it('works together with the action slot', () => {
    const { getByRole, getByText } = renderCallout({ isClosable: true }, { action: 'Pay' })

    expect(getByRole('button', { name: 'Закрыть' })).toBeInTheDocument()
    expect(getByText('Pay')).toBeInTheDocument()
  })
})
