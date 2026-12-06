import { IconArrowUpRightCircle } from "@tabler/icons-react";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { portTypesWithTags } from "../../../Types/PortTypeDefinitions";
import { createVector2 } from "../../../Types/vectorDataType";
import { generateOnChangeType } from "../../../Utils/graph/definition/changeTypeGenerator";
import { generateShaderCodeFromNodeData } from "../../../Utils/graph/execution/generateShaderCodeFromNodeData";
import { vectorSquareMagnitude } from "../../../Utils/math/vectorUtils";

export const SquareMagnitudeNode: NodeDefinition = {
    id: "Math/Vector/SquareMagnitude",
    description: "Return the squared length of a vector",
    alias: "Square Length",
    icon: IconArrowUpRightCircle,
    tags: ["Vector"],
    dataInputs: [
        {
            id: "vec",
            type: "vector2",
            defaultValue: createVector2(),
        },
    ],
    dataOutputs: [
        {
            id: "length",
            type: "number",
            defaultValue: 0,
        },
    ],

    codeBlockType: "expression",
    settings: [],
    ...generateOnChangeType(portTypesWithTags(["common", "vector"], ["array"]), ["vec"], []),
    getData: (portId, node, context) => {
        const vec = context.getInputValueVector(node, "vec");
        return vectorSquareMagnitude(vec);
    },
    getShaderCode(node, context) {
        return generateShaderCodeFromNodeData(node, context, "length", ["vec"], ({ vec }) => `dot(${vec},${vec})`);
    },
};
