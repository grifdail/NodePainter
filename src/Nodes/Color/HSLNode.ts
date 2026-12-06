import { IconColorFilter } from "@tabler/icons-react";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";
import { generateShaderCodeFromNodeData } from "../../Utils/graph/execution/generateShaderCodeFromNodeData";
import { clamp01 } from "../../Utils/math/clamp01";
import { hslToRgb } from "../../Utils/math/colorUtils";

export const HSLNode: NodeDefinition = {
    id: "Color/HSL",
    description: "create a color from hue, saturation and lightness",
    icon: IconColorFilter,
    tags: ["Color"],
    dataInputs: [
        Port.slider("hue", 0),
        Port.slider("saturation", 1),
        Port.slider("lightness", 1),
        Port.slider("alpha", 1),
    ],
    dataOutputs: [
        Port.color()
    ],

    codeBlockType: "expression",
    settings: [],
    getData: (portId, node, context) => {
        const hue = context.getInputValueNumber(node, "hue");
        const saturation = context.getInputValueNumber(node, "saturation");
        const lightness = context.getInputValueNumber(node, "lightness");
        const alpha = context.getInputValueNumber(node, "alpha");
        return hslToRgb(hue % 1, clamp01(saturation), clamp01(lightness), alpha);
    },
    shaderRequirement: `
    vec3 hsl2rgb( in vec3 c )
{
    vec3 rgb = clamp( abs(mod(c.x*6.0+vec3(0.0,4.0,2.0),6.0)-3.0)-1.0, 0.0, 1.0 );

    return c.z + c.y * (rgb-0.5)*(1.0-abs(2.0*c.z-1.0));
}`,
    getShaderCode(node, context) {
        return generateShaderCodeFromNodeData(node, context, "color", ["hue", "saturation", "lightness", "alpha"], ({ hue, saturation, lightness, alpha }) => `vec4(hsl2rgb(vec3(${hue},${saturation},${lightness})),${alpha})`);
    },
};
