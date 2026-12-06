import { IconWaveSquare } from "@tabler/icons-react";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { Port } from "../../../Types/PortTypeGenerator";
import { generateShaderCodeFromNodeData } from "../../../Utils/graph/execution/generateShaderCodeFromNodeData";
import { clamp01 } from "../../../Utils/math/clamp01";

export const TrapezoidWaveNode: NodeDefinition = {
    id: "Math/Wave/TrapezoidWave",
    tags: ["Math"],
    icon: IconWaveSquare,
    featureLevel: 5,
    description: "Return the value of the trapezoid wave with a phase, frequency, amplitude, duty cycle and ratio",
    dataInputs: [
        Port.number("time"),
        Port.slider("phase", 0),
        Port.number("frequency"),
        Port.number("amplitude"),
        Port.slider("duty", 0.5, 0, 1, "How much of the cycle is 1"),
        Port.slider("transition", 0.5, 0, 1, "How much of the duty cycle is a transition"),
    ],
    dataOutputs: [
        {
            id: "output",
            type: "number",
            defaultValue: 0,
        },
    ],

    codeBlockType: "expression",
    settings: [],
    getData: (portId, node, context) => {
        const time = context.getInputValueNumber(node, "time");
        const phase = context.getInputValueNumber(node, "phase");
        const frequency = context.getInputValueNumber(node, "frequency");
        const amplitude = context.getInputValueNumber(node, "amplitude");
        const duty = context.getInputValueNumber(node, "duty");
        const transition = context.getInputValueNumber(node, "transition");
        const a = (time * frequency + phase) % 1;
        return (a < duty ? clamp01(a / duty / transition) : clamp01(1 - (a - duty) / (1 - duty) / transition)) * amplitude;
    },
    getShaderCode(node, context) {
        return generateShaderCodeFromNodeData(node, context, "output", ["time", "phase", "frequency", "amplitude", "duty"], ({ time, phase, frequency, amplitude, duty }) => `((${time} * ${frequency} + ${phase}) % 1.0) <${duty} ?  ${amplitude} : 0.0`);
    },
};
