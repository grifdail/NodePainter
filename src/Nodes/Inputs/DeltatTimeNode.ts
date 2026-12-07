import { IconClock } from "@tabler/icons-react";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";

export const DeltatTimeNode: NodeDefinition = {
    id: "Input/DeltaTime",
    description: "The time since the last frame, in second",
    icon: IconClock,
    tags: ["Input"],
    dataInputs: [],
    dataOutputs: [
        Port.number("dt")
    ],

    settings: [],
    getData: (portId, node, context) => {
        return context.deltaTime;
    },
};
