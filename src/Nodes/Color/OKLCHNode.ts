import { IconColorFilter } from "@tabler/icons-react";
import convert from "color-convert";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";
import { createColor } from "../../Types/vectorDataType";

export const OKLCHNode: NodeDefinition = {
    id: "Color/OKLCH",
    description: "create a color from perception based Lightness, chroma and hue",
    icon: IconColorFilter,
    tags: ["Color"],
    dataInputs: [
        Port.slider("lightness", 50, 0, 100),
        Port.slider("chroma", 32, 0, 32),
        Port.slider("hue", 0, 0, 360),
        Port.slider("alpha", 1),
    ],
    dataOutputs: [{ id: "color", type: "color", defaultValue: 1 }],

    codeBlockType: "expression",
    settings: [],
    getData: (portId, node, context) => {
        const hue = context.getInputValueNumber(node, "hue");
        const chroma = context.getInputValueNumber(node, "chroma");
        const lightness = context.getInputValueNumber(node, "lightness");
        const alpha = context.getInputValueNumber(node, "alpha");
        const result = (convert as any).oklch.rgb(lightness, chroma, hue);
        return createColor(result[0] / 255, result[1] / 255, result[2] / 255, alpha);
    },
};
