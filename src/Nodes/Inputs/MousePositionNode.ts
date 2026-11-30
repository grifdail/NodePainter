import { IconMouse } from "@tabler/icons-react";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";
import { createVector2 } from "../../Types/vectorDataType";

const Positioning = {
    Absolute: 0,
    Relative: 1
}
export const MousePositionNode: NodeDefinition = {
    id: "Input/MousePosition",
    label: "Mouse Position",
    description: "The position of the cursor relative to the canvas",
    icon: IconMouse,
    tags: ["Input"],
    dataInputs: [Port.DropDown("mode", Positioning)],
    dataOutputs: [{ id: "pos", type: "vector2", defaultValue: createVector2() }],

    settings: [
    ],
    getData: (portId, node, context) => {
        const mod = (context.getInputValueNumber(node, "mode"));
        if (mod === Positioning.Relative) {
            return createVector2(context.p5.mouseX / context.p5.width, context.p5.mouseY / context.p5.width);
        }

        return createVector2(context.p5.mouseX, context.p5.mouseY);
    },
};
