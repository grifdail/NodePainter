import { IconLine } from "@tabler/icons-react";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { Port } from "../../../Types/PortTypeGenerator";
import { smoothUnion } from "./SDFSmoothUnionNode";

export const SDFSmoothIntersectionNode: NodeDefinition = {
    id: "Math/SDF/SmoothIntersection",
    alias: "Smooth Intersection SDF",
    label: "Smooth Intersection",
    description: "Approximate the maximum value of two value. Usefull in SDF.",
    icon: IconLine,
    featureLevel: 0,
    tags: ["Math", "Geometry", "SDF"],
    dataInputs: [
        Port.number("a", 0),
        Port.number("b", 0),
        Port.number("k", 0),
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

        return -smoothUnion(-a, -b, k)
    },
};
