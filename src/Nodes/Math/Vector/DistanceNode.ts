import { IconMathXPlusY } from "@tabler/icons-react";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { portTypesWithTags } from "../../../Types/PortTypeDefinitions";
import { Port } from "../../../Types/PortTypeGenerator";
import { generateOnChangeType } from "../../../Utils/graph/definition/changeTypeGenerator";
import { generateShaderCodeFromNodeData } from "../../../Utils/graph/execution/generateShaderCodeFromNodeData";
import { vectorDistance } from "../../../Utils/math/vectorUtils";

export const DistanceNode: NodeDefinition = {
    id: "Math/Vector/Distance",
    description: "Return the distance between two value",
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
        return vectorDistance(a, b);
    },
    getShaderCode(node, context) {
        return generateShaderCodeFromNodeData(node, context, "out", ["a", "b"], ({ a, b }) => `(${a} - ${b}).length`);
    },
};
