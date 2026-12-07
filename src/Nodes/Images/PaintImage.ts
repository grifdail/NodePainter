import { IconBrush } from "@tabler/icons-react";
import { ImageData } from "../../Types/ImageData";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";

export const PaintImage: NodeDefinition = {
    id: "Image/PaintImage",
    label: "Paint Image",
    icon: IconBrush,
    description: "Paint an image directly",
    tags: ["Image"],
    dataInputs: [],
    dataOutputs: [
        Port.image()
    ],
    settings: [{ id: "image", type: "image-paint" }],
    getData(portId, data, context) {
        if (data.settings.image != null) {
            const key = `${data.id}-image-cache`;
            if (!context.blackboard[key]) {
                const img = new ImageData({ url: data.settings.image });
                context.blackboard[key] = img;
                return img;
            } else {
                return context.blackboard[key];
            }
        }

        return;
    },
};
