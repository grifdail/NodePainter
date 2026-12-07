import { IconColorFilter } from "@tabler/icons-react";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { Port } from "../../../Types/PortTypeGenerator";
import { Color } from "../../../Types/vectorDataType";

export const GradientFromArrayNode: NodeDefinition = {
    id: "Color/Gradient/FromArray",
    label: "Gradient from Array",
    description: "Generate Gradient from the color in a array, spaced evenly",
    icon: IconColorFilter,
    tags: ["Color"],
    dataInputs: [
        Port["array-color"]("array")
    ],
    dataOutputs: [
        Port.gradient()
    ],

    codeBlockType: "expression",
    settings: [],
    getData: (portId, node, context) => {
        const data = context.getInputValue(node, "array", "array-color") as Color[];
        if (data.length === 0) {
            return [];
        }
        return data.map((color, i) => ({ pos: i / (data.length - 1), color }));
    },
};
