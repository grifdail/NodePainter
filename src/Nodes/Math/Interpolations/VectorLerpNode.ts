import { IconMathFunction } from "@tabler/icons-react";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { PortTypeDefinitions, portTypesWithProperty } from "../../../Types/PortTypeDefinitions";
import { createVector2 } from "../../../Types/vectorDataType";
import { generateOnChangeType } from "../../../Utils/graph/definition/changeTypeGenerator";
import { generateShaderCodeFromNodeData } from "../../../Utils/graph/execution/generateShaderCodeFromNodeData";

export const VectorLerpNode: NodeDefinition = {
    id: "Math/Interpolation/VectorLerp",
    alias: "Mix",
    description: "interpolate between 2 vector, using another vector",
    icon: IconMathFunction,
    featureLevel: 50,
    tags: ["Math", "Vector"],
    dataInputs: [
        {
            id: "from",
            type: "vector2",
            defaultValue: createVector2(),
        },
        {
            id: "to",
            type: "vector2",
            defaultValue: createVector2(),
        },
        {
            id: "t",
            type: "number",
            defaultValue: 0.5,
        },
    ],
    dataOutputs: [
        {
            id: "result",
            type: "vector2",
            defaultValue: createVector2(),
        },
    ],

    codeBlockType: "expression",
    settings: [],
    ...generateOnChangeType(portTypesWithProperty("vectorLerpOperator"), ["from", "to", "t"], ["result"]),
    getData: (portId, node, context) => {
        const t = context.getInputValueVector(node, "t");
        const a = context.getInputValueVector(node, "from");
        const b = context.getInputValueVector(node, "to");
        const operator = PortTypeDefinitions[node.selectedType].vectorLerpOperator;
        return operator ? operator(a, b, t) : PortTypeDefinitions[node.selectedType].createDefaultValue();
    },
    getShaderCode(node, context) {
        return generateShaderCodeFromNodeData(node, context, "result", ["from", "to", "t"], ({ from, to, t }) => `mix(${from}, ${to}, ${t})`);
    },
};
