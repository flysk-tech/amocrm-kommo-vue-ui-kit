import { Fragment, type VNode } from 'vue'

/** Unwraps fragments produced by `v-for` and forwarded slots. */
export const flattenVNodes = (vnodes: VNode[]): VNode[] =>
  vnodes.flatMap((vnode) =>
    vnode.type === Fragment ? flattenVNodes(vnode.children as VNode[]) : [vnode]
  )
