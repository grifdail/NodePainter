import { IconTriangle } from "@tabler/icons-react";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";
import { toP5Color } from "../../Utils/math/colorUtils";
import { Constraints } from "../../Utils/ui/applyConstraints";

export const RegularPolygonNode: NodeDefinition = {
    id: "Draw/RegularPolygon",
    label: "Draw Regular Polygon",
    description: "Draw a regular polygon.",
    icon: IconTriangle,
    tags: ["Drawing"],
    dataInputs: [
        Port.color(),
        Port.vector2("center"),
        Port.number("radius", 100),
        Port.number("side", 3, [Constraints.Integer(), Constraints.GreaterThan(3)]),
        Port.Hidden.number("offset", 0),
        Port.Hidden.number("lineWidth", 0),
        Port.Hidden.bool("fill", true),
    ],
    dataOutputs: [Port.drawing2d("out")],

    settings: [],
    getData(portId, node, context) {
        const color = context.getInputValueColor(node, "color");
        const center = context.getInputValueVector(node, "center");
        const radius = context.getInputValueNumber(node, "radius");
        const side = context.getInputValueNumber(node, "side");
        const offset = context.getInputValueNumber(node, "offset");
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
            context.target.beginShape();

            for (let i = 0; i <= side; i++) {
                const alpha = (i / side + offset) * Math.PI * 2;

                context.target.vertex(center[0] + Math.cos(alpha) * radius, center[1] + Math.sin(alpha) * radius);
            }
            context.target.endShape(context.target.CLOSE);
            context.target.noFill();
            context.target.noStroke();
        };
    },
};
