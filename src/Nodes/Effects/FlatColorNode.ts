import { IconPhoto } from "@tabler/icons-react";
import p5 from "p5";
import { ImageData } from "../../Types/ImageData";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";
import { ExecutionContext } from "../../Utils/graph/execution/createExecutionContext";
import { Black, White } from "../../Utils/math/colorUtils";

const KEY_BLUR_SHADER_H = "BLUR_EFFECT_SHADER_H";

export const EFFECT_VERTEX_SHADER = `
// our vertex data
attribute vec3 aPosition;
attribute vec2 aTexCoord;

// lets get texcoords just for fun! 
varying vec2 vTexCoord;

void main() {
  // copy the texcoords
  vTexCoord = aTexCoord;

  // copy the position data into a vec4, using 1.0 as the w component
  vec4 positionVec4 = vec4(aPosition, 1.0);
  positionVec4.xy = positionVec4.xy * 2.0 - 1.0;

  // send the vertex information on to the fragment shader
  gl_Position = positionVec4;
}
`;

const BLUR_FRAGMENT_SHADER = `
precision mediump float;

// texcoords from the vertex shader
varying vec2 vTexCoord;

// our texture coming from p5
uniform sampler2D tex0;

// which way to blur, vec2(1.0, 0.0) is horizontal, vec2(0.0, 1.0) is vertical
uniform float threshold;

uniform vec4 colorPositive;
uniform vec4 colorNegative;

void main() {

  vec2 uv = vTexCoord;
  // the texture is loaded upside down and backwards by default so lets flip it
  uv = 1.0 - uv;

  vec4 baseColor = texture2D(tex0, uv ).xyzw; 
  float sum = (baseColor.x + baseColor.y + baseColor.z) / 3.0 * baseColor.w;

  gl_FragColor = sum > threshold ? colorPositive : colorNegative;
}
`;

export const FlatColorNode: NodeDefinition = {
    id: "Effect/FlatColor",
    label: "Apply Flat Color effect",
    description: "Apply the same color to all pixel above or below a treshold",
    icon: IconPhoto,
    dataInputs: [{ id: "image", type: "image", defaultValue: null }, Port.number("threshold", 0.5), Port.color("color1", White()), Port.color("color2", Black())],
    dataOutputs: [{ id: "output", type: "image", defaultValue: null }],
    tags: ["Image"],

    settings: [],
    getData(portId, node, context) {
        const sourceImage = context.getInputValueImage(node, "image");
        const threshold = context.getInputValueNumber(node, "threshold");
        const color1 = context.getInputValueColor(node, "color1");
        const color2 = context.getInputValueColor(node, "color2");
        if (!sourceImage || !sourceImage.getP5Uniform(context.p5)) {
            return null;
        }
        const keyCache = `${node.id}-image-cache`;
        const sourceImageAsP5Uniform = sourceImage.getP5Uniform(context.p5) as p5.Graphics;
        let shaderV = context.blackboard[keyCache + KEY_BLUR_SHADER_H] as p5.Shader;
        if (!shaderV) {
            shaderV = context.p5.createShader(EFFECT_VERTEX_SHADER, BLUR_FRAGMENT_SHADER);
            context.blackboard[keyCache + KEY_BLUR_SHADER_H] = shaderV;
        }

        const target = getPassBuffer(context, keyCache, sourceImageAsP5Uniform);

        const targetPassImage = target.getP5CompatibleSource(context.p5) as p5.Graphics;

        targetPassImage.clear();
        targetPassImage.shader(shaderV);

        shaderV.setUniform("tex0", sourceImageAsP5Uniform);
        shaderV.setUniform("threshold", threshold);
        shaderV.setUniform("colorPositive", color1);
        shaderV.setUniform("colorNegative", color2);
        targetPassImage.fill("transparent");
        targetPassImage.noStroke();
        targetPassImage.rect(0, 0, sourceImageAsP5Uniform.width, sourceImageAsP5Uniform.height);

        return target;
    },
};
function getPassBuffer(context: ExecutionContext, key: string, image: { width: number; height: number }): ImageData {
    let target = context.blackboard[key];
    if (!target) {
        target = new ImageData({ p5Graphics: context.p5.createGraphics(image.width, image.height, context.p5.WEBGL) });
        context.blackboard[key] = target;
    }
    return target;
}
