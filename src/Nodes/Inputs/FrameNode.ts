import { IconMovie } from "@tabler/icons-react";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";

export const FrameNode: NodeDefinition = {
    id: "Input/Frame",
    description: "The current frame index relative to the execution of the preview",
    icon: IconMovie,
    tags: ["Input"],
    dataInputs: [],
    dataOutputs: [
        Port.number("frame")
    ],

    settings: [],
    getData: (portId, node, context) => {
        return context.p5.frameCount;
    },
};
