import { IconMathFunction } from "@tabler/icons-react";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { portTypesWithTags } from "../../../Types/PortTypeDefinitions";
import { Port } from "../../../Types/PortTypeGenerator";
import { generateOnChangeType } from "../../../Utils/graph/definition/changeTypeGenerator";
import { enforceCorrectVectorTypeForNode } from "../../../Utils/graph/execution/enforceCorrectVectorTypeForNode";
import { generateShaderCodeFromNodeData } from "../../../Utils/graph/execution/generateShaderCodeFromNodeData";
import { vectorLerp } from "../../../Utils/math/vectorUtils";

export const RemapNode: NodeDefinition = {
    id: "Math/Interpolation/Remap",
    tags: ["Math"],
    icon: IconMathFunction,
    description: "Remap a number from one interval to the other",
    featureLevel: 99,
    dataInputs: [
        Port.number("t"),
        Port.number("inmin", -1),
        Port.number("inmax", 1),
        Port.number("outmin", 0),
        Port.number("outmax", 1),
        Port.bool("clamp", true),
    ],
    dataOutputs: [
        Port.number('result')
    ],
    codeBlockType: "expression",
    settings: [],
    ...generateOnChangeType(portTypesWithTags(["common", "vector"], ["array"]), ["outmin", "outmax"], ["result"]),
    getData: (portId, node, context) => {
        const t = context.getInputValueNumber(node, "t");
        const inmin = context.getInputValueNumber(node, "inmin");
        const inmax = context.getInputValueNumber(node, "inmax");
        const outmin = context.getInputValueVector(node, "outmin");
        const outmax = context.getInputValueVector(node, "outmax");
        const clamp = context.getInputValueBoolean(node, "clamp");
        const dt = (t - inmin) / (inmax - inmin);
        const result = vectorLerp(outmin, outmax, clamp ? Math.max(Math.min(dt, 1), 0) : dt);

        return enforceCorrectVectorTypeForNode(node, result);
    },
    shaderRequirement: `float map(float n, float inmin, float inmax, float outmin, float outmax, bool c) {
      float dt = (n - inmin) / (inmax - inmin);
      float rr = c ? clamp(dt, 0.0, 1.0) : dt;
      return mix(outmin, outmax, rr);
}
vec2 map(float n, float inmin, float inmax, vec2 outmin, vec2 outmax, bool c) {
      float dt = (n - inmin) / (inmax - inmin);
      float rr = c ? clamp(dt, 0.0, 1.0) : dt;
      return mix(outmin, outmax, rr);
}
vec3 map(float n, float inmin, float inmax, vec3 outmin, vec3 outmax, bool c) {
      float dt = (n - inmin) / (inmax - inmin);
      float rr = c ? clamp(dt, 0.0, 1.0) : dt;
      return mix(outmin, outmax, rr);
}
vec4 map(float n, float inmin, float inmax, vec4 outmin, vec4 outmax, bool c) {
      float dt = (n - inmin) / (inmax - inmin);
      float rr = c ? clamp(dt, 0.0, 1.0) : dt;
      return mix(outmin, outmax, rr);
}
`,
    getShaderCode(node, context) {
        return generateShaderCodeFromNodeData(node, context, "result", ["t", "inmin", "inmax", "outmin", "outmax", "clamp"], ({ t, inmin, inmax, outmin, outmax, clamp }) => `map(${t}, ${inmin}, ${inmax}, ${outmin}, ${outmax}, ${clamp})`);
    },
};
