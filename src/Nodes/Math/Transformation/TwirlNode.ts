import { IconGizmo } from "@tabler/icons-react";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { Port } from "../../../Types/PortTypeGenerator";
import { createVector2 } from "../../../Types/vectorDataType";
import { generateShaderCodeFromNodeData } from "../../../Utils/graph/execution/generateShaderCodeFromNodeData";
import { vectorMagnitude, vectorSubstraction } from "../../../Utils/math/vectorUtils";

export const TwirlNode: NodeDefinition = {
    id: "Math/Transformation/Twirl",
    hideInLibrary: false,
    icon: IconGizmo,
    description: "Apply a twirl effect to an position",
    dataInputs: [
        Port.vector2("uv", createVector2(0, 0)),
        Port.vector2("center", createVector2(0.5, 0.5)),
        Port.number("strength", 1),
        Port.vector2("offset", createVector2(0, 0)),
    ],

    dataOutputs: [
        Port.vector2("out"),
    ],
    tags: ["Vector"],
    settings: [],
    shaderRequirement: `vec2 Twirl(vec2 UV, vec2 Center, float Strength, vec2 Offset )
{
    vec2 delta = UV - Center;
    float angle = Strength * length(delta);
    float x = cos(angle) * delta.x - sin(angle) * delta.y;
    float y = sin(angle) * delta.x + cos(angle) * delta.y;
    return vec2(x + Center.x + Offset.x, y + Center.y + Offset.y);
}`,
    getData(portId, node, context) {
        const UV = context.getInputValueVector2(node, "uv");
        const center = context.getInputValueVector2(node, "center");
        const strength = context.getInputValueNumber(node, "strength");
        const offset = context.getInputValueVector2(node, "offset");
        const delta = vectorSubstraction(UV, center);
        const angle = strength * vectorMagnitude(delta);
        const x = Math.cos(angle) * delta[0] - Math.sin(angle) * delta[1];
        const y = Math.sin(angle) * delta[0] + Math.cos(angle) * delta[1];
        return createVector2(x + center[0] + offset[0], y + center[1] + offset[1]);
    },
    getShaderCode(node, context) {
        return generateShaderCodeFromNodeData(node, context, "out", ["uv", "center", "strength", "offset"], ({ uv, center, strength, offset }) => `Twirl(${uv}, ${center}, ${strength}, ${offset})`);
    },
};
