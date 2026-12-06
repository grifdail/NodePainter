import { IconArrowUpRightCircle } from "@tabler/icons-react";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { portTypesWithTags } from "../../../Types/PortTypeDefinitions";
import { createVector2 } from "../../../Types/vectorDataType";
import { generateOnChangeType } from "../../../Utils/graph/definition/changeTypeGenerator";
import { enforceCorrectVectorTypeForNode } from "../../../Utils/graph/execution/enforceCorrectVectorTypeForNode";
import { vectorLimitMagnitude } from "../../../Utils/math/vectorUtils";

export const LimitVectorNode: NodeDefinition = {
    id: "Math/Vector/Limite",
    alias: "clamp",
    description: "Limit a vector magnitude to be bellow or above a specific value",
    icon: IconArrowUpRightCircle,
    featureLevel: 80,
    tags: ["Math", "Vector"],
    dataInputs: [
        {
            id: "vec",
            type: "vector2",
            defaultValue: createVector2(),
        },
        {
            id: "magnitude",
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
        const magnitude = context.getInputValueNumber(node, "magnitude");
        return enforceCorrectVectorTypeForNode(node, vectorLimitMagnitude(a, magnitude));
    },/*
  getShaderCode(node, context) {
    return generateShaderCodeFromNodeData(node, context, "out", ["vec", "scale"], ({ vec, scale }) => `${vec} * ${scale}`);
  },*/
};
