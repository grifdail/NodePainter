import { IconColorFilter } from "@tabler/icons-react";
import convert from "color-convert";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";
import { createColor } from "../../Types/vectorDataType";

export const CMYKNode: NodeDefinition = {
    id: "Color/CMYK",
    description: "create a color from cyan, magenta, yellow and black",
    icon: IconColorFilter,
    tags: ["Color"],
    dataInputs: [
        Port.slider("cyan", 1),
        Port.slider("magenta", 1),
        Port.slider("yellow", 1),
        Port.slider("black", 0.5),
        Port.slider("alpha", 0.5),
    ],
    dataOutputs: [{ id: "color", type: "color", defaultValue: 1 }],

    codeBlockType: "expression",
    settings: [],
    getData: (portId, node, context) => {
        const cyan = context.getInputValueNumber(node, "cyan");
        const magenta = context.getInputValueNumber(node, "magenta");
        const yellow = context.getInputValueNumber(node, "yellow");
        const black = context.getInputValueNumber(node, "black");
        const alpha = context.getInputValueNumber(node, "alpha");
        const base = convert.cmyk.rgb.raw(cyan * 100, magenta * 100, yellow * 100, black * 100);
        return createColor(base[0] / 255, base[1] / 255, base[2] / 255, alpha);
    },
};
