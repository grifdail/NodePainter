import { IconClock } from "@tabler/icons-react";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";
import { convertToShaderNumber } from "../../Utils/graph/execution/convertToShaderNumber";

export const ProgressNode: NodeDefinition = {
    id: "Input/Progress",
    description: "Repressent the progress of the animation as a value between 0 and 1.",
    icon: IconClock,
    featureLevel: 100,
    tags: ["Input"],
    dataInputs: [
        Port.Hidden.number("offset", 0),
        Port.Hidden.number("scale", 1),
    ],
    dataOutputs: [
        Port.number("progress"),
        Port.Hidden.number("loopCount")
    ],
    settings: [{ id: "preview-duration", defaultValue: 1, type: "number", globalKey: "progress" }],
    getData: (portId, node, context) => {
        const value = context.getGlobalSetting<number>("progress") || 1;
        const offset = node.dataInputs["offset"] ? context.getInputValueNumber(node, "offset") : 0;
        const scale = node.dataInputs["scale"] ? context.getInputValueNumber(node, "scale") : 1;
        if (portId === "progress") {
            return ((context.timeMs / (value * 1000) + offset) % 1) * scale;
        } else {
            return Math.floor(context.timeMs / (value * 1000) + offset);
        }
    },
    getShaderCode(node, context) {
        const value = context.getGlobalSetting<number>("progress") || 1;
        if (node.dataInputs["offset"]) {
            return `float ${context.getShaderVar(node, "progress", "number", true)} = mod(time / (${convertToShaderNumber(value)} * 1000.0) + ${context.getShaderVar(node, "offset", "number")}, 1.0) * ${context.getShaderVar(node, "scale", "number")};`;
        }
        return `float ${context.getShaderVar(node, "progress", "number", true)} = mod(time / (${convertToShaderNumber(value)} * 1000.0), 1.0);`;
    },

};
