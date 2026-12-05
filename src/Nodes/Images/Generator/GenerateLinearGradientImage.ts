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


export const GenerateLinearGradientImage: NodeDefinition = {
    id: "Image/Generate/LinearGradient",
    label: "Generate Linear Gradient Image",
    description: "Create an image based on a linear gradients",
    icon: IconPhoto,
    dataInputs: [
        Port.gradient("gradient"),
        Port.vector2("start", [0, 0]),
        Port.vector2("end", [1, 0]),
        Port.Dropdown("position", PositioningMode, PositioningMode.Relative),
        Port.Hidden.CacheId(),
        Port.Hidden.Version()
    ],
    dataOutputs: [{ id: "output", type: "image", defaultValue: null }],
    tags: ["Image", "Color"],
    settings: [
        SettingGenerator.resolution("resolution", { mode: "static", width: 256, height: 256 })
    ],
    getData(portId, node, context) {
        const resolution = computeResolution(context, context.getSetting(node, "resolution"));
        const gradient = context.getInputValueGradient(node, "gradient");
        const color2 = context.getInputValueNumber(node, "position");
        const start = vectorMultiplication(context.getInputValueVector2(node, "start"), color2 === PositioningMode.Relative ? resolution : [1, 1]);
        const end = vectorMultiplication(context.getInputValueVector2(node, "end"), color2 === PositioningMode.Relative ? resolution : [1, 1]);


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
            const ctxGrad = ctx.createLinearGradient(start[0], start[1], end[0], end[1]);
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
