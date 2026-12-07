import { IconWaveSine } from "@tabler/icons-react";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { Port } from "../../../Types/PortTypeGenerator";
import { generateShaderCodeFromNodeData } from "../../../Utils/graph/execution/generateShaderCodeFromNodeData";

export const SineWaveNode: NodeDefinition = {
    id: "Math/Wave/SineWave",
    tags: ["Math"],
    icon: IconWaveSine,
    featureLevel: 5,
    description: "Return the value of the sine wave with a phase, frequency and amplitude. Easier than using Cos",
    dataInputs: [
        Port.number("time"),
        Port.slider("phase", 0),
        Port.number("frequency", 1),
        Port.number("amplitude", 1),
        Port.bool("positive", true),
    ],
    dataOutputs: [

        {
            id: "output",
            type: "number",
            defaultValue: 0,
        },
    ],

    codeBlockType: "expression",
    settings: [
        {
            type: "curve-preview", id: "preview", height: 100, getValue(t, node) {
                const phase = node.dataInputs.phase.ownValue as number
                const frequency = node.dataInputs.frequency.ownValue as number
                const amplitude = node.dataInputs.amplitude.ownValue as number
                const positive = node.dataInputs.positive.ownValue as boolean
                console.log(phase, frequency, amplitude, positive)
                return sineWaveFunction(t, phase, frequency, positive, amplitude)
            }
        }
    ],
    getData: (portId, node, context) => {
        const time = context.getInputValueNumber(node, "time");
        const phase = context.getInputValueNumber(node, "phase");
        const frequency = context.getInputValueNumber(node, "frequency");
        const amplitude = context.getInputValueNumber(node, "amplitude");
        const positive = context.getInputValueBoolean(node, "positive");
        return sineWaveFunction(time, phase, frequency, positive, amplitude);
    },
    getShaderCode(node, context) {
        return generateShaderCodeFromNodeData(node, context, "output", ["time", "phase", "frequency", "amplitude", "positive"], ({ time, phase, frequency, amplitude, positive }) => `(!${positive} ? cos((${time}+${phase}) * 6.2831855 * ${frequency}) : cos((${time}+${phase}) * 6.2831855 * ${frequency}) * 0.5 + 0.5 ) * ${amplitude}`);
    },
};
function sineWaveFunction(time: number, phase: number, frequency: number, positive: boolean, amplitude: number) {
    const t = Math.cos((time + phase) * 2 * Math.PI * frequency);
    return positive ? (t * 0.5 + 0.5) * amplitude : t * amplitude;
}

