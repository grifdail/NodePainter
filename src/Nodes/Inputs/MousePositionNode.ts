import { IconMouse } from "@tabler/icons-react";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";
import { PositioningMode } from "../../Types/PositioningMode";
import { createVector2 } from "../../Types/vectorDataType";

export const MousePositionNode: NodeDefinition = {
    id: "Input/MousePosition",
    label: "Mouse Position",
    description: "The position of the cursor relative to the canvas",
    icon: IconMouse,
    tags: ["Input"],
    dataInputs: [
        Port.dropdown("mode", PositioningMode)
    ],
    dataOutputs: [{ id: "pos", type: "vector2", defaultValue: createVector2() }],

    settings: [
    ],
    getData: (portId, node, context) => {
        const mod = (context.getInputValueNumber(node, "mode"));
        if (mod === PositioningMode.Relative) {
            return createVector2(context.p5.mouseX / context.p5.width, context.p5.mouseY / context.p5.width);
        }

        return createVector2(context.p5.mouseX, context.p5.mouseY);
    },
};
