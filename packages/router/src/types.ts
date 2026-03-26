export type ExtractParam<Segment extends string>
  = Segment extends `:${infer Param}`
    ? Param
    : never

export type ExtractParams<Route extends string>
  = Route extends `${infer Segment}/${infer Rest}`
    ? ExtractParam<Segment> | ExtractParams<Rest>
    : ExtractParam<Route>

export type ParamsFromRoute<Route extends string> = {
  [K in ExtractParams<Route>]: string
}
