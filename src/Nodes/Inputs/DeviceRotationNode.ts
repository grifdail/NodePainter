import { IconPhone } from "@tabler/icons-react";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";

export const DeviceRotationNode: NodeDefinition = {
    id: "Input/DeviceRotation",
    label: "Device Rotation",
    description: "The rotation of the phisical device you're using",
    icon: IconPhone,
    tags: ["Input"],
    dataInputs: [],
    dataOutputs: [
        Port.number("x"),
        Port.number("y"),
        Port.number("z"),
    ],

    settings: [],
    getData: (portId, node, context) => {
        if (portId === "x") {
            return context.p5.rotationX;
        }
        if (portId === "y") {
            return context.p5.rotationY;
        }
        if (portId === "z") {
            return context.p5.rotationZ;
        }
    },
};
