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
        Port.number("frequency", 1),
        Port.number("amplitude", 1),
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
    settings: [{
        type: "curve-preview", id: "preview", height: 100, getValue(t, node) {
            const phase = node.dataInputs.phase.ownValue as number
            const frequency = node.dataInputs.frequency.ownValue as number
            const amplitude = node.dataInputs.amplitude.ownValue as number
            const duty = node.dataInputs.duty.ownValue as number
            const transition = node.dataInputs.transition.ownValue as number
            return trapezoidWave(t, frequency, phase, duty, transition, amplitude);
        }
    }],
    getData: (portId, node, context) => {
        const time = context.getInputValueNumber(node, "time");
        const phase = context.getInputValueNumber(node, "phase");
        const frequency = context.getInputValueNumber(node, "frequency");
        const amplitude = context.getInputValueNumber(node, "amplitude");
        const duty = context.getInputValueNumber(node, "duty");
        const transition = context.getInputValueNumber(node, "transition");
        return trapezoidWave(time, frequency, phase, duty, transition, amplitude);
    },
    getShaderCode(node, context) {
        return generateShaderCodeFromNodeData(node, context, "output", ["time", "phase", "frequency", "amplitude", "duty"], ({ time, phase, frequency, amplitude, duty }) => `((${time} * ${frequency} + ${phase}) % 1.0) <${duty} ?  ${amplitude} : 0.0`);
    },
};
function trapezoidWave(time: number, frequency: number, phase: number, duty: number, transition: number, amplitude: number) {
    const a = (time * frequency + phase) % 1;
    return (a < duty ? clamp01(a / duty / transition) : clamp01(1 - (a - duty) / (1 - duty) / transition)) * amplitude;
}

