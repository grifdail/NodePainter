import { noise2D, noise4D } from "@remotion/noise";
import { IconGridDots, IconWaveSine } from "@tabler/icons-react";
import { DoubleIconGen } from "../../../Components/Generics/DoubleIcon";
import { SettingGenerator } from "../../../Components/Settings/SettingGenerator";
import { ImageData } from "../../../Types/ImageData";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { Port } from "../../../Types/PortTypeGenerator";
import { createVector2, Gradient, Vector2 } from "../../../Types/vectorDataType";
import { readFromCacheWithVersion } from "../../../Utils/graph/execution/blackboardCache";
import { computeResolution } from "../../../Utils/graph/execution/computeResolution";
import { evaluateGradient } from "../../../Utils/math/evaluateGradient";
import { Constraints } from "../../../Utils/ui/applyConstraints";


export const PerlinNoiseTextureNode: NodeDefinition = {
    id: "Image/Generate/PerlinTexture",
    label: "Generate Perlin Noise Texture",
    icon: DoubleIconGen(IconGridDots, IconWaveSine),
    description: "Generate a static perlin noise image",
    dataInputs: [
        Port.vector2("offset"),
        Port.vector2("scale", createVector2(2, 2)),
        Port.number("octave", 1, "How many layer of noise to add", [Constraints.Integer(), Constraints.GreaterThan(1)]),
        Port.number("influence", 2),
        Port.bool("loop", false),
        Port.gradient(),
        Port.randomNumber("seed"),
        Port.Hidden.cacheId(),
        Port.Hidden.version(),
    ],
    dataOutputs: [
        Port.image()
    ],
    tags: ["Image", "Noise"],

    settings: [
        SettingGenerator.resolution("dimension", { mode: "original" })

    ],
    getData(portId, data, context) {
        const img = readFromCacheWithVersion(context, data, () => {
            const dim = computeResolution(context, data.settings.dimension);
            const canvas = generateNoiseTexture( //
                dim,
                context.getInputValueVector2(data, "offset"),
                context.getInputValueVector2(data, "scale"),
                context.getInputValueNumber(data, "octave"),
                context.getInputValueNumber(data, "influence"),
                context.getInputValueBoolean(data, "loop"),
                context.getInputValueGradient(data, "gradient"),
                context.getInputValueNumber(data, "seed")
            );
            if (!canvas) {
                return null;
            }
            const img = new ImageData({ canvas: { width: dim[0], height: dim[1], elt: canvas } });
            return img;
        })


        return img;
    },
};


function generateNoiseTexture(dim: Vector2, offset: Vector2, scale: Vector2, octave: number, influence: number, loop: boolean, gradient: Gradient, seed: number) {

    const canvas = document.createElement("canvas");
    const width = canvas.width = Math.floor(dim[0]);
    const height = canvas.height = Math.floor(dim[1]);
    const ctx = canvas.getContext("2d");
    if (!ctx) {
        return null;
    }
    const imageData = ctx.createImageData(width, height);

    const noise = loop ? noiseLoop : noiseStatic;

    // Iterate through every pixel
    for (let x = 0; x < width; x++) {
        for (let y = 0; y < height; y++) {
            // Modify pixel data
            const i = (x * height + y) * 4;


            let value = 0
            let total = 0
            for (let o = 0; o < octave; o++) {
                const n = noise(x / width, offset[0], scale[0] * (o + 1), y / height, offset[1], scale[1] * (o + 1), seed + o)
                value += n / Math.pow(influence, o);
                total += 1 / Math.pow(influence, o)
            }

            value /= total;

            const color = evaluateGradient(gradient, value);
            imageData.data[i + 0] = Math.round(color[0] * 255); // R value
            imageData.data[i + 1] = Math.round(color[1] * 255); // G value
            imageData.data[i + 2] = Math.round(color[2] * 255); // B value
            imageData.data[i + 3] = Math.round(color[3] * 255); // A value

        }
    }

    // Draw image data to the canvas
    ctx.putImageData(imageData, 0, 0);
    return canvas;
}

function noiseStatic(x: number, offsetX: number, scaleX: number, y: number, offsetY: number, scaleY: number, seed: number) {
    return noise2D(seed, x * scaleX + offsetX, y * scaleY + offsetY) * 0.5 + 0.5;
}

function noiseLoop(x: number, offsetX: number, scaleX: number, y: number, offsetY: number, scaleY: number, seed: number) {
    return noise4D(seed,
        Math.sin((x + offsetX) * Math.PI * 2) * scaleX,
        Math.cos((x + offsetX) * Math.PI * 2) * scaleX,
        Math.sin((y + offsetY) * Math.PI * 2) * scaleY,
        Math.cos((y + offsetY) * Math.PI * 2) * scaleY,
    ) * 0.5 + 0.5;
}