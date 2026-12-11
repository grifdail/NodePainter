import { IconLine } from "@tabler/icons-react";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { Port } from "../../../Types/PortTypeGenerator";

export const SDFSmoothUnionNode: NodeDefinition = {
    id: "Math/SDF/SmoothUnion",
    label: "SDF Smooth Union",
    description: "Return the signed distance from the point to a circle",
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
        let k = context.getInputValueNumber(node, "k");

        k *= 2.0;
        const x = b - a;
        return 0.5 * (a + b - Math.sqrt(x * x + k * k));
    },
};
