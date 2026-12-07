import { IconAngle, IconArrowUpRightCircle } from "@tabler/icons-react";
import { DoubleIconGen } from "../../../Components/Generics/DoubleIcon";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { Port } from "../../../Types/PortTypeGenerator";
import { createVector2 } from "../../../Types/vectorDataType";

export const PolarCoordinateNode: NodeDefinition = {
    id: "Math/Vector/PolarCoordinate",
    alias: "Vector From Angle",
    description: "Create a vector based on an Angle and a magnitude",
    icon: DoubleIconGen(IconArrowUpRightCircle, IconAngle),
    featureLevel: 4,
    tags: ["Vector", "Math"],
    settings: [],
    codeBlockType: "expression",
    dataInputs: [
        Port.number("angle"),
        Port.number("length", 1),
    ],
    dataOutputs: [
        Port.vector2("vec"),
    ],
    getData: (portId, node, context) => {
        const angle = context.getInputValueNumber(node, "angle");
        const length = context.getInputValueNumber(node, "length");
        const cos = Math.cos(angle) * length;
        const sin = Math.sin(angle) * length;
        return createVector2(cos, sin);
    },
};
