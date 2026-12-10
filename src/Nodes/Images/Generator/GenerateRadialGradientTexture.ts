import { IconPhoto } from "@tabler/icons-react";
import { SettingGenerator } from "../../../Components/Settings/SettingGenerator";
import { ImageData } from "../../../Types/ImageData";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { Port } from "../../../Types/PortTypeGenerator";
import { PositioningMode } from "../../../Types/PositioningMode";
import { readFromCacheWithVersion } from "../../../Utils/graph/execution/blackboardCache";
import { computeResolution } from "../../../Utils/graph/execution/computeResolution";
import { toHex } from "../../../Utils/math/colorUtils";
import { vectorMultiplication } from "../../../Utils/math/vectorUtils";


export const GenerateRadialGradientImage: NodeDefinition = {
    id: "Image/Generate/RadialGradient",
    label: "Generate Radial Gradient Texture",
    description: "Create an image based on a Radial gradients",
    icon: IconPhoto,
    dataInputs: [
        Port.gradient("gradient"),
        Port.vector2("startCenter", [0.5, 0.5]),
        Port.number("startRadius", 0),
        Port.vector2("endCenter", [0.5, 0.5]),
        Port.number("endRadius", Math.SQRT2 * 0.5),
        Port.dropdown("position", PositioningMode, PositioningMode.Relative),
        Port.Hidden.cacheId(),
        Port.Hidden.version()
    ],
    dataOutputs: [
        Port.image("output")
    ],
    tags: ["Image", "Color"],
    settings: [
        SettingGenerator.resolution("resolution", { mode: "static", width: 256, height: 256 })
    ],
    getData(portId, node, context) {
        const resolution = computeResolution(context, context.getSetting(node, "resolution"));
        const gradient = context.getInputValueGradient(node, "gradient");
        const positioning = context.getInputValueNumber(node, "position");
        const startRadius = context.getInputValueNumber(node, "startRadius") * (positioning === PositioningMode.Relative ? resolution[0] : 1);
        const endRadius = context.getInputValueNumber(node, "endRadius") * (positioning === PositioningMode.Relative ? resolution[0] : 1);
        const startCenter = vectorMultiplication(context.getInputValueVector2(node, "startCenter"), positioning === PositioningMode.Relative ? resolution : [1, 1]);
        const endCenter = vectorMultiplication(context.getInputValueVector2(node, "endCenter"), positioning === PositioningMode.Relative ? resolution : [1, 1]);


        const data = readFromCacheWithVersion<[ImageData, CanvasRenderingContext2D]>(context, node, (previous) => {
            if (!previous) {
                const canvas = document.createElement("canvas");
                canvas.width = resolution[0];
                canvas.height = resolution[1];
                const ctx = canvas.getContext("2d");
                if (ctx === null) {
                    throw new Error("Cannot create canvas");
                }
                const img = new ImageData({
                    canvas: {
                        elt: canvas,
                        width: canvas.width,
                        height: canvas.height
                    }
                })
                previous = [img, ctx]
            }
            const [img, ctx] = previous;
            ctx.clearRect(0, 0, resolution[0], resolution[1])
            const ctxGrad = ctx.createRadialGradient(startCenter[0], startCenter[1], startRadius, endCenter[0], endCenter[1], endRadius);
            gradient.forEach((stop) => {
                ctxGrad.addColorStop(stop.pos, toHex(stop.color, true));
            });
            ctx.fillStyle = ctxGrad;
            ctx.fillRect(0, 0, resolution[0], resolution[1]);
            ctx.fillStyle = "";
            return [img, ctx]
        })
        const [img] = data;

        return img;
    },
};
