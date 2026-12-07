import { IconCircle } from "@tabler/icons-react";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";
import { toP5Color } from "../../Utils/math/colorUtils";

export const CircleNode: NodeDefinition = {
    id: "Draw/Circle",
    label: "Draw circle",
    description: "Draw a circle",
    featureLevel: 101,
    icon: IconCircle,
    tags: ["Drawing"],
    dataInputs: [
        Port.color(),
        Port.vector2("position"),
        Port.number("radius", 10),
        Port.Hidden.bool("fill", true),
        Port.Hidden.number("lineWidth", 0),
    ],
    dataOutputs: [Port.drawing2d("out")],

    settings: [],
    getData(portId, node, context) {

        const color = context.getInputValueColor(node, "color");
        const position = context.getInputValueVector(node, "position");
        const radius = context.getInputValueNumber(node, "radius");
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

            context.target.circle(position[0], position[1], radius * 2);
            context.target.noFill();
            context.target.noStroke();
        };
    },
};
