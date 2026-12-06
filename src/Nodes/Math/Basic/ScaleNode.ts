import { IconMathXy } from "@tabler/icons-react";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { portTypesWithTags } from "../../../Types/PortTypeDefinitions";
import { createVector2 } from "../../../Types/vectorDataType";
import { generateOnChangeType } from "../../../Utils/graph/definition/changeTypeGenerator";
import { enforceCorrectVectorTypeForNode } from "../../../Utils/graph/execution/enforceCorrectVectorTypeForNode";
import { generateShaderCodeFromNodeData } from "../../../Utils/graph/execution/generateShaderCodeFromNodeData";
import { vectorScale } from "../../../Utils/math/vectorUtils";

export const ScaleNode: NodeDefinition = {
    id: "Math/Basic/Scale",
    description: "Multiply a vector by a scalar",
    icon: IconMathXy,
    featureLevel: 80,
    tags: ["Math", "Vector"],
    dataInputs: [
        {
            id: "vec",
            type: "vector2",
            defaultValue: createVector2(),
        },
        {
            id: "scale",
            type: "number",
            defaultValue: 1,
        },
    ],
    dataOutputs: [
        {
            id: "out",
            type: "vector2",
            defaultValue: createVector2(),
        },
    ],

    codeBlockType: "expression",
    settings: [],
    ...generateOnChangeType(portTypesWithTags(["common", "vector"], ["array"]), ["vec"], ["out"]),
    getData: (portId, node, context) => {
        const a = context.getInputValueVector(node, "vec");
        const b = context.getInputValueNumber(node, "scale");
        return enforceCorrectVectorTypeForNode(node, vectorScale(a, b));
    },
    getShaderCode(node, context) {
        return generateShaderCodeFromNodeData(node, context, "out", ["vec", "scale"], ({ vec, scale }) => `${vec} * ${scale}`);
    },
};
