import { IconPolygon } from "@tabler/icons-react";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";
import { toP5Color } from "../../Utils/math/colorUtils";

export const QuadNode: NodeDefinition = {
    id: "Draw/Quad",
    label: "Draw Quad",
    description: "Draw a quad defined by 4 points",
    icon: IconPolygon,
    tags: ["Drawing"],
    dataInputs: [
        Port.color(),
        Port.vector2("corner1", [25, 0]),
        Port.vector2("corner2", [0, 0]),
        Port.vector2("corner3", [0, 25]),
        Port.vector2("corner4", [25, 25]),
        Port.Hidden.number("lineWidth", 0),
        Port.Hidden.bool("fill", true),
    ],
    dataOutputs: [Port.drawing2d("out")],

    settings: [],
    getData(portId, node, context) {
        const color = context.getInputValueColor(node, "color");
        const p1 = context.getInputValueVector(node, "corner1");
        const p2 = context.getInputValueVector(node, "corner2");
        const p3 = context.getInputValueVector(node, "corner3");
        const p4 = context.getInputValueVector(node, "corner4");
        const fill = context.getInputValueBoolean(node, "fill");
        const lineWidth = context.getInputValueNumber(node, "lineWidth");
        return () => {
            if (fill) {
                context.target.fill(toP5Color(color, context.p5));
            } else {
                context.target.noFill();
            }
            if (lineWidth <= 0) {
                context.target.noStroke();
            } else {
                context.target.stroke(toP5Color(color, context.p5));
                context.target.strokeWeight(lineWidth);
            }

            context.target.quad(p1[0], p1[1], p2[0], p2[1], p3[0], p3[1], p4[0], p4[1]);

            context.target.noFill();
            context.target.noStroke();
        };
    },
};
