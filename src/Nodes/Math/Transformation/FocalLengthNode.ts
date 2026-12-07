import { IconArrowUpRightCircle } from "@tabler/icons-react";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { Port } from "../../../Types/PortTypeGenerator";
import { createVector2 } from "../../../Types/vectorDataType";

export const FocalLengthNode: NodeDefinition = {
    id: "Math/Transformation/FocalLength",
    description: "Given some 3D coordinate and a focal length, return a 2D coordinate and relative scale.",
    icon: IconArrowUpRightCircle,
    tags: ["Vector"],
    dataInputs: [
        Port.vector3("position"),
        Port.number("focalLength", 400)

    ],
    dataOutputs: [
        Port.vector2("vec"),
        Port.number("scale"),
    ],
    settings: [],
    getData: (portId, node, context) => {
        const position = context.getInputValueVector3(node, "position");
        const focalLength = context.getInputValueNumber(node, "focalLength");
        const coef = (position[2] + focalLength) / focalLength;
        if (portId === "vec") {
            return createVector2(position[0] * coef, position[1] * coef);
        }
        if (portId === "scale") {
            return coef;
        }
    },
};
