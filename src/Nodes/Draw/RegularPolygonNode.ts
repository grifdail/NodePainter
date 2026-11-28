import { IconTriangle } from "@tabler/icons-react";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";
import { createColor, createVector2 } from "../../Types/vectorDataType";
import { toP5Color } from "../../Utils/math/colorUtils";
import { Constraints } from "../../Utils/ui/applyConstraints";

export const RegularPolygonNode: NodeDefinition = {
    id: "Draw/RegularPolygon",
    label: "Draw Regular Polygon",
    description: "Draw a regular polygon.",
    icon: IconTriangle,
    tags: ["Drawing"],
    dataInputs: [
        {
            id: "color",
            type: "color",
            defaultValue: createColor(0, 0, 0),
        },
        {
            id: "center",
            type: "vector2",
            defaultValue: createVector2(),
        },
        {
            id: "radius",
            type: "number",
            defaultValue: 100,
        },
        {
            id: "side",
            type: "number",
            defaultValue: 3,
            constrains: [Constraints.Integer(), Constraints.GreaterThan(3)],
        },
        {
            id: "offset",
            type: "number",
            defaultValue: 0,
            hidden: true,
        },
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
