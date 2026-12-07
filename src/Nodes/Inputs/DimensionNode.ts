import { IconArrowsHorizontal } from "@tabler/icons-react";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";
import { createVector2 } from "../../Types/vectorDataType";

export const DimensionNode: NodeDefinition = {
    id: "Input/Dimension",
    description: "The dimension of the canvas",
    icon: IconArrowsHorizontal,
    tags: ["Input"],
    dataInputs: [],
    dataOutputs: [
        Port.vector2("dim")
    ],
    settings: [],
    getData: (portId, node, context) => {
        return createVector2(context.p5.width, context.p5.height);
    },
};
