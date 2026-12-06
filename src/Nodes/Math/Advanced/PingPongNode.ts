import { IconMathFunction } from "@tabler/icons-react";
import { NodeDefinition } from "../../../Types/NodeDefinition";

export const PingPongNode: NodeDefinition = {
    id: "Math/Advanced/PingPong",
    tags: ["Math"],
    icon: IconMathFunction,
    description: "Return a number alternating betwen min and max",
    dataInputs: [
        {
            id: "t",
            type: "number",
            defaultValue: 0,
        },
        {
            id: "min",
            type: "number",
            defaultValue: 0,
        },
        {
            id: "max",
            type: "number",
            defaultValue: 1,
        },
    ],
    dataOutputs: [
        {
            id: "result",
            type: "number",
            defaultValue: 0,
        },
    ],

    codeBlockType: "expression",
    settings: [],
    getData: (portId, node, context) => {
        if (portId === "result") {
            const t = context.getInputValueNumber(node, "t");
            const min = context.getInputValueNumber(node, "min");
            const max = context.getInputValueNumber(node, "max");
            const alignedT = t - min;
            const range = max - min;
            const tt = alignedT % (2 * range);
            return tt >= range ? 2 * range - tt : tt;
        }
    },
};
