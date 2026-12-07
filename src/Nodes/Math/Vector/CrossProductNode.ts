import { IconArrowUpRightCircle } from "@tabler/icons-react";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { Port } from "../../../Types/PortTypeGenerator";
import { generateShaderCodeFromNodeData } from "../../../Utils/graph/execution/generateShaderCodeFromNodeData";
import { vectorCrossProduct } from "../../../Utils/math/vectorUtils";

export const CrossProductNode: NodeDefinition = {
    id: "Math/Vector/CrossProduct",
    description: "Return the dot product of two vector",
    icon: IconArrowUpRightCircle,
    tags: ["Vector"],
    dataInputs: [
        Port.vector3("a"),
        Port.vector3("b"),
    ],
    dataOutputs: [
        Port.vector3("out"),
    ],

    codeBlockType: "expression",
    settings: [],
    getData: (portId, node, context) => {
        const a = context.getInputValueVector3(node, "a");
        const b = context.getInputValueVector3(node, "b");
        return vectorCrossProduct(a, b);
    },
    getShaderCode(node, context) {
        return generateShaderCodeFromNodeData(node, context, "dot", ["a", "b"], ({ a, b }) => `dot(${a}, ${b})`);
    },
};
