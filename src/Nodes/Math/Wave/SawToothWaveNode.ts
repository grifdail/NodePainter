import { IconWaveSine } from "@tabler/icons-react";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { Port } from "../../../Types/PortTypeGenerator";
import { generateShaderCodeFromNodeData } from "../../../Utils/graph/execution/generateShaderCodeFromNodeData";

export const SawToothWaveNode: NodeDefinition = {
    id: "Math/Wave/SawToothWave",
    tags: ["Math"],
    icon: IconWaveSine,
    featureLevel: 5,
    description: "Return the value of the sawtooth wave with a phase, frequency and amplitude. Easier than using Cos",
    dataInputs: [
        Port.number("time"),
        Port.slider("phase", 0),
        Port.number("frequency", 1),
        Port.number("amplitude", 1)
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
            return sawToothWave(t, frequency, phase, amplitude);
        }
    }],
    getData: (portId, node, context) => {
        const time = context.getInputValueNumber(node, "time");
        const phase = context.getInputValueNumber(node, "phase");
        const frequency = context.getInputValueNumber(node, "frequency");
        const amplitude = context.getInputValueNumber(node, "amplitude");

        return sawToothWave(time, frequency, phase, amplitude);
    },
    getShaderCode(node, context) {
        return generateShaderCodeFromNodeData(node, context, "output", ["time", "phase", "frequency", "amplitude"], ({ time, phase, frequency, amplitude }) => `mod(${time} * ${frequency} + ${phase}, 1.0) * ${amplitude}`);
    },
};
function sawToothWave(time: number, frequency: number, phase: number, amplitude: number): any {
    return ((time * frequency + phase) % 1) * amplitude;
}

