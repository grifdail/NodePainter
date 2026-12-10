/* eslint-disable react-hooks/rules-of-hooks */
import { IconGridDots, IconPlus, IconWaveSine } from "@tabler/icons-react";
import { DoubleIconGen } from "../../../Components/Generics/DoubleIcon";
import { SettingGenerator } from "../../../Components/Settings/SettingGenerator";
import { useTree } from "../../../Hooks/useTree";
import { ImageData } from "../../../Types/ImageData";
import { NodeData } from "../../../Types/NodeData";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { Port } from "../../../Types/PortTypeGenerator";
import { createVector2 } from "../../../Types/vectorDataType";
import { readFromCacheWithVersion } from "../../../Utils/graph/execution/blackboardCache";
import { computeResolution } from "../../../Utils/graph/execution/computeResolution";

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
                    key: `${id}-index`,
                    type: "number",
                    id: "index",
                },

            ],
            "Generate Procedural Texture index",
            positionX - 400,
            positionY,
            id
        );
    }, 10);
};

export const ProceduralTextureNode: NodeDefinition = {
    id: "Image/Generate/ProceduralTexture",
    label: "Generate Procedural Texture",
    icon: DoubleIconGen(IconGridDots, IconWaveSine),
    description: "Generate a static image where the color of each pixel is computed",
    dataInputs: [
        Port.color()
    ],
    dataOutputs: [
        Port.image(),
    ],
    tags: ["Image"],
    settings: [
        SettingGenerator.resolution("dimension", { mode: "original" }),
        {
            id: "buttons",
            type: "button",
            button: {
                label: "Create index node",
                icon: IconPlus,
                onClick: createIndexNode,
            },
        },
    ],
    getData(portId, node, context) {
        return readFromCacheWithVersion(context, node, () => {
            var dim = computeResolution(context, node.settings.dimension)

            const canvas = document.createElement("canvas");
            const width = canvas.width = Math.floor(dim[0]);
            const height = canvas.height = Math.floor(dim[1]);
            const ctx = canvas.getContext("2d");
            if (!ctx) {
                return null;
            }
            const imageData = ctx.createImageData(width, height);

            context.pushIterationLevel()
            for (let x = 0; x < width; x++) {
                for (let y = 0; y < height; y++) {
                    // Modify pixel data
                    const i = (y * width + x) * 4;
                    context.blackboard[`${node.id}-index`] = y * height + x;
                    context.blackboard[`${node.id}-pos`] = createVector2(x / width, y / height);
                    context.setIterationIndex(i);
                    const c = context.getInputValueColor(node, "color")
                    imageData.data[i + 0] = Math.round(c[0] * 255);
                    imageData.data[i + 1] = Math.round(c[1] * 255);
                    imageData.data[i + 2] = Math.round(c[2] * 255);
                    imageData.data[i + 3] = Math.round(c[3] * 255);
                }
            }
            context.popIterationLevel();

            // Draw image data to the canvas
            ctx.putImageData(imageData, 0, 0);
            if (canvas) {
                return new ImageData({ canvas: { width: dim[0], height: dim[1], elt: canvas } })
            }


        })
    },
};

