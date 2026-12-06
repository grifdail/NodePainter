import { IconColorFilter } from "@tabler/icons-react";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";
import { generateShaderCodeFromNodeData } from "../../Utils/graph/execution/generateShaderCodeFromNodeData";
import { White } from "../../Utils/math/colorUtils";

export const SetAlphaNode: NodeDefinition = {
    id: "Color/SetAlpha",
    label: "Set Alpha",
    description: "Set the transparency of a color",
    icon: IconColorFilter,
    tags: ["Color"],
    dataInputs: [
        { id: "color", type: "color", defaultValue: White() },
        Port.slider("alpha", 1),
    ],
    dataOutputs: [{ id: "out", type: "color", defaultValue: 1 }],

    codeBlockType: "expression",
    settings: [],
    getData: (portId, node, context) => {
        const color = context.getInputValueColor(node, "color");
        const alpha = context.getInputValueNumber(node, "alpha");
        return [color[0], color[1], color[2], alpha];
    },
    getShaderCode(node, context) {
        return generateShaderCodeFromNodeData(node, context, "out", ["color", "alpha"], ({ color, alpha }) => `vec4(${color}.rgb, ${alpha})`);
    },
};
