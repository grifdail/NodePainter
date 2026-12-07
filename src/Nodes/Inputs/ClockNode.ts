import { IconClock } from "@tabler/icons-react";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";

export const ClockNode: NodeDefinition = {
    id: "Input/Clock",
    description: "The current system time.",
    icon: IconClock,
    tags: ["Input"],
    dataInputs: [],
    dataOutputs: [
        Port.number("hour24"),
        Port.number("hour12"),
        Port.number("minute"),
        Port.number("seconds"),
    ],

    settings: [],
    getData: (portId, node, context) => {
        if (portId === "hour24") {
            return context.p5.hour();
        }
        if (portId === "hour12") {
            return context.p5.hour() % 12;
        }
        if (portId === "minute") {
            return context.p5.minute();
        }
        if (portId === "seconds") {
            return context.p5.second();
        }
    },
};
