import { IconArrowUpRightCircle } from "@tabler/icons-react";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { portTypesWithTags } from "../../../Types/PortTypeDefinitions";
import { Port } from "../../../Types/PortTypeGenerator";
import { generateOnChangeType } from "../../../Utils/graph/definition/changeTypeGenerator";
import { generateShaderCodeFromNodeData } from "../../../Utils/graph/execution/generateShaderCodeFromNodeData";
import { vectorDotProduct } from "../../../Utils/math/vectorUtils";

export const DotProductNode: NodeDefinition = {
    id: "Math/Vector/DotProduct",
    description: "Return the dot product of two vector",
    icon: IconArrowUpRightCircle,
    tags: ["Vector"],
    dataInputs: [
        Port.vector2("a"),
        Port.vector2("b"),
    ],
    dataOutputs: [
        Port.number("dot"),
    ],

    codeBlockType: "expression",
    settings: [],
    ...generateOnChangeType(portTypesWithTags(["common", "true-vector"], ["array"]), ["a", "b"], []),
    getData: (portId, node, context) => {
        const a = context.getInputValueVector(node, "a");
        const b = context.getInputValueVector(node, "b");
        return vectorDotProduct(a, b);
    },
    getShaderCode(node, context) {
        return generateShaderCodeFromNodeData(node, context, "dot", ["a", "b"], ({ a, b }) => `dot(${a}, ${b})`);
    },
};
