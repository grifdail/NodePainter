import { IconCalendar } from "@tabler/icons-react";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";

export const CalendarNoda: NodeDefinition = {
    id: "Input/Calendar",
    description: "The current date.",
    icon: IconCalendar,
    tags: ["Input"],
    dataInputs: [],
    dataOutputs: [
        Port.number("day"),
        Port.number("month"),
        Port.number("year"),
        Port.number("dayOfTheWeek"),
    ],
    settings: [],
    getData: (portId, node, context) => {
        if (portId === "day") {
            return context.p5.day();
        }
        if (portId === "month") {
            return context.p5.month() % 12;
        }
        if (portId === "year") {
            return context.p5.year();
        }
        if (portId === "dayOfTheWeek") {
            return new Date().getDay();
        }
    },
};
