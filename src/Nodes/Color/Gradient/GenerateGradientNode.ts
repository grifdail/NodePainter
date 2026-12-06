import { IconColorFilter } from "@tabler/icons-react";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { Gradient, createColor, createDefaultGradient } from "../../../Types/vectorDataType";
import { createPortConnection } from "../../../Utils/graph/modification/createPortConnection";

export const GenerateGradientNode: NodeDefinition = {
    id: "Color/Gradient/Dynamic",
    label: "Generate Dynamic Gradient",
    description: "Create a gradient from dynamics color",
    icon: IconColorFilter,
    tags: ["Color"],
    dataInputs: [
        { id: "color-0", type: "color", defaultValue: createColor() },
        { id: "pos-0", type: "number", defaultValue: 0 },
        { id: "color-1", type: "color", defaultValue: createColor(0, 0, 0) },
        { id: "pos-1", type: "number", defaultValue: 1 },
    ],
    dataOutputs: [{ id: "gradient", type: "gradient", defaultValue: createDefaultGradient() }],

    settings: [],
    getData: (portId, node, context) => {
        const list: Gradient = [];
        for (let i = 0; i < 10; i++) {
            if (node.dataInputs[`color-${i}`] && node.dataInputs[`pos-${i}`]) {
                list.push({
                    pos: context.getInputValueNumber(node, `pos-${i}`),
                    color: context.getInputValueColor(node, `color-${i}`),
                });
            }
        }
        list.sort((a, b) => a.pos - b.pos);
        return list;
    },
    contextMenu: {
        "Add color": (node) => {
            const count = Object.keys(node.dataInputs).length / 2;
            if (count > 10) {
                return;
            }
            const keyColor = `color-${count}`;
            node.dataInputs[keyColor] = createPortConnection({
                id: keyColor,
                type: "color",
                defaultValue: createColor(1, 1, 1),
            });
            const keyPos = `pos-${count}`;
            node.dataInputs[keyPos] = createPortConnection({
                id: keyPos,
                type: "number",
                defaultValue: 0.5,
            });
        },
        "Remove last color": (node) => {
            const count = Object.keys(node.dataInputs).length / 2;
            if (count <= 2) {
                return;
            }
            const keyColor = `color-${count - 1}`;
            const keyPos = `pos-${count - 1}`;
            delete node.dataInputs[keyColor];
            delete node.dataInputs[keyPos];
        },
    },
};
