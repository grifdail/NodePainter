import { IconGizmo } from "@tabler/icons-react";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";
import { generateShaderCodeFromNodeData } from "../../Utils/graph/execution/generateShaderCodeFromNodeData";
import { sanitizeForShader } from "../../Utils/graph/execution/sanitizeForShader";

export const SampleTextureNode: NodeDefinition = {
    id: "Shader/SampleTexture",
    hideInLibrary: false,
    icon: IconGizmo,
    description: "Sample a pixel from a texture",
    tags: ["Shader", "Image"],
    dataInputs: [
        Port.vector2("uv"),
        Port.image("sampler")
    ],

    dataOutputs: [
        Port.color("out")
    ],

    settings: [],
    getShaderCode(node, context) {
        return generateShaderCodeFromNodeData(node, context, "out", ["uv"], ({ uv }) => `texture2D(${sanitizeForShader(`uniform_${node.dataInputs["sampler"].connectedPort}`)}, ${uv})`);
    },
};
