import { IconColorFilter } from "@tabler/icons-react";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { Port } from "../../../Types/PortTypeGenerator";
import { createDefaultGradient } from "../../../Types/vectorDataType";

export const GradientNode: NodeDefinition = {
    id: "Color/Gradient/Gradient",
    description: "Create a manualy defined gradient",
    icon: IconColorFilter,
    tags: ["Color"],
    dataInputs: [],
    dataOutputs: [
        Port.gradient()
    ],
    settings: [
        { id: "gradient", type: "gradient", defaultValue: createDefaultGradient() }
    ],
    getData: (portId, node, context) => {
        return node.settings.gradient;
    },

};
