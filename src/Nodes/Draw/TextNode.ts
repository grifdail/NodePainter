import { IconCursorText } from "@tabler/icons-react";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";
import { createColor, createVector2 } from "../../Types/vectorDataType";
import { toP5Color } from "../../Utils/math/colorUtils";

const HorizontalAlign = {
    Left: 0,
    Center: 1,
    Right: 2
}
const HorizontalAlignToP5 = {
    [HorizontalAlign.Center]: "center",
    [HorizontalAlign.Left]: "left",
    [HorizontalAlign.Right]: "right",
}

const VerticalAlign = {
    Top: 0,
    Middle: 1,
    BaseLine: 2,
    Bottom: 3,
}
const VerticalAlignToP5 = {
    [VerticalAlign.Top]: "top",
    [VerticalAlign.Middle]: "middle",
    [VerticalAlign.BaseLine]: "baseline",
    [VerticalAlign.Bottom]: "bottom",
}

export const TextNode: NodeDefinition = {
    id: "Draw/Text",
    label: "Draw Text",
    description: "Draw a line of text",
    icon: IconCursorText,
    tags: ["Drawing", "Text"],
    dataInputs: [
        {
            id: "color",
            type: "color",
            defaultValue: createColor(),
        },
        {
            id: "text",
            type: "string",
            defaultValue: "Hello !",
        },
        {
            id: "position",
            type: "vector2",
            defaultValue: createVector2(200, 200),
        },
        {
            id: "size",
            type: "number",
            defaultValue: 25,
        },
        Port.Dropdown("horizontal-align", HorizontalAlign),
        Port.Dropdown("vertical-align", VerticalAlign)

    ],
    dataOutputs: [Port.drawing2d("out")],

    settings: [

        { id: "Font", type: "dropdown", defaultValue: "Josefin Sans", options: ["Agbalumo", "Amatic SC", "Concert One", "Josefin Sans", "Lobster", "Merriweather", "Monomaniac One", "Oleo Script", "Open Sans", "Orbitron", "Permanent Marker", "Pixelify Sans", "Titan One"] },
    ],
    getData(portId, node, context) {
        var color = context.getInputValueColor(node, "color");
        var text = context.getInputValueString(node, "text");
        var pos = context.getInputValueVector(node, "position");
        var size = context.getInputValueNumber(node, "size");
        var horizontalAling = context.getInputValueNumber(node, "horizontal-align");
        var verticalAling = context.getInputValueNumber(node, "vertical-align");
        return () => {
            context.target.fill(toP5Color(color, context.p5));
            context.target.noStroke();
            context.target.textFont(node.settings.Font);
            context.target.textAlign(HorizontalAlignToP5[horizontalAling] as any, VerticalAlignToP5[verticalAling] as any);
            context.target.textSize(size);
            context.target.text(text, pos[0], pos[1]);
        };
    },
};
