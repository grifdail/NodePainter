import { IconPhoto } from "@tabler/icons-react";
import { Image } from "p5";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";
import { createVector2, Vector2 } from "../../Types/vectorDataType";
import { toP5Color, White } from "../../Utils/math/colorUtils";

export const ImageNode: NodeDefinition = {
    id: "Draw/Image",
    label: "Draw Image",
    icon: IconPhoto,
    description: "Draw an image",
    dataInputs: [
        //
        Port.image("image"),
        Port.vector2("pos"),
        Port.vector2("dim", createVector2(400, 400)),
        Port.color("tint", White()),

        Port.Hidden.bool("partial"),
        Port.Hidden.vector2("sourcePos", createVector2(0, 0)),
        Port.Hidden.vector2("sourceDim", createVector2(-1, -1)),
    ],
    dataOutputs: [
        Port.drawing2d("out")
    ],
    tags: ["Image"],

    settings: [
        {
            id: "smooth",
            type: "bool",
            defaultValue: true,
        },
        {
            id: "centered",
            type: "bool",
            defaultValue: false,
        },

    ],
    getData(portId, node, context) {
        const image = context.getInputValueImage(node, "image");
        const pos = context.getInputValueVector2(node, "pos");
        const dim = context.getInputValueVector2(node, "dim");
        const tint = context.getInputValueColor(node, "tint");
        const source: SourceData = {
            has: context.getInputValueBoolean(node, "partial"),
            pos: context.getInputValueVector2(node, "sourcePos"),
            dim: context.getInputValueVector2(node, "sourceDim"),
        };
        const offset = node.settings.centered ? [-dim[0] * 0.5, -dim[1] * 0.5] : [0, 0];
        return () => {
            if (image && image.getP5CompatibleSource(context.p5)) {

                if (!node.settings.smooth) {
                    context.target.noSmooth();
                }

                context.target.tint(toP5Color(tint, context.p5));

                if (source.has) {
                    context.target.image(
                        //
                        image.getP5CompatibleSource(context.p5) as Image,
                        pos[0] + offset[0],
                        pos[1] + offset[1],
                        dim[0],
                        dim[1],
                        source.pos[0],
                        source.pos[1],
                        source.dim[0],
                        source.dim[1]
                    );
                } else {
                    context.target.image(
                        //
                        image.getP5CompatibleSource(context.p5) as Image,
                        pos[0] + offset[0],
                        pos[1] + offset[1],
                        dim[0],
                        dim[1]
                    );
                }
                context.target.tint(255, 255);
                if (!node.settings.smooth) {
                    context.target.smooth();
                }
            }
        };
    },
};

type SourceData = { has: false } | { has: true; pos: Vector2; dim: Vector2 };
