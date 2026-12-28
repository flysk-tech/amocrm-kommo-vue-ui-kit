import { h, toRaw, type Component, type FunctionalComponent } from 'vue'
import type { AnySelectItem } from '../../Select.types'

/** Tooltip of an item: its `title`, otherwise the string `option`. */
export const getSelectItemTitle = (item: AnySelectItem): string | undefined => {
  if (item.title) return item.title

  return typeof item.option === 'string' ? item.option : undefined
}

// Items often come straight from API responses. A component is recognised by its function,
// which JSON cannot carry; anything else, forged VNodes included, is printed as text.
const isComponent = (content: unknown): content is Component => {
  if (typeof content === 'function') return true
  if (typeof content !== 'object' || content === null) return false

  const { render, setup } = content as { render?: unknown; setup?: unknown }

  return typeof render === 'function' || typeof setup === 'function'
}

/** Renders `item.option`: a component as is, any other value as text. */
const OptionContent: FunctionalComponent<{ item: AnySelectItem }> = ({ item }) => {
  // The item may come wrapped in a reactive proxy, a component must be rendered raw
  const content = toRaw(item.option)

  return isComponent(content) ? h(content) : String(content)
}

OptionContent.props = ['item']

export default OptionContent
