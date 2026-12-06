import { noise2D, noise4D } from "@remotion/noise";
import { IconGridDots, IconWaveSine } from "@tabler/icons-react";
import { DoubleIconGen } from "../../Components/Generics/DoubleIcon";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { createMultiTypeNodeDefinition } from "../../Utils/graph/definition/createMultyTypeNodeDefinition";

export const LoopingNoiseNode: NodeDefinition = createMultiTypeNodeDefinition({
    id: "Random/LoopingNoise",
    tags: ["Math", "Random"],
    icon: DoubleIconGen(IconGridDots, IconWaveSine),
    description: "return a semi random continous value between 0 and 1, looping around when in the interval [0,1] .",
    settings: []
}, {
    number: {
        dataInputs: [
            { id: "pos", type: "number", defaultValue: 0 },
            { id: "scale", type: "number", defaultValue: 1 },
            { id: "offset", type: "vector2", defaultValue: [0, 0] },
            { id: "seed", type: "number", defaultValue: 0 },
        ],
        dataOutputs: [{ id: "result", type: "number", defaultValue: 0 }],
        getData: (portId, node, context) => {
            const pos = context.getInputValueNumber(node, "pos");
            const scale = context.getInputValueNumber(node, "scale");
            const offset = context.getInputValueVector2(node, "offset");
            const seed = context.getInputValueNumber(node, "seed");

            return noise2D(seed, offset[0] + Math.cos(pos * Math.PI * 2) * scale, offset[1] + Math.sin(pos * Math.PI * 2) * scale)
        },
    },
    vector2: {
        dataInputs: [
            { id: "pos", type: "vector2", defaultValue: [0, 0] },
            { id: "scale", type: "vector2", defaultValue: [1, 1] },
            { id: "offset", type: "vector4", defaultValue: [0, 0, 0, 0] },
            { id: "seed", type: "number", defaultValue: 0 },
        ],
        dataOutputs: [{ id: "result", type: "number", defaultValue: 0 }],
        getData: (portId, node, context) => {
            const pos = context.getInputValueVector2(node, "pos");
            const scale = context.getInputValueVector2(node, "scale");
            const offset = context.getInputValueVector4(node, "offset");
            const seed = context.getInputValueNumber(node, "seed");

            return noise4D(seed,
                offset[0] + Math.cos(pos[0] * Math.PI * 2) * scale[0],
                offset[1] + Math.sin(pos[0] * Math.PI * 2) * scale[0],
                offset[2] + Math.cos(pos[1] * Math.PI * 2) * scale[1],
                offset[3] + Math.sin(pos[1] * Math.PI * 2) * scale[1])
        }

    },
}

);
