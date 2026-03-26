export type TextNode = {
  kind: "text"
  value: string
}

type KataProps<T, Msg> = {
  [K in keyof T as K extends `on${infer Event}`
    ? `on${Capitalize<Event>}`
    : K]?: K extends `on${string}` ? Msg : T[K];
}

export type ElementNode<Tag extends keyof HTMLElementTagNameMap, Msg> = {
  kind: "element"
  tag: Tag
  props: KataProps<HTMLElementTagNameMap[Tag], Msg>
  children: VNode<Msg>[]
}

export type VNode<Msg>
  = | TextNode
    | ElementNode<keyof HTMLElementTagNameMap, Msg>

export function text(value: string): TextNode {
  return {
    kind: "text",
    value,
  }
}

export function h<Tag extends keyof HTMLElementTagNameMap, Msg>(
  tag: Tag,
  props: KataProps<HTMLElementTagNameMap[Tag], Msg>,
  children: VNode<Msg>[],
): ElementNode<Tag, Msg> {
  return {
    kind: "element",
    tag,
    props,
    children,
  }
}

type Element = {
  [K in keyof HTMLElementTagNameMap]: <Msg>(
    props: KataProps<HTMLElementTagNameMap[K], Msg>,
    children: VNode<Msg>[],
  ) => ElementNode<K, Msg>;
}

export const el = new Proxy({} as Element, {
  get(_target, tag: keyof HTMLElementTagNameMap) {
    return (<Msg>(
      props: KataProps<HTMLElementTagNameMap[typeof tag], Msg>,
      children: VNode<Msg>[],
    ) => h<typeof tag, Msg>(tag, props, children)) as Element[typeof tag]
  },
})
