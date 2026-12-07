import { IconWaveSquare } from "@tabler/icons-react";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { Port } from "../../../Types/PortTypeGenerator";
import { generateShaderCodeFromNodeData } from "../../../Utils/graph/execution/generateShaderCodeFromNodeData";

export const SquareWaveNode: NodeDefinition = {
    id: "Math/Wave/SquareWave",
    tags: ["Math"],
    icon: IconWaveSquare,
    featureLevel: 5,
    description: "Return the value of the square wave with a phase, frequency and amplitude. Easier than using Cos",
    dataInputs: [
        Port.number("time"),
        Port.slider("phase", 0),
        Port.number("frequency", 1),
        Port.number("amplitude", 1),
        Port.slider("duty", 0.5, 0, 1, "How much of the cycle is 1"),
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
            return squareWave(t, frequency, phase, duty, amplitude);
        }
    }],
    getData: (portId, node, context) => {
        const time = context.getInputValueNumber(node, "time");
        const phase = context.getInputValueNumber(node, "phase");
        const frequency = context.getInputValueNumber(node, "frequency");
        const amplitude = context.getInputValueNumber(node, "amplitude");
        const duty = context.getInputValueNumber(node, "duty");
        return squareWave(time, frequency, phase, duty, amplitude);
    },
    getShaderCode(node, context) {
        return generateShaderCodeFromNodeData(node, context, "output", ["time", "phase", "frequency", "amplitude", "duty"], ({ time, phase, frequency, amplitude, duty }) => `((${time} * ${frequency} + ${phase}) % 1.0) <${duty} ? 0.0 :  ${amplitude}`);
    },
};
function squareWave(time: number, frequency: number, phase: number, duty: number, amplitude: number): any {
    return (time * frequency + phase) % 1 < duty ? amplitude : 0;
}

