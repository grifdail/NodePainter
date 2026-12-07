import { IconLine } from "@tabler/icons-react";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";
import { toP5Color } from "../../Utils/math/colorUtils";

export const LineNode: NodeDefinition = {
    id: "Draw/Line",
    label: "Draw Line",
    description: "Draw a line between two point",
    icon: IconLine,
    tags: ["Drawing"],
    dataInputs: [
        Port.color(),
        Port.vector2("start", [10, 10]),
        Port.vector2("end", [90, 90]),
        Port.number("lineWidth", 1),
    ],
    dataOutputs: [Port.drawing2d("out")],
    settings: [],
    getData(portId, node, context) {
        const color = context.getInputValueColor(node, "color");
        const p1 = context.getInputValueVector(node, "start") as [number, number, number];
        const p2 = context.getInputValueVector(node, "end") as [number, number, number];
        const lineWidth = context.getInputValueNumber(node, "lineWidth");

        return () => {
            context.target.stroke(toP5Color(color, context.p5));
            context.target.strokeWeight(lineWidth);
            context.target.line(...p1, ...p2);
        };
    },
};
