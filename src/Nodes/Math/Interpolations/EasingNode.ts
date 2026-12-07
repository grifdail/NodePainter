import { IconEaseInOut } from "@tabler/icons-react";
import { EasingFunctionType, evaluate } from "../../../libs/easing";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { Port } from "../../../Types/PortTypeGenerator";

export const EasingNode: NodeDefinition = {
    id: "Math/Interpolation/Easing",
    tags: ["Math"],
    icon: IconEaseInOut,
    description: "Apply one of the standard easing function to a number .",
    dataInputs: [
        Port.slider("input"),
    ],
    dataOutputs: [
        Port.number("result"),
    ],
    settings: [
        {
            id: "easing",
            type: "easing-preview",
            defaultValue: "Linear",
        },
    ],

    getData: (portId, node, context) => {
        const input = context.getInputValueNumber(node, "input");
        const funcName = node.settings.easing as EasingFunctionType;
        return evaluate(funcName, input);
    },
};
