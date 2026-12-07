import { IconMathFunction } from "@tabler/icons-react";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { Port } from "../../../Types/PortTypeGenerator";
import { generateShaderCodeFromNodeData } from "../../../Utils/graph/execution/generateShaderCodeFromNodeData";
import { checkPortIsUnconnected } from "../../../Utils/graph/view/NodeUtils";

export const ExponantialImpulseNode: NodeDefinition = {
    id: "Math/Interpolation/ExponantialImpulse",
    description: "Round up a number to the smallest interger larger or equal to itself.",
    icon: IconMathFunction,
    tags: ["Math"],
    dataInputs: [Port.number("input"), Port.number("scale", 8, "Scale the impulse. Higher means denser. 8 approximately map 1 to 1")],
    dataOutputs: [
        {
            id: "out",
            type: "number",
            defaultValue: 0,
        },
    ],

    codeBlockType: "expression",
    settings: [{
        type: "curve-preview",
        id: "preview",
        isVisible(node) {
            return checkPortIsUnconnected(["scale"], node)
        },
        height: 100,
        getValue(x, node) {
            const k = node.dataInputs.scale.ownValue as number;
            const h = k * x;
            return h * Math.exp(1.0 - h);
        }
    }],
    getData: (portId, node, context) => {
        const x = context.getInputValueNumber(node, "input");
        const k = context.getInputValueNumber(node, "scale");
        const h = k * x;
        return h * Math.exp(1.0 - h);
    },
    getShaderCode(node, context) {
        return generateShaderCodeFromNodeData(node, context, "out", ["input", "scale"], ({ input, scale }) => `(${input} * ${scale}) *  exp(1.0 - (${input} * ${scale}))`);
    },
};
