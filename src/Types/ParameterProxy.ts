export type ParameterProxy = {
    node: string,
    property: string,
    type: "input" | "setting",
    name: string
}

export function areParameterProxyEquals(e: ParameterProxy, p: ParameterProxy): unknown {
    return e.type === p.type && e.node === p.node && e.property === p.property;
}