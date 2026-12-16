import { noise2D, noise3D, noise4D } from "@remotion/noise";
import { IconGridDots, IconWaveSine } from "@tabler/icons-react";
import { DoubleIconGen } from "../../Components/Generics/DoubleIcon";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";
import { createVector2 } from "../../Types/vectorDataType";
import { generateOnChangeType } from "../../Utils/graph/definition/changeTypeGenerator";

export const NoiseNode: NodeDefinition = {
    id: "Random/Noise",
    tags: ["Math", "Random"],
    icon: DoubleIconGen(IconGridDots, IconWaveSine),
    alias: "Perlin",
    description: "return a semi random continous value between 0 and 1 for points in 2d. ",
    dataInputs: [
        Port.vector2("pos", createVector2()),
        Port.vector2("scale", createVector2(1, 1)),
        Port.randomNumber(["time", "seed"]),
        Port.bool("positive", false)
    ],
    dataOutputs: [
        Port.number("result")
    ],
    settings: [],
    ...generateOnChangeType(["vector2", "number", "vector3", "vector4"], ["pos", "scale"], []),
    getData: (portId, node, context) => {
        if (portId === "result") {
            const seed = context.getInputValueNumber(node, "time");
            const positive = context.getInputValueBoolean(node, "positive");
            let n = 0;
            if (node.selectedType === "vector4") {
                const pos = context.getInputValueVector4(node, "pos");
                const scale = context.getInputValueVector4(node, "scale");
                n = noise4D(seed, pos[0] * scale[0], pos[1] * scale[1], pos[2] * scale[2], pos[3] * scale[3]);
            } else if (node.selectedType === "vector2") {
                const pos = context.getInputValueVector2(node, "pos");
                const scale = context.getInputValueVector2(node, "scale");
                n = noise2D(seed, pos[0] * scale[0], pos[1] * scale[1])
            }
            else if (node.selectedType === "vector3") {
                const pos = context.getInputValueVector3(node, "pos");
                const scale = context.getInputValueVector3(node, "scale");
                n = noise3D(seed, pos[0] * scale[0], pos[1] * scale[1], pos[2] * scale[2])
            } else {
                const pos = context.getInputValueNumber(node, "pos");
                const scale = context.getInputValueNumber(node, "scale");
                n = noise2D(seed, pos * scale, 12.354);
            }
            return positive ? (n * 0.5 + 0.5) : n;
        }
    },
};
