/* eslint-disable react-hooks/rules-of-hooks */
import { IconGridDots, IconWaveSine } from "@tabler/icons-react";
import Rand from "rand-seed";
import { DoubleIconGen } from "../../../Components/Generics/DoubleIcon";
import { SettingGenerator } from "../../../Components/Settings/SettingGenerator";
import { ImageData } from "../../../Types/ImageData";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { Port } from "../../../Types/PortTypeGenerator";
import { Gradient, Vector2 } from "../../../Types/vectorDataType";
import { readFromCacheWithVersion } from "../../../Utils/graph/execution/blackboardCache";
import { computeResolution } from "../../../Utils/graph/execution/computeResolution";
import { evaluateGradient } from "../../../Utils/math/evaluateGradient";


export const NoiseTextureNode: NodeDefinition = {
    id: "Image/Generate/NoiseTexture",
    label: "Generate Noise Texture",
    icon: DoubleIconGen(IconGridDots, IconWaveSine),
    description: "Generate a static random noise texture",
    dataInputs: [
        Port.gradient(),
        Port.randomNumber("seed"),
    ],
    dataOutputs: [
        Port.image(),
    ],
    tags: ["Image", "Noise"],
    settings: [
        SettingGenerator.resolution("dimension", { mode: "original" }),
    ],
    getData(portId, node, context) {
        return readFromCacheWithVersion(context, node, () => {
            var dim = computeResolution(context, node.settings.dimension)
            const gradient = context.getInputValueGradient(node, "gradient");
            const seed = context.getInputValueNumber(node, "seed");
            const canvas = generateNoiseTexture(dim, gradient, seed)
            if (canvas) {
                return new ImageData({ canvas: { width: dim[0], height: dim[1], elt: canvas } })
            }
            return null;
        })
    },
};


function generateNoiseTexture(dim: Vector2, gradient: Gradient, seed: number) {

    const canvas = document.createElement("canvas");
    const width = canvas.width = Math.floor(dim[0]);
    const height = canvas.height = Math.floor(dim[1]);
    const ctx = canvas.getContext("2d");
    if (!ctx) {
        return null;
    }
    const imageData = ctx.createImageData(width, height);
    const rand = new Rand(seed.toString());


    // Iterate through every pixel
    for (let x = 0; x < width; x++) {
        for (let y = 0; y < height; y++) {
            // Modify pixel data
            const i = (x * height + y) * 4;
            const v = rand.next();
            const c = evaluateGradient(gradient, v);

            imageData.data[i + 0] = Math.round(c[0] * 255);
            imageData.data[i + 1] = Math.round(c[1] * 255);
            imageData.data[i + 2] = Math.round(c[2] * 255);
            imageData.data[i + 3] = Math.round(c[3] * 255);
        }
    }

    // Draw image data to the canvas
    ctx.putImageData(imageData, 0, 0);
    return canvas;
}
