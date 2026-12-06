import { IconMathFunction } from "@tabler/icons-react";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { portTypesWithTags } from "../../../Types/PortTypeDefinitions";
import { generateOnChangeType } from "../../../Utils/graph/definition/changeTypeGenerator";
import { enforceCorrectVectorTypeForNode } from "../../../Utils/graph/execution/enforceCorrectVectorTypeForNode";
import { generateShaderCodeFromNodeData } from "../../../Utils/graph/execution/generateShaderCodeFromNodeData";

export const FloorNode: NodeDefinition = {
    id: "Math/Advanced/Floor",
    description: "Round down a number to the largest interger smaller or equal to itself.",
    icon: IconMathFunction,
    tags: ["Math", "Vector"],
    dataInputs: [
        {
            id: "x",
            type: "number",
            defaultValue: 0,
        },
    ],
    dataOutputs: [
        {
            id: "out",
            type: "number",
            defaultValue: 0,
        },
    ],

    codeBlockType: "expression",
    settings: [],
    ...generateOnChangeType(portTypesWithTags(["common", "vector"], ["array"]), ["x"], ["out"]),
    getData: (portId, node, context) => {
        const a = context.getInputValueVector(node, "x");
        return enforceCorrectVectorTypeForNode(
            node,
            a.map((value) => Math.floor(value))
        );
    },
    getShaderCode(node, context) {
        return generateShaderCodeFromNodeData(node, context, "out", ["x"], ({ x }) => `floor(${x})`);
    },
};
