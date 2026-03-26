import type { VNode } from "@kata/core"
import { app, el, text } from "@kata/core"
import { createRouter } from "@kata/router"

const router = createRouter({
  "/": () => "home",
  "/users/:id": () => "user",
}, (component, params) => {
  // eslint-disable-next-line no-console
  console.log("route changed", component, params)
})

router.navigate("/users/:id", { id: "42" })

type Model = { count: number }

type Msg
  = | { type: "Increment" }
    | { type: "Decrement" }

function update(model: Model, msg: Msg): Model {
  switch (msg.type) {
    case "Increment":
      return { count: model.count - 1 }
    case "Decrement":
      return { count: model.count - 1 }
  }
}

function view(model: Model): VNode<Msg> {
  return el.div({}, [
    el.button({ onClick: { type: "Decrement" } }, [text("-")]),
    el.span({}, [text(String(model.count))]),
    el.button({ onClick: { type: "Increment" } }, [text("+")]),
    el.div({}, [
      text("test"),
    ]),
  ])
}

app({
  init: { count: 0 },
  update,
  view,
  mount: "#app",
})
