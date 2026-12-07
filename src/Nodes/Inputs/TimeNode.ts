import { IconClock } from "@tabler/icons-react";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";

export const TimeNode: NodeDefinition = {
    id: "Input/Time",
    description: "The current time relative to the execution of the preview, in second",
    icon: IconClock,
    tags: ["Input"],
    dataInputs: [],
    dataOutputs: [
        Port.number("time")
    ],
    settings: [],
    getData: (portId, node, context) => {
        return context.time;
    },
    getShaderCode(node, context) {
        return `float ${context.getShaderVar(node, "time", "number", true)} = time / 1000.0;`;
    },
};
