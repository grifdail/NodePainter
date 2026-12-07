import { IconMathFunction } from "@tabler/icons-react";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { PortTypeDefinitions, portTypesWithProperty } from "../../../Types/PortTypeDefinitions";
import { Port } from "../../../Types/PortTypeGenerator";
import { generateOnChangeType } from "../../../Utils/graph/definition/changeTypeGenerator";
import { generateShaderCodeFromNodeData } from "../../../Utils/graph/execution/generateShaderCodeFromNodeData";

export const LerpNode: NodeDefinition = {
    id: "Math/Interpolation/Lerp",
    alias: "Mix",
    description: "interpolate between 2 vector",
    icon: IconMathFunction,
    featureLevel: 50,
    tags: ["Math", "Vector"],
    dataInputs: [
        Port.vector2("from", 0),
        Port.vector2("to", 1),
        Port.slider("t", 0.5),
    ],
    dataOutputs: [
        Port.vector2("result")
    ],
    codeBlockType: "expression",
    settings: [],
    ...generateOnChangeType(portTypesWithProperty("lerpOperator"), ["from", "to"], ["result"]),
    getData: (portId, node, context) => {
        const t = context.getInputValueNumber(node, "t");
        const a = context.getInputValue(node, "from", node.selectedType);
        const b = context.getInputValue(node, "to", node.selectedType);
        const operator = PortTypeDefinitions[node.selectedType].lerpOperator;
        return operator ? operator(a, b, t) : PortTypeDefinitions[node.selectedType].createDefaultValue();
    },
    getShaderCode(node, context) {
        return generateShaderCodeFromNodeData(node, context, "result", ["from", "to", "t"], ({ from, to, t }) => `mix(${from}, ${to}, ${t})`);
    },
};
