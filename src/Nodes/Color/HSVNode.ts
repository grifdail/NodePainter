import { IconColorFilter } from "@tabler/icons-react";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";
import { generateShaderCodeFromNodeData } from "../../Utils/graph/execution/generateShaderCodeFromNodeData";
import { clamp01 } from "../../Utils/math/clamp01";
import { hsvToRgb } from "../../Utils/math/colorUtils";

export const HSVNode: NodeDefinition = {
    id: "Color/HSV",
    description: "create a color from hue, saturation and value",
    icon: IconColorFilter,
    tags: ["Color"],
    dataInputs: [
        Port.slider("hue", 0),
        Port.slider("saturation", 1),
        Port.slider("value", 1),
        Port.slider("alpha", 1),
    ],
    dataOutputs: [{ id: "color", type: "color", defaultValue: 1 }],

    codeBlockType: "expression",
    settings: [],
    getData: (portId, node, context) => {
        const hue = context.getInputValueNumber(node, "hue");
        const saturation = context.getInputValueNumber(node, "saturation");
        const value = context.getInputValueNumber(node, "value");
        const alpha = context.getInputValueNumber(node, "alpha");
        return hsvToRgb(hue % 1, clamp01(saturation), clamp01(value), alpha);
    },
    shaderRequirement: `vec3 hsv2rgb(vec3 c)
{
    vec4 K = vec4(1.0, 2.0 / 3.0, 1.0 / 3.0, 3.0);
    vec3 p = abs(fract(c.xxx + K.xyz) * 6.0 - K.www);
    return c.z * mix(K.xxx, clamp(p - K.xxx, 0.0, 1.0), c.y);
}`,
    getShaderCode(node, context) {
        return generateShaderCodeFromNodeData(node, context, "color", ["hue", "saturation", "value", "alpha"], ({ hue, saturation, value, alpha }) => `vec4(hsv2rgb(vec3(${hue},${saturation},${value})),${alpha})`);
    },
};
