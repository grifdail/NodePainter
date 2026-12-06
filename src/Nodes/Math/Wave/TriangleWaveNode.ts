import { IconWaveSine } from "@tabler/icons-react";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { Port } from "../../../Types/PortTypeGenerator";
import { generateShaderCodeFromNodeData } from "../../../Utils/graph/execution/generateShaderCodeFromNodeData";

export const TriangleWaveNode: NodeDefinition = {
    id: "Math/Wave/TriangleWave",
    tags: ["Math"],
    icon: IconWaveSine,
    featureLevel: 5,
    description: "Return the value of the triangle wave with a phase, frequency and amplitude. Easier than using Cos",
    dataInputs: [
        Port.number("time"),
        Port.slider("phase", 0),
        Port.number("frequency"),
        Port.number("amplitude")
    ],
    dataOutputs: [
        Port.number("output"),
    ],

    codeBlockType: "expression",
    settings: [],
    getData: (portId, node, context) => {
        const time = context.getInputValueNumber(node, "time");
        const phase = context.getInputValueNumber(node, "phase");
        const frequency = context.getInputValueNumber(node, "frequency");
        const amplitude = context.getInputValueNumber(node, "amplitude");
        return Math.abs(((time * frequency + phase) % 1) - 0.5) * 2 * amplitude;
    },
    getShaderCode(node, context) {
        return generateShaderCodeFromNodeData(node, context, "output", ["time", "phase", "frequency", "amplitude"], ({ time, phase, frequency, amplitude }) => `abs(((${time} * ${frequency} + ${phase}) % 1.0) - 0.5) * 2.0 * ${amplitude}`);
    },
};
