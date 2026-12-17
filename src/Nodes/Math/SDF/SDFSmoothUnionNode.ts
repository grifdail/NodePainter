import { IconLine } from "@tabler/icons-react";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { Port } from "../../../Types/PortTypeGenerator";

export const SDFSmoothUnionNode: NodeDefinition = {
    id: "Math/SDF/SmoothUnion",
    alias: "Smooth Minimum SDF",
    label: "Smooth Union",
    description: "Approximate the minimum value of two value. Usefull in SDF.",
    icon: IconLine,
    featureLevel: 0,
    tags: ["Math", "Geometry", "SDF"],
    dataInputs: [
        Port.number("a", 0),
        Port.number("b", 0),
        Port.number("k", 0.01),
    ],
    dataOutputs: [
        Port.number("out"),
    ],
    settings: [],
    codeBlockType: "expression",
    getData: (portId, node, context) => {
        const a = context.getInputValueNumber(node, "a");
        const b = context.getInputValueNumber(node, "b");
        const k = context.getInputValueNumber(node, "k");

        return smoothUnion(a, b, k)
    },
};


export function smoothUnion(a: number, b: number, k: number) {
    k *= 4.0;
    const h = Math.max(k - Math.abs(a - b), 0.0);
    return Math.min(a, b) - h * h * 0.25 / k;
}