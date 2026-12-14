import { IconPercentage } from "@tabler/icons-react";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { portTypesWithTags } from "../../../Types/PortTypeDefinitions";
import { createVector2 } from "../../../Types/vectorDataType";
import { generateOnChangeType } from "../../../Utils/graph/definition/changeTypeGenerator";
import { generateShaderCodeFromNodeData } from "../../../Utils/graph/execution/generateShaderCodeFromNodeData";
import { vectorMap } from "../../../Utils/math/vectorUtils";

export const ModuloNode: NodeDefinition = {
    id: "Math/Basic/Modulo",
    description: "Give the remainder of the division of A by B.",
    icon: IconPercentage,
    featureLevel: 100,
    alias: "Plus Addition",
    tags: ["Math", "Vector"],
    dataInputs: [
        {
            id: "a",
            type: "number",
            defaultValue: 0,
        },
        {
            id: "b",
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
    ...generateOnChangeType(portTypesWithTags(["vector", "common"], ["array"]), ["a"], ["out"]),
    getData: (portId, node, context) => {
        const a = context.getInputValue(node, "a", node.selectedType);
        const b = context.getInputValueNumber(node, "b");
        if (node.selectedType === "number") {
            const a = context.getInputValueNumber(node, "a");
            return ((a % b) + b) % b
        } else {
            const a = context.getInputValueVector(node, "a");
            return vectorMap(a, a => ((a % b) + b) % b);
        }

    },
    getShaderCode(node, context) {
        return generateShaderCodeFromNodeData(node, context, "out", ["a", "b"], ({ a, b }) => `mod(mod(${a}, ${b}) + ${b}, ${b})`);
    },
};
