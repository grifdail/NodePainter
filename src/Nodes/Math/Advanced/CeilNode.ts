import { IconMathFunction } from "@tabler/icons-react";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { portTypesWithTags } from "../../../Types/PortTypeDefinitions";
import { generateOnChangeType } from "../../../Utils/graph/definition/changeTypeGenerator";
import { enforceCorrectVectorTypeForNode } from "../../../Utils/graph/execution/enforceCorrectVectorTypeForNode";
import { generateShaderCodeFromNodeData } from "../../../Utils/graph/execution/generateShaderCodeFromNodeData";

export const CeilNode: NodeDefinition = {
    id: "Math/Advanced/Ceil",
    description: "Round up a number to the smallest interger larger or equal to itself.",
    icon: IconMathFunction,
    tags: ["Math", "Vector"],
    dataInputs: [
        {
            id: "input",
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
    settings: [],
    ...generateOnChangeType(portTypesWithTags(["common", "vector"], ["array"]), ["input"], ["out"]),
    getData: (portId, node, context) => {
        const a = context.getInputValueVector(node, "input");
        return enforceCorrectVectorTypeForNode(
            node,
            a.map((value) => Math.ceil(value))
        );
    },
    getShaderCode(node, context) {
        return generateShaderCodeFromNodeData(node, context, "out", ["input"], ({ input }) => `ceil(${input})`);
    },
    codeBlockType: "expression",
};
