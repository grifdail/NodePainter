import { IconPlus } from "@tabler/icons-react";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { PortTypeDefinitions, portTypesWithProperty } from "../../../Types/PortTypeDefinitions";
import { createVector2 } from "../../../Types/vectorDataType";
import { generateOnChangeType } from "../../../Utils/graph/definition/changeTypeGenerator";
import { generateShaderCodeFromNodeData } from "../../../Utils/graph/execution/generateShaderCodeFromNodeData";

export const AdditionNode: NodeDefinition = {
    id: "Math/Basic/Addition",
    description: "Add two value together",
    icon: IconPlus,
    featureLevel: 100,
    alias: "Plus Addition",
    tags: ["Math", "Vector"],
    dataInputs: [
        {
            id: "a",
            type: "vector2",
            defaultValue: createVector2(),
        },
        {
            id: "b",
            type: "vector",
            defaultValue: createVector2(),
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
    ...generateOnChangeType(portTypesWithProperty("additionOperator"), ["a", "b"], ["out"]),
    getData: (portId, node, context) => {
        const a = context.getInputValue(node, "a", node.selectedType);
        const b = context.getInputValue(node, "b", node.selectedType);
        const operator = PortTypeDefinitions[node.selectedType].additionOperator;
        return operator ? operator(a, b) : PortTypeDefinitions[node.selectedType].createDefaultValue();
    },
    getShaderCode(node, context) {
        return generateShaderCodeFromNodeData(node, context, "out", ["a", "b"], ({ a, b }) => `${a} + ${b}`);
    },
};
