import { h, toRaw, type FunctionalComponent } from 'vue'
import type { AnySelectItem } from '../../Select.types'

/** Tooltip of an item: its `title`, otherwise the string `option`. */
export const getSelectItemTitle = (item: AnySelectItem): string | undefined => {
  if (item.title) return item.title

  return typeof item.option === 'string' ? item.option : undefined
}

/** Renders `item.option`: a string as text, a VNode or a component as is. */
const OptionContent: FunctionalComponent<{ item: AnySelectItem }> = ({ item }) => {
  // The item may come wrapped in a reactive proxy, a component must be rendered raw
  const content = toRaw(item.option)

  return typeof content === 'string' ? content : h(content)
}

OptionContent.props = ['item']

export default OptionContent
