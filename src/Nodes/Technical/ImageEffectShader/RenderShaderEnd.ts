import { IconPhoto } from "@tabler/icons-react";
import { NodeDefinition } from "../../../Types/NodeDefinition";

export const RenderShaderEnd: NodeDefinition = {
    id: "Technical/ImageEffectShader/End",
    hideInLibrary: true,
    icon: IconPhoto,
    description: "Render a shader to an image an image",
    dataInputs: [],
    dataOutputs: [],
    tags: ["Shader"],

    settings: [],
    getShaderCode(node, context) {
        return `gl_FragColor  = ${context.getShaderVar(node, "color", "color")};`;
    },
};
