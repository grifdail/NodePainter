import { noise2D, noise4D } from "@remotion/noise";
import { IconGridDots, IconWaveSine } from "@tabler/icons-react";
import { DoubleIconGen } from "../../Components/Generics/DoubleIcon";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";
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
            Port.number("pos", 0),
            Port.number("scale", 1),
            Port.vector2("offset", [0, 0]),
            Port.randomNumber("seed"),
            Port.bool("positive", false)
        ],
        dataOutputs: [
            Port.number("result")
        ],
        getData: (portId, node, context) => {
            const pos = context.getInputValueNumber(node, "pos");
            const scale = context.getInputValueNumber(node, "scale");
            const offset = context.getInputValueVector2(node, "offset");
            const seed = context.getInputValueNumber(node, "seed");
            const positive = context.getInputValueBoolean(node, "positive");

            const n = noise2D(seed, offset[0] + Math.cos(pos * Math.PI * 2) * scale, offset[1] + Math.sin(pos * Math.PI * 2) * scale)
            return positive ? (n * 0.5 + 0.5) : n;
        },
    },
    vector2: {
        dataInputs: [
            Port.vector2("pos", [0, 0]),
            Port.vector2("scale", [1, 1]),
            Port.vector4("offset", [0, 0, 0, 0]),
            Port.randomNumber("seed"),
            Port.bool("positive", false)
        ],
        dataOutputs: [
            Port.number("result")
        ],
        getData: (portId, node, context) => {
            const pos = context.getInputValueVector2(node, "pos");
            const scale = context.getInputValueVector2(node, "scale");
            const offset = context.getInputValueVector4(node, "offset");
            const seed = context.getInputValueNumber(node, "seed");
            const positive = context.getInputValueBoolean(node, "positive");


            const n = noise4D(seed,
                offset[0] + Math.cos(pos[0] * Math.PI * 2) * scale[0],
                offset[1] + Math.sin(pos[0] * Math.PI * 2) * scale[0],
                offset[2] + Math.cos(pos[1] * Math.PI * 2) * scale[1],
                offset[3] + Math.sin(pos[1] * Math.PI * 2) * scale[1])
            return positive ? (n * 0.5 + 0.5) : n;
        }

    },
}

);
