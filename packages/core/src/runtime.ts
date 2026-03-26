import type { VNode } from "./element"

export function app<Model, Msg>(options: {
  init: Model
  update: (model: Model, msg: Msg) => Model
  view: (model: Model) => VNode<Msg>
  mount: string
}): void {
  const { init, update, view, mount } = options
  const anchor = document.querySelector(mount)

  if (!anchor) {
    console.warn(`Kata: cannor find element"${mount}!"`)
    return
  }

  let currentModel = init

  const dispatch = (msg: Msg) => {
    currentModel = update(currentModel, msg)
    anchor.innerHTML = ""
    const newVNode = view(currentModel)
    const newDom = render(newVNode, dispatch)
    anchor.appendChild(newDom)
  }

  const vNode = view(init)
  const dom = render(vNode, dispatch)
  anchor.appendChild(dom)
}

function render<Msg>(
  vnode: VNode<Msg>,
  dispatch: (msg: Msg) => void,
): HTMLElement | Text {
  switch (vnode.kind) {
    case "text": {
      return document.createTextNode(vnode.value)
    }

    case "element": {
      const element = document.createElement(vnode.tag)

      Object.entries(vnode.props).forEach(([key, value]) => {
        if (key.startsWith("on")) {
          const event = key.slice(2).toLowerCase()
          element.addEventListener(event, () => {
            dispatch(value as Msg)
          })
        }
        else {
          element.setAttribute(key, value as string)
        }
      })

      vnode.children.forEach((child) => {
        const childDom = render(child, dispatch)
        element.appendChild(childDom)
      })

      return element
    }
  }
}
