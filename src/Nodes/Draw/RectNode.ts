import { IconRectangle } from "@tabler/icons-react";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";
import { toP5Color } from "../../Utils/math/colorUtils";

export const RectNode: NodeDefinition = {
    id: "Draw/Rect",
    label: "Draw Rect",
    alias: "Square",
    description: "Draw a rectangle starting at the top left corner with a width and height",
    icon: IconRectangle,
    tags: ["Drawing"],
    dataInputs: [
        Port.color(),
        Port.vector2("corner", [10, 10]),
        Port.number("width", 10),
        Port.number("height", 10),
        Port.Hidden.bool("fill", true),
        Port.Hidden.number("lineWidth", 0),
        Port.Hidden.number("cornerRadius", 0),
    ],
    dataOutputs: [
        Port.drawing2d("out")
    ],

    settings: [],
    getData(portId, node, context) {
        const color = context.getInputValueColor(node, "color");
        const p1 = context.getInputValueVector(node, "corner");
        const width = context.getInputValueNumber(node, "width");
        const height = context.getInputValueNumber(node, "height");
        const fill = context.getInputValueBoolean(node, "fill");
        const lineWidth = context.getInputValueNumber(node, "lineWidth");
        const cornerRadius = context.getInputValueNumber(node, "cornerRadius");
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
            context.target.rect(p1[0], p1[1], width, height, cornerRadius, cornerRadius, cornerRadius, cornerRadius);
            context.target.noFill();
            context.target.noStroke();
        };
    },
};
