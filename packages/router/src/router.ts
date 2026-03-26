import type { ParamsFromRoute } from "./types"

type Routes = Record<string, unknown>

// eslint-disable-next-line e18e/prefer-static-regex
const PARAM_REGEX = () => /:(\w+)/g

export function createRouter<R extends Routes>(
  routes: R,
  onRouteChange: (component: unknown, params: Record<string, string>) => void,
) {
  const compiledRoutes = Object.entries(routes).map(([route, component]) => ({
    pattern: new RegExp(`^${route.replace(PARAM_REGEX(), "([^/]+)")}$`),
    keys: Array.from(route.matchAll(PARAM_REGEX()), m => m[1]),
    component,
  }))

  const resolve = (url: string) => {
    for (const { pattern, keys, component } of compiledRoutes) {
      const match = url.match(pattern)
      if (match) {
        const params = Object.fromEntries(
          keys.map((key, i) => [key, match[i + 1]]),
        )
        return { component, params }
      }
    }
    return null
  }

  const initial = resolve(window.location.pathname)
  if (initial)
    onRouteChange(initial.component, initial.params)

  window.addEventListener("popstate", () => {
    const current = resolve(window.location.pathname)
    if (current)
      onRouteChange(current.component, current.params)
  })

  return {
    navigate: <Route extends keyof R & string>(
      route: Route,
      params: ParamsFromRoute<Route>,
    ) => {
      const url = route.replace(PARAM_REGEX(), (_, key) => (params as Record<string, string>)[key])
      window.history.pushState({}, "", url)
      const current = resolve(url)
      if (current)
        onRouteChange(current.component, current.params)
    },
    resolve,
  }
}
