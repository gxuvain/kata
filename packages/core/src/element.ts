export type TextNode = {
  kind: "text"
  value: string
}

type KataProps<T, Msg> = {
  [K in keyof T as K extends `on${infer Event}`
    ? `on${Capitalize<Event>}`
    : K]?: K extends `on${string}`
    ? Msg
    : T[K]
}

export type ElementNode<Tag extends keyof HTMLElementTagNameMap, Msg> = {
  kind: "element"
  tag: Tag
  props: KataProps<HTMLElementTagNameMap[Tag], Msg>
  children: VNode<Msg>[]
}

export type VNode<Msg> = TextNode | ElementNode<keyof HTMLElementTagNameMap, Msg>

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

// TODO: use a script to generate it automatically.
export const el = {
  div: <Msg>(
    props: KataProps<HTMLElementTagNameMap["div"], Msg>,
    children: VNode<Msg>[],
  ) => h<"div", Msg>("div", props, children),

  button: <Msg>(
    props: KataProps<HTMLElementTagNameMap["button"], Msg>,
    children: VNode<Msg>[],
  ) => h<"button", Msg>("button", props, children),

  span: <Msg>(
    props: KataProps<HTMLElementTagNameMap["span"], Msg>,
    children: VNode<Msg>[],
  ) => h<"span", Msg>("span", props, children),

  p: <Msg>(
    props: KataProps<HTMLElementTagNameMap["p"], Msg>,
    children: VNode<Msg>[],
  ) => h<"p", Msg>("p", props, children),

  input: <Msg>(
    props: KataProps<HTMLElementTagNameMap["input"], Msg>,
    children: VNode<Msg>[],
  ) => h<"input", Msg>("input", props, children),
}
