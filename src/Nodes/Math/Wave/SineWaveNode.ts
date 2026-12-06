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
        Port.number("frequency"),
        Port.number("amplitude"),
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
    settings: [],
    getData: (portId, node, context) => {
        const time = context.getInputValueNumber(node, "time");
        const phase = context.getInputValueNumber(node, "phase");
        const frequency = context.getInputValueNumber(node, "frequency");
        const amplitude = context.getInputValueNumber(node, "amplitude");
        const positive = context.getInputValueNumber(node, "positive");
        const t = Math.cos((time + phase) * 2 * Math.PI * frequency);
        return positive ? (t * 0.5 + 0.5) * amplitude : t * amplitude;
    },
    getShaderCode(node, context) {
        return generateShaderCodeFromNodeData(node, context, "output", ["time", "phase", "frequency", "amplitude", "positive"], ({ time, phase, frequency, amplitude, positive }) => `(!${positive} ? cos((${time}+${phase}) * 6.2831855 * ${frequency}) : cos((${time}+${phase}) * 6.2831855 * ${frequency}) * 0.5 + 0.5 ) * ${amplitude}`);
    },
};
