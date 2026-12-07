import { IconArrowUpRightCircle } from "@tabler/icons-react";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { portTypesWithTags } from "../../../Types/PortTypeDefinitions";
import { Port } from "../../../Types/PortTypeGenerator";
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
        Port.vector2("vec"),
        Port.number("magnitude", 1),
    ],
    dataOutputs: [
        Port.vector2("out"),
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
