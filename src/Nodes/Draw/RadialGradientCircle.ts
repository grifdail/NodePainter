import { IconColorFilter, IconRectangle } from "@tabler/icons-react";
import { DoubleIconGen } from "../../Components/Generics/DoubleIcon";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";
import { toHex } from "../../Utils/math/colorUtils";

export const RadialGradientCircleNode: NodeDefinition = {
    id: "Draw/RadialGradientCircle",
    description: "Draw a circle filled with a radial gradient",
    icon: DoubleIconGen(IconRectangle, IconColorFilter),
    tags: ["Drawing"],
    dataInputs: [
        Port.gradient(),
        Port.number("radius", 100),
        Port.Hidden.number("start-ratio", 0),
        Port.vector2("center", [10, 10])
    ],
    dataOutputs: [
        Port.drawing2d("out")
    ],

    settings: [],
    getData(portId, node, context) {
        const gradient = context.getInputValueGradient(node, "gradient");
        const radius = context.getInputValueNumber(node, "radius");
        const start = context.getInputValueNumber(node, "start-ratio");
        const center = context.getInputValueVector(node, "center");
        return () => {
            context.target.noFill();
            context.target.noStroke();
            const ctx = context.target.drawingContext as CanvasRenderingContext2D;

            const ctxGrad = ctx.createRadialGradient(center[0], center[1], start * radius, center[0], center[1], radius);
            gradient.forEach((stop) => {
                ctxGrad.addColorStop(stop.pos, toHex(stop.color, true));
            });

            ctx.fillStyle = ctxGrad;
            ctx.beginPath();
            ctx.arc(center[0], center[1], radius, 0, Math.PI * 2)
            ctx.closePath();
            ctx.fill();
        };
    },
};
