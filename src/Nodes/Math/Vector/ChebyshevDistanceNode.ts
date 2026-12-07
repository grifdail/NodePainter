import { IconMathXPlusY } from "@tabler/icons-react";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { portTypesWithTags } from "../../../Types/PortTypeDefinitions";
import { Port } from "../../../Types/PortTypeGenerator";
import { generateOnChangeType } from "../../../Utils/graph/definition/changeTypeGenerator";

export const ChebyshevDistance: NodeDefinition = {
    id: "Math/Vector/ChebyshevDistance",
    description: "Return the maximum of the distance of each coordinate",
    icon: IconMathXPlusY,
    featureLevel: 90,
    tags: ["Math", "Vector"],
    dataInputs: [
        Port.vector2("a"),
        Port.vector2("b"),
    ],
    dataOutputs: [
        Port.number("out"),
    ],

    codeBlockType: "expression",
    settings: [],
    ...generateOnChangeType(portTypesWithTags(["common", "vector"], ["array"]), ["a", "b"], []),
    getData: (portId, node, context) => {
        const a = context.getInputValueVector(node, "a");
        const b = context.getInputValueVector(node, "b");
        return a.reduce((acc, _, i) => Math.max(acc, Math.abs(a[i] - b[i])), 0);
    },
};
