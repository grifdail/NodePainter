import { IconMap, IconPlus } from "@tabler/icons-react";
import * as iso from "@thi.ng/geom-isoline";
import { useTree } from "../../../Hooks/useTree";
import { NodeData } from "../../../Types/NodeData";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { Port } from "../../../Types/PortTypeGenerator";
import { createVector2 } from "../../../Types/vectorDataType";
import { Constraints } from "../../../Utils/ui/applyConstraints";

const createIndexNode = ({ id, positionX, positionY }: NodeData): void => {
    setTimeout(() => {
        useTree.getState().createBlackboardNode(
            [
                {
                    key: `${id}-pos`,
                    type: "vector2",
                    id: "pos",
                },
                {
                    key: `${id}-uv`,
                    type: "vector2",
                    id: "uv",
                },
                {
                    key: `${id}-index`,
                    type: "number",
                    id: "index",
                },
                {
                    key: `${id}-count`,
                    type: "vector2",
                    id: "size",
                },
            ],
            "Generate Combine loop index",
            positionX - 400,
            positionY,
            id
        );
    }, 10);
};

const createStructNode = ({ id, positionX, positionY }: NodeData): void => {
    setTimeout(() => {
        useTree.getState().createDecomposeNode(
            [
                Port["array-vector2"]("lines")
            ],
            "Decompose Marching Cube Poligon",
            positionX + 400,
            positionY,
        );
    }, 10);
};

export const MarchingSquareNode: NodeDefinition = {
    id: "Math/Transformation/MarchingSquare",
    description: "Return a line that approximate a value on a field",
    icon: IconMap,
    tags: ["Vector", "Geometry"],
    dataInputs: [
        Port.vector2("size", [50, 50], [Constraints.VecInteger(), Constraints.VecGreaterThan(3)]),
        Port.number("level", 0.5),
        Port.number("border", 0),
        Port.number("value")
    ],
    dataOutputs: [
        Port["array-struct"]("out"),
    ],

    codeBlockType: "expression",
    settings: [
        {
            id: "buttons",
            type: "button",
            button: {
                label: "Create index node",
                icon: IconPlus,
                onClick: createIndexNode,
            },
        }, {
            id: "buttons2",
            type: "button",
            button: {
                label: "Create struct decompose node",
                icon: IconPlus,
                onClick: createStructNode,
            },
        },

    ],
    getData: (portId, node, context) => {
        const size = context.getInputValueVector2(node, "size");
        const level = context.getInputValueNumber(node, "level");
        const border = context.getInputValueNumber(node, "border");


        const array: any[] = [];
        context.pushIterationLevel()
        for (let y = 0; y < size[1]; y++) {
            for (let x = 0; x < size[0]; x++) {
                context.blackboard[`${node.id}-index`] = y * size[1] + x;
                context.blackboard[`${node.id}-pos`] = createVector2(y, x);
                context.blackboard[`${node.id}-uv`] = createVector2(y / size[1], x / size[0]);
                context.setIterationIndex(y * size[1] + x);
                const value = context.getInputValueNumber(node, "value");
                array[x * size[0] + y] = value;
            }
        }
        context.popIterationLevel();
        const src = iso.setBorder(array, size[0], size[1], border)
        const r = Array.from(iso.isolines(src, size[0], size[1], level, [1 / size[0], 1 / size[1]]));
        const v = r.map(a => ({ lines: a }));

        return v
    },
};
