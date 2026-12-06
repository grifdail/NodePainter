import { IconColorFilter } from "@tabler/icons-react";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { Port } from "../../../Types/PortTypeGenerator";
import { createColor, createDefaultGradient } from "../../../Types/vectorDataType";
import { evaluateGradient } from "../../../Utils/math/evaluateGradient";

export const SampleGradientNode: NodeDefinition = {
    id: "Color/Gradient/Sample",
    label: "Sample Gradient",
    description: "Sample a gradient",
    icon: IconColorFilter,
    tags: ["Color"],
    dataInputs: [
        Port.gradient("gradient"),
        Port.slider("pos", 0.5),
    ],
    dataOutputs: [{ id: "color", type: "color", defaultValue: createColor() }],

    codeBlockType: "expression",
    settings: [],
    getData: (portId, node, context) => {
        const gradient = context.getInputValueGradient(node, "gradient") || createDefaultGradient();
        const pos = context.getInputValueNumber(node, "pos");
        return evaluateGradient(gradient, pos);
    },
};
