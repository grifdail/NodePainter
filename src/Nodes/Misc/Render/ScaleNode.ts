import { IconArrowsMove } from "@tabler/icons-react";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { Port } from "../../../Types/PortTypeGenerator";
import { createVector2, Vector2 } from "../../../Types/vectorDataType";

export const ScaleNode: NodeDefinition = {
    id: "Misc/Render/Scale",
    label: "Apply scale",
    description: "Execute the next instruction as if the canvas was scaled",
    icon: IconArrowsMove,
    tags: ["Misc"],
    dataInputs: [
        Port.drawing2d("drawing"),
        Port.vector2("scale", createVector2(1, 1)),
    ],
    dataOutputs: [
        Port.drawing2d("out")
    ],
    settings: [],
    getData(portId, data, context) {
        const scale = context.getInputValueVector(data, "scale") as Vector2;
        const drawing = context.getInputValueDrawing(data, "drawing");
        return () => {
            context.target.push();
            context.target.scale(...scale);
            drawing();
            context.target.pop();
        };
    },
};
